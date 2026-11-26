import { describe, it, expect } from 'vitest';
import {
    advancePractice,
    currentPracticeItem,
    pickPractice,
    skipPractice,
    startPractice,
    timeoutPractice,
} from '@/core/run/practice';
import { seededRng } from '@/core/random';
import type { PracticeRun } from '@/types/run';
import { makeQuestions } from '../../helpers';

const rng = seededRng(7);
const start = (...ids: string[]) => startPractice(makeQuestions(...ids), rng);

/** Id of the question on screen. */
const currentId = (run: PracticeRun) => currentPracticeItem(run)?.id;

/** All test questions have A as the correct answer. */
const right = (run: PracticeRun) => pickPractice(run, 'A', true);
const wrong = (run: PracticeRun, letter = 'B') => pickPractice(run, letter, false);

describe('startPractice', () => {
    it('puts every question in the first round with shuffled answers', () => {
        const run = start('q1', 'q2', 'q3');

        expect(run).toMatchObject({ round: 1, phase: 'answering', answered: 0, correct: 0 });
        expect(run.queue.map((item) => item.id).sort()).toEqual(['q1', 'q2', 'q3']);
        run.queue.forEach((item) => expect([...item.order].sort()).toEqual(['A', 'B', 'C', 'D']));
    });
});

describe('correct on the first pick', () => {
    it('counts as correct and leaves the round', () => {
        let run = start('q1', 'q2');
        const first = currentId(run);

        run = right(run);
        expect(run).toMatchObject({ phase: 'solved', answered: 1, correct: 1 });
        expect(run.statuses[first!]).toBe('correct');

        run = advancePractice(run, rng);
        expect(run.queue.map((item) => item.id)).not.toContain(first);
        expect(run.phase).toBe('answering');
    });

    it('ignores more picks once solved', () => {
        const run = right(start('q1', 'q2'));
        expect(wrong(run)).toBe(run);
        expect(right(run)).toBe(run);
    });
});

describe('wrong first pick', () => {
    it('lets the user pick again, counted once as wrong', () => {
        let run = wrong(start('q1', 'q2'));
        expect(run).toMatchObject({ phase: 'answering', answered: 1, correct: 0, wrongPicks: ['B'] });

        run = wrong(run, 'C');
        run = right(run);
        expect(run).toMatchObject({ phase: 'solved', answered: 1, correct: 0, wrongPicks: ['B', 'C'] });
    });

    it('ignores picking the same wrong answer again', () => {
        const run = wrong(start('q1', 'q2'));
        expect(wrong(run)).toBe(run);
    });

    it('brings the question back at the end of the round', () => {
        let run = start('q1', 'q2', 'q3');
        const first = currentId(run);

        run = advancePractice(right(wrong(run)), rng);
        expect(run.queue.map((item) => item.id).at(-1)).toBe(first);
        expect(run.statuses[first!]).toBe('wrong');
    });

    it('turns correct when answered right on the first pick later', () => {
        let run = start('q1');
        run = advancePractice(right(wrong(run)), rng); // q1 again, same round
        expect(run.round).toBe(1);

        run = right(run);
        expect(run.statuses.q1).toBe('correct');
        expect(run).toMatchObject({ answered: 2, correct: 1 });
    });
});

describe('skip', () => {
    it('without a pick: drops the question from the round and does not count', () => {
        let run = start('q1', 'q2', 'q3');
        const first = currentId(run);

        run = skipPractice(run, rng);
        expect(run.queue.map((item) => item.id)).not.toContain(first);
        expect(run.statuses[first!]).toBe('skipped');
        expect(run).toMatchObject({ answered: 0, correct: 0 });
    });

    it('after a wrong pick: moves on and the question comes back', () => {
        let run = start('q1', 'q2', 'q3');
        const first = currentId(run);

        run = skipPractice(wrong(run), rng);
        expect(run.queue.map((item) => item.id).at(-1)).toBe(first);
        expect(run).toMatchObject({ answered: 1, correct: 0, wrongPicks: [] });
    });

    it('drops a returning question from the round when skipped without a pick', () => {
        let run = start('q1', 'q2');
        const first = currentId(run)!;
        run = advancePractice(right(wrong(run)), rng); // first goes to the end
        run = right(run);
        run = advancePractice(run, rng); // other question done, first is back
        expect(currentId(run)).toBe(first);

        run = skipPractice(run, rng);
        expect(run.round).toBe(2);
    });
});

describe('timeout', () => {
    it('counts as wrong, shows the answer, then the question comes back', () => {
        let run = start('q1', 'q2', 'q3');
        const first = currentId(run);

        run = timeoutPractice(run);
        expect(run).toMatchObject({ phase: 'timedOut', answered: 1, correct: 0 });
        expect(pickPractice(run, 'A', true)).toBe(run);

        run = advancePractice(run, rng);
        expect(run.queue.map((item) => item.id).at(-1)).toBe(first);
    });

    it('does not count twice after a wrong pick', () => {
        const run = timeoutPractice(wrong(start('q1', 'q2')));
        expect(run.answered).toBe(1);
    });
});

describe('rounds', () => {
    it('starts a new reshuffled round when all questions are done', () => {
        let run = start('q1', 'q2', 'q3');
        for (let i = 0; i < 3; i++) run = advancePractice(right(run), rng);

        expect(run.round).toBe(2);
        expect(run.statuses).toEqual({});
        expect(run.queue.map((item) => item.id).sort()).toEqual(['q1', 'q2', 'q3']);
        expect(run).toMatchObject({ answered: 3, correct: 3 });
    });

    it('never repeats the last question as the first of the next round', () => {
        for (let seed = 0; seed < 50; seed++) {
            const random = seededRng(seed);
            let run = startPractice(makeQuestions('q1', 'q2'), random);
            run = advancePractice(right(run), random);
            const last = currentId(run);
            run = advancePractice(right(run), random);
            expect(currentId(run)).not.toBe(last);
        }
    });

    it('does nothing while answering', () => {
        const run = start('q1', 'q2');
        expect(advancePractice(run, rng)).toBe(run);
    });
});
