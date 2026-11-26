import { describe, it, expect } from 'vitest';
import { selectQuestions } from '@/core/run/selection';
import { buildTopics } from '@/core/topics';
import { makeQuestion } from '../../helpers';

describe('selectQuestions', () => {
    const questions = [makeQuestion('q1', 'A', 'Docker'), makeQuestion('q2', 'A', 'Prolog'), makeQuestion('q3', 'A', 'Docker')];
    const topics = buildTopics(questions);
    const byId = new Map(questions.map((q) => [q.id, q]));

    it('returns all questions when nothing is excluded', () => {
        expect(selectQuestions(topics, [], byId).map((q) => q.id).sort()).toEqual(['q1', 'q2', 'q3']);
    });

    it('leaves out excluded topics', () => {
        expect(selectQuestions(topics, ['Docker'], byId).map((q) => q.id)).toEqual(['q2']);
    });

    it('ignores excluded keys of topics that no longer exist', () => {
        expect(selectQuestions(topics, ['Removed'], byId)).toHaveLength(3);
    });
});
