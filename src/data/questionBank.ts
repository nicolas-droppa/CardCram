import csv from './questions.csv?raw';
import { parseQuestionsCsv } from '@/core/csvParser';
import { buildTopics } from '@/core/topics';
import type { Question } from '@/types/quiz';

/**
 * Questions from src/data/questions.csv, parsed once when the app loads.
 * Static data - lives outside of stores.
 */
const { questions, issues } = parseQuestionsCsv(csv);

export const QUESTION_BANK = {
    questions,
    issues,
    topics: buildTopics(questions),
    byId: new Map<string, Question>(questions.map((question) => [question.id, question])),
};
