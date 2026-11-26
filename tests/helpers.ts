import type { Question } from '@/types/quiz';

/**
 * Test question with answers A-D.
 * @param id - Id and text.
 * @param correct - Correct letter.
 * @param topic - Optional topic title (number 1).
 */
export const makeQuestion = (id: string, correct = 'A', topic?: string): Question => ({
    id,
    row: 2,
    text: `Question ${id}`,
    answers: ['A', 'B', 'C', 'D'].map((letter) => ({ letter, text: `${id}-${letter}` })),
    correct,
    topic: topic ? { key: topic, number: 1, title: topic, date: null } : null,
});

export const makeQuestions = (...ids: string[]): Question[] => ids.map((id) => makeQuestion(id));
