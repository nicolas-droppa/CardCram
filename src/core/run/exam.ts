import { HISTORY_LIMIT } from '@/constants/run';
import { QUESTION_STATUS, type QuestionStatus } from '@/constants/status';
import { shuffle, type Rng } from '@/core/random';
import type { Question } from '@/types/quiz';
import type { ExamResult, ExamResultAnswer, ExamRun } from '@/types/run';

/**
 * Exam mode - every selected question once, in random order, one pick each.
 * All functions are pure.
 */

/**
 * New exam run with shuffled questions and answers.
 * @param questions - Selected questions (at least one).
 * @param rng - Random source.
 */
export const startExam = (questions: Question[], rng: Rng = Math.random): ExamRun => ({
    mode: 'exam',
    items: shuffle(questions, rng).map((question) => ({
        id: question.id,
        order: shuffle(
            question.answers.map((answer) => answer.letter),
            rng
        ),
    })),
    index: 0,
    answers: [],
    phase: 'answering',
});

export const currentExamItem = (run: ExamRun) => run.items[run.index] ?? null;

export const isExamFinished = (run: ExamRun): boolean => run.index >= run.items.length;

/**
 * User picked an answer - the only pick for this question.
 * @param run - Current run.
 * @param letter - Picked answer.
 * @param isCorrect - Whether it is the correct one.
 */
export const pickExam = (run: ExamRun, letter: string, isCorrect: boolean): ExamRun => {
    const item = currentExamItem(run);
    if (!item || run.phase !== 'answering') return run;
    return { ...run, phase: 'revealed', answers: [...run.answers, { id: item.id, picked: letter, correct: isCorrect }] };
};

/**
 * Time ran out - counts as wrong.
 * @param run - Current run.
 */
export const timeoutExam = (run: ExamRun): ExamRun => {
    const item = currentExamItem(run);
    if (!item || run.phase !== 'answering') return run;
    return { ...run, phase: 'revealed', answers: [...run.answers, { id: item.id, picked: null, correct: false }] };
};

/**
 * Next question after the result was shown.
 * @param run - Current run.
 */
export const nextExam = (run: ExamRun): ExamRun =>
    run.phase === 'revealed' ? { ...run, index: run.index + 1, phase: 'answering' } : run;

/** Question id -> correct / wrong, for the status dots. */
export const examStatuses = (run: ExamRun): Record<string, QuestionStatus> =>
    Object.fromEntries(run.answers.map((a) => [a.id, a.correct ? QUESTION_STATUS.CORRECT : QUESTION_STATUS.WRONG]));

export const examScore = (run: ExamRun) => ({
    correct: run.answers.filter((answer) => answer.correct).length,
    total: run.items.length,
});

interface ResultMeta {
    id: string;
    startedAt: number;
    finishedAt: number;
    durationMs: number;
    timeLimitSec: number | null;
}

/**
 * Finished run -> history entry with a snapshot of the questions.
 * Questions no longer in the bank are left out.
 * @param run - Finished run.
 * @param getQuestion - Question lookup.
 * @param meta - Timing and id.
 */
export const toExamResult = (
    run: ExamRun,
    getQuestion: (id: string) => Question | undefined,
    meta: ResultMeta
): ExamResult => {
    const answers = run.answers.flatMap((answer): ExamResultAnswer[] => {
        const question = getQuestion(answer.id);
        const correctAnswer = question?.answers.find((a) => a.letter === question.correct);
        if (!question || !correctAnswer) return [];

        return [
            {
                id: question.id,
                question: question.text,
                topic: question.topic,
                picked: question.answers.find((a) => a.letter === answer.picked) ?? null,
                correctAnswer,
                correct: answer.correct,
            },
        ];
    });

    return { ...meta, answers, correct: answers.filter((a) => a.correct).length, total: answers.length };
};

/**
 * Newest result first, oldest dropped over the limit.
 * @param history - Current history.
 * @param result - Finished run.
 * @param limit - Max entries.
 */
export const addToHistory = (history: ExamResult[], result: ExamResult, limit = HISTORY_LIMIT): ExamResult[] =>
    [result, ...history].slice(0, limit);
