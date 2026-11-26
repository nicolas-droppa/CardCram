import { describe, it, expect } from 'vitest';
import {
    addToHistory,
    currentExamItem,
    examScore,
    examStatuses,
    isExamFinished,
    nextExam,
    pickExam,
    startExam,
    timeoutExam,
    toExamResult,
} from '@/core/run/exam';
import { seededRng } from '@/core/random';
import type { ExamResult, ExamRun } from '@/types/run';
import { makeQuestion, makeQuestions } from '../../helpers';

const rng = seededRng(3);
const questions = makeQuestions('q1', 'q2', 'q3');
const byId = new Map(questions.map((q) => [q.id, q]));

/** Picks A (correct) or B (wrong) and moves on. */
const answer = (run: ExamRun, correct: boolean) => nextExam(pickExam(run, correct ? 'A' : 'B', correct));

describe('exam run', () => {
    it('asks every question once with shuffled answers', () => {
        const run = startExam(questions, rng);
        expect(run.items.map((item) => item.id).sort()).toEqual(['q1', 'q2', 'q3']);
        expect(run).toMatchObject({ index: 0, phase: 'answering', answers: [] });
    });

    it('allows only one pick per question', () => {
        const run = pickExam(startExam(questions, rng), 'B', false);
        expect(run.phase).toBe('revealed');
        expect(pickExam(run, 'A', true)).toBe(run);
        expect(run.answers).toEqual([{ id: run.items[0].id, picked: 'B', correct: false }]);
    });

    it('moves on only after the result is shown', () => {
        const run = startExam(questions, rng);
        expect(nextExam(run)).toBe(run);
        expect(nextExam(pickExam(run, 'A', true)).index).toBe(1);
    });

    it('counts a timeout as wrong without a pick', () => {
        const run = timeoutExam(startExam(questions, rng));
        expect(run.answers[0]).toMatchObject({ picked: null, correct: false });
    });

    it('finishes after the last question with a score and statuses', () => {
        let run = startExam(questions, rng);
        run = answer(run, true);
        run = answer(run, false);
        expect(isExamFinished(run)).toBe(false);
        run = answer(run, true);

        expect(isExamFinished(run)).toBe(true);
        expect(currentExamItem(run)).toBeNull();
        expect(examScore(run)).toEqual({ correct: 2, total: 3 });
        expect(Object.values(examStatuses(run)).sort()).toEqual(['correct', 'correct', 'wrong']);
    });
});

describe('toExamResult', () => {
    const meta = { id: 'r1', startedAt: 1000, finishedAt: 61000, durationMs: 60000, timeLimitSec: null };

    it('stores a snapshot of questions and answers', () => {
        const docker = makeQuestion('q1', 'C', 'Docker');
        let run = startExam([docker], rng);
        run = nextExam(pickExam(run, 'B', false));

        expect(toExamResult(run, () => docker, meta)).toMatchObject({
            ...meta,
            correct: 0,
            total: 1,
            answers: [
                {
                    id: 'q1',
                    question: 'Question q1',
                    topic: { title: 'Docker' },
                    picked: { letter: 'B', text: 'q1-B' },
                    correctAnswer: { letter: 'C', text: 'q1-C' },
                    correct: false,
                },
            ],
        });
    });

    it('keeps a timeout as no pick and skips questions missing from the bank', () => {
        let run = startExam(questions, rng);
        run = nextExam(timeoutExam(run));
        run = answer(run, true);

        const missing = run.items[1].id;
        const result = toExamResult(run, (id) => (id === missing ? undefined : byId.get(id)), meta);
        expect(result.answers).toHaveLength(1);
        expect(result.answers[0].picked).toBeNull();
    });
});

describe('addToHistory', () => {
    const result = (id: string) => ({ id }) as ExamResult;

    it('puts the newest first and keeps the limit', () => {
        let history: ExamResult[] = [];
        for (let i = 1; i <= 12; i++) history = addToHistory(history, result(`r${i}`), 10);

        expect(history).toHaveLength(10);
        expect(history[0].id).toBe('r12');
        expect(history.at(-1)?.id).toBe('r3');
    });
});
