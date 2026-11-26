import { describe, it, expect } from 'vitest';
import { buildTopics, NO_TOPIC_KEY } from '@/core/topics';
import { parseTopic } from '@/core/csvParser';
import type { Question } from '@/types/quiz';

const question = (id: string, topic: string): Question => ({
    id,
    row: 2,
    text: id,
    answers: [],
    correct: 'A',
    topic: parseTopic(topic),
});

describe('buildTopics', () => {
    const topics = buildTopics([
        question('q1', '12. AI — 12. 11. 2026'),
        question('q2', ''),
        question('q3', '1. Docker — 1. 10. 2026'),
        question('q4', '12. AI — 12. 11. 2026'),
    ]);

    it('groups by topic and sorts by number, no topic last', () => {
        expect(topics.map((t) => [t.title, t.questionIds])).toEqual([
            ['Docker', ['q3']],
            ['AI', ['q1', 'q4']],
            ['No topic', ['q2']],
        ]);
    });

    it('reads number and uses a shared key for questions without a topic', () => {
        expect(topics.map((t) => t.number)).toEqual([1, 12, null]);
        expect(topics[2].key).toBe(NO_TOPIC_KEY);
    });
});
