export type CsvColumn = 'question' | 'answers' | 'correct' | 'topic';

/**
 * Accepted header names for each column (compared lowercase, trimmed).
 */
export const CSV_COLUMNS: Record<CsvColumn, string[]> = {
    question: ['otázka', 'question'],
    answers: ['odpovede', 'možnosti', 'answers'],
    correct: ['správna odpoveď', 'correct answer', 'correct'],
    topic: ['téma', 'topic'],
};

export const REQUIRED_COLUMNS: CsvColumn[] = ['question', 'answers', 'correct'];

export const MIN_ANSWERS = 2;
