import { describe, it, expect } from 'vitest';
import { historyStats, percent, topicBreakdown } from '@/core/run/stats';
import { parseTopic } from '@/core/csvParser';
import type { ExamResult, ExamResultAnswer } from '@/types/run';

const answer = (id: string, topic: string, correct: boolean): ExamResultAnswer => ({
    id,
    question: id,
    topic: parseTopic(topic),
    picked: null,
    correctAnswer: { letter: 'A', text: 'a' },
    correct,
});

const result = (correct: number, total: number, answers: ExamResultAnswer[] = []): ExamResult => ({
    id: `${correct}/${total}`,
    startedAt: 0,
    finishedAt: 0,
    durationMs: 0,
    timeLimitSec: null,
    correct,
    total,
    answers,
});

describe('percent', () => {
    it.each([
        [2, 3, 67],
        [0, 5, 0],
        [4, 4, 100],
        [0, 0, 0],
    ])('%i of %i -> %i%%', (correct, total, expected) => {
        expect(percent(correct, total)).toBe(expected);
    });
});

describe('topicBreakdown', () => {
    it('scores each topic, sorted by number, no topic last', () => {
        const breakdown = topicBreakdown(
            result(3, 5, [
                answer('a', '6. Prolog — 22. 10. 2026', true),
                answer('b', '', false),
                answer('c', '1. Docker — 1. 10. 2026', true),
                answer('d', '6. Prolog — 22. 10. 2026', false),
                answer('e', '1. Docker — 1. 10. 2026', true),
            ])
        );

        expect(breakdown.map((t) => [t.number, t.title, t.correct, t.total])).toEqual([
            [1, 'Docker', 2, 2],
            [6, 'Prolog', 1, 2],
            [null, 'No topic', 0, 1],
        ]);
    });
});

describe('historyStats', () => {
    it('returns null for an empty history', () => {
        expect(historyStats([])).toBeNull();
    });

    it('averages and finds the best run in percent', () => {
        expect(historyStats([result(1, 2), result(3, 4), result(1, 4)])).toEqual({
            runs: 3,
            averagePercent: 50,
            bestPercent: 75,
        });
    });
});
