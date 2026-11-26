import { MIN_ANSWERS } from '@/constants/csv';
import type { ParseIssueCode } from '@/constants/parseIssues';
import type { ParseIssue } from '@/types/quiz';

type Params = NonNullable<ParseIssue['params']>;

const MESSAGES: Record<ParseIssueCode, (params: Params) => string> = {
    CSV_SYNTAX: (p) => `CSV syntax error (${p.message})`,
    MISSING_COLUMN: (p) => `Missing column "${p.column}"`,
    MISSING_QUESTION: () => 'Question text is empty',
    TOO_FEW_ANSWERS: (p) => `Needs at least ${MIN_ANSWERS} answers, found ${p.count}`,
    DUPLICATE_LETTER: (p) => `Answer letter ${p.letter} is used twice`,
    INVALID_CORRECT: (p) =>
        p.correct ? `Correct answer "${p.correct}" is not among ${p.options}` : 'Correct answer is empty',
    DUPLICATE_QUESTION: (p) => `Same question as row ${p.firstRow}`,
};

/**
 * Human readable text of a parser issue.
 * @param issue - From parseQuestionsCsv.
 * @returns e.g. 'Row 7: Correct answer "E" is not among A, B, C, D'
 */
export const formatIssue = ({ code, row, params = {} }: ParseIssue): string => `Row ${row}: ${MESSAGES[code](params)}`;
