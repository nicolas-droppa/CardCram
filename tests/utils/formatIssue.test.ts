import { describe, it, expect } from 'vitest';
import { formatIssue } from '@/utils/formatIssue';
import { PARSE_ISSUE } from '@/constants/parseIssues';
import { parseQuestionsCsv } from '@/core/csvParser';

describe('formatIssue', () => {
    it.each([
        [{ code: PARSE_ISSUE.MISSING_COLUMN, row: 1, params: { column: 'answers' } }, 'Row 1: Missing column "answers"'],
        [{ code: PARSE_ISSUE.MISSING_QUESTION, row: 4 }, 'Row 4: Question text is empty'],
        [{ code: PARSE_ISSUE.TOO_FEW_ANSWERS, row: 5, params: { count: 1 } }, 'Row 5: Needs at least 2 answers, found 1'],
        [{ code: PARSE_ISSUE.DUPLICATE_LETTER, row: 6, params: { letter: 'A' } }, 'Row 6: Answer letter A is used twice'],
        [
            { code: PARSE_ISSUE.INVALID_CORRECT, row: 7, params: { correct: 'E', options: 'A, B, C, D' } },
            'Row 7: Correct answer "E" is not among A, B, C, D',
        ],
        [{ code: PARSE_ISSUE.INVALID_CORRECT, row: 8, params: { correct: '', options: 'A, B' } }, 'Row 8: Correct answer is empty'],
        [{ code: PARSE_ISSUE.DUPLICATE_QUESTION, row: 9, params: { firstRow: 2 } }, 'Row 9: Same question as row 2'],
    ])('%o', (issue, expected) => {
        expect(formatIssue(issue)).toBe(expected);
    });

    it('formats every issue the parser can produce', () => {
        const { issues } = parseQuestionsCsv('Otázka,Odpovede,Správna odpoveď\n"Q?","A) x;",A\n"","A) x;\nB) y;",A');
        expect(issues.map(formatIssue)).toEqual(['Row 2: Needs at least 2 answers, found 1', 'Row 3: Question text is empty']);
    });
});
