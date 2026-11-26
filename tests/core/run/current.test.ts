import { describe, it, expect } from 'vitest';
import { cardState, currentRunItem, runQuestionIds, runStatuses } from '@/core/run/current';
import { pickPractice, startPractice, timeoutPractice } from '@/core/run/practice';
import { pickExam, startExam, timeoutExam } from '@/core/run/exam';
import { seededRng } from '@/core/random';
import type { QuizRun } from '@/types/run';
import { makeQuestions } from '../../helpers';

const rng = seededRng(5);
const questions = makeQuestions('q1', 'q2');

/** Card states for A-D (A is correct). */
const cards = (run: QuizRun) => ['A', 'B', 'C', 'D'].map((letter) => cardState(run, letter, 'A'));

describe('cardState in practice', () => {
    const run = startPractice(questions, rng);

    it('all cards can be picked at the start', () => {
        expect(cards(run)).toEqual(['idle', 'idle', 'idle', 'idle']);
    });

    it('a wrong pick turns only that card', () => {
        expect(cards(pickPractice(run, 'B', false))).toEqual(['idle', 'wrong', 'idle', 'idle']);
    });

    it('after solving: wrong cards stay turned, correct turns, the rest dims', () => {
        const solved = pickPractice(pickPractice(run, 'B', false), 'A', true);
        expect(cards(solved)).toEqual(['correct', 'wrong', 'dimmed', 'dimmed']);
    });

    it('a timeout reveals the correct answer without turning it', () => {
        expect(cards(timeoutPractice(run))).toEqual(['reveal', 'dimmed', 'dimmed', 'dimmed']);
    });
});

describe('cardState in exam', () => {
    const run = startExam(questions, rng);

    it('a wrong pick turns it and reveals the correct one', () => {
        expect(cards(pickExam(run, 'C', false))).toEqual(['reveal', 'dimmed', 'wrong', 'dimmed']);
    });

    it('a correct pick turns it', () => {
        expect(cards(pickExam(run, 'A', true))).toEqual(['correct', 'dimmed', 'dimmed', 'dimmed']);
    });

    it('a timeout reveals the correct answer', () => {
        expect(cards(timeoutExam(run))).toEqual(['reveal', 'dimmed', 'dimmed', 'dimmed']);
    });
});

describe('run helpers', () => {
    it('work for both modes', () => {
        const practice = startPractice(questions, rng);
        const exam = pickExam(startExam(questions, rng), 'A', true);

        expect(currentRunItem(practice)?.id).toBe(practice.queue[0].id);
        expect(currentRunItem(exam)?.id).toBe(exam.items[0].id);
        expect(runQuestionIds(exam).sort()).toEqual(['q1', 'q2']);
        expect(runStatuses(exam)).toEqual({ [exam.items[0].id]: 'correct' });
    });
});
