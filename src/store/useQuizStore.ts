import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { RUN_MODE, type RunMode } from '@/constants/run';
import { QUESTION_BANK } from '@/data/questionBank';
import { selectQuestions } from '@/core/run/selection';
import { currentRunItem, runQuestionIds } from '@/core/run/current';
import { advancePractice, pickPractice, skipPractice, startPractice, timeoutPractice } from '@/core/run/practice';
import { addToHistory, isExamFinished, nextExam, pickExam, startExam, timeoutExam, toExamResult } from '@/core/run/exam';
import { elapsedMs, pauseStopwatch, resumeStopwatch, startStopwatch, type Stopwatch } from '@/core/stopwatch';
import type { ExamResult, ExamRun, QuizRun } from '@/types/run';
import { useSettingsStore } from './useSettingsStore';

/** Shown in the quiz panel after a run ends. */
export interface RunSummary {
    mode: RunMode;
    correct: number;
    total: number;
    durationMs: number;
    /** Practice only. */
    rounds: number | null;
    /** Exam only - id of the history entry. */
    resultId: string | null;
}

interface QuizState {
    run: QuizRun | null;
    startedAt: number | null;
    /** Fixed when the run starts, null = no timer. */
    timeLimitSec: number | null;
    /** Total time of the run. */
    totalWatch: Stopwatch | null;
    /** Time on the current question. */
    questionWatch: Stopwatch | null;
    /** Increases with every new question (resets card animations). */
    seq: number;
    summary: RunSummary | null;
    history: ExamResult[];

    /** Starts a run from the current settings (mode, timer, topics). */
    startNew: () => void;
    pick: (letter: string) => void;
    timeout: () => void;
    /** Next question (after a solved / revealed / timed out question). */
    advance: () => void;
    /** Practice only. */
    skip: () => void;
    /** Practice: ends with a summary. Exam: quits without saving. */
    stop: () => void;
    pause: () => void;
    resume: () => void;
    dismissSummary: () => void;
    clearHistory: () => void;
    /** After loading from localStorage: drop runs with removed questions, skip time while the app was closed. */
    sanitize: () => void;
}

const { byId, topics } = QUESTION_BANK;

const IDLE = { run: null, startedAt: null, timeLimitSec: null, totalWatch: null, questionWatch: null } as const;

const newId = (): string =>
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export const useQuizStore = create<QuizState>()(
    persist(
        (set, get) => {
            /** Puts the next question on screen with a fresh question timer. */
            const showNext = (run: QuizRun) =>
                set((state) => ({ run, questionWatch: startStopwatch(Date.now()), seq: state.seq + 1 }));

            const finishExam = (run: ExamRun) => {
                const { startedAt, totalWatch, timeLimitSec, history } = get();
                const now = Date.now();
                const durationMs = totalWatch ? elapsedMs(totalWatch, now) : 0;
                const result = toExamResult(run, (id) => byId.get(id), {
                    id: newId(),
                    startedAt: startedAt ?? now,
                    finishedAt: now,
                    durationMs,
                    timeLimitSec,
                });

                set({
                    ...IDLE,
                    history: addToHistory(history, result),
                    summary: {
                        mode: RUN_MODE.EXAM,
                        correct: result.correct,
                        total: result.total,
                        durationMs,
                        rounds: null,
                        resultId: result.id,
                    },
                });
            };

            return {
                ...IDLE,
                seq: 0,
                summary: null,
                history: [],

                startNew: () => {
                    const { mode, timerEnabled, timeLimitSec, excludedTopics } = useSettingsStore.getState();
                    const questions = selectQuestions(topics, excludedTopics, byId);
                    if (questions.length === 0) return;

                    const now = Date.now();
                    set((state) => ({
                        run: mode === RUN_MODE.EXAM ? startExam(questions) : startPractice(questions),
                        startedAt: now,
                        timeLimitSec: timerEnabled ? timeLimitSec : null,
                        totalWatch: startStopwatch(now),
                        questionWatch: startStopwatch(now),
                        seq: state.seq + 1,
                        summary: null,
                    }));
                },

                pick: (letter) => {
                    const { run, questionWatch } = get();
                    const item = run && currentRunItem(run);
                    const question = item && byId.get(item.id);
                    if (!run || !question) return;

                    const isCorrect = letter === question.correct;
                    const next =
                        run.mode === 'practice' ? pickPractice(run, letter, isCorrect) : pickExam(run, letter, isCorrect);
                    if (next === run) return;

                    // The question timer stops once the question is decided
                    const decided = next.phase !== 'answering';
                    set({ run: next, questionWatch: decided && questionWatch ? pauseStopwatch(questionWatch, Date.now()) : questionWatch });
                },

                timeout: () => {
                    const { run, questionWatch } = get();
                    if (!run) return;

                    const next = run.mode === 'practice' ? timeoutPractice(run) : timeoutExam(run);
                    if (next === run) return;
                    set({ run: next, questionWatch: questionWatch && pauseStopwatch(questionWatch, Date.now()) });
                },

                advance: () => {
                    const { run } = get();
                    if (!run) return;

                    if (run.mode === 'practice') {
                        const next = advancePractice(run);
                        if (next !== run) showNext(next);
                        return;
                    }

                    const next = nextExam(run);
                    if (next === run) return;
                    if (isExamFinished(next)) finishExam(next);
                    else showNext(next);
                },

                skip: () => {
                    const { run } = get();
                    if (run?.mode !== 'practice') return;

                    const next = skipPractice(run);
                    if (next !== run) showNext(next);
                },

                stop: () => {
                    const { run, totalWatch } = get();
                    if (!run) return;

                    if (run.mode === 'practice' && run.answered > 0) {
                        set({
                            ...IDLE,
                            summary: {
                                mode: RUN_MODE.PRACTICE,
                                correct: run.correct,
                                total: run.answered,
                                durationMs: totalWatch ? elapsedMs(totalWatch, Date.now()) : 0,
                                rounds: run.round,
                                resultId: null,
                            },
                        });
                        return;
                    }

                    set({ ...IDLE });
                },

                pause: () => {
                    const now = Date.now();
                    const { totalWatch, questionWatch } = get();
                    set({
                        totalWatch: totalWatch && pauseStopwatch(totalWatch, now),
                        questionWatch: questionWatch && pauseStopwatch(questionWatch, now),
                    });
                },

                resume: () => {
                    const now = Date.now();
                    const { run, totalWatch, questionWatch } = get();
                    if (!run) return;

                    set({
                        totalWatch: totalWatch && resumeStopwatch(totalWatch, now),
                        // A decided question keeps its timer stopped
                        questionWatch:
                            questionWatch && run.phase === 'answering' ? resumeStopwatch(questionWatch, now) : questionWatch,
                    });
                },

                dismissSummary: () => set({ summary: null }),

                clearHistory: () => set({ history: [] }),

                sanitize: () => {
                    const { run, totalWatch, questionWatch } = get();
                    if (!run) return;

                    if (runQuestionIds(run).some((id) => !byId.has(id))) {
                        set({ ...IDLE });
                        return;
                    }

                    // The app may have been closed without pausing - don't count that gap
                    const now = Date.now();
                    const rebase = (watch: Stopwatch | null) =>
                        watch && watch.runningSince !== null ? { ...watch, runningSince: now } : watch;
                    set({ totalWatch: rebase(totalWatch), questionWatch: rebase(questionWatch) });
                },
            };
        },
        {
            name: 'cardcram-quiz',
            version: 1,
            partialize: (state) => ({
                run: state.run,
                startedAt: state.startedAt,
                timeLimitSec: state.timeLimitSec,
                totalWatch: state.totalWatch,
                questionWatch: state.questionWatch,
                seq: state.seq,
                summary: state.summary,
                history: state.history,
            }),
            onRehydrateStorage: () => (state) => state?.sanitize(),
        }
    )
);
