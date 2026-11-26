import Papa from 'papaparse';
import { CSV_COLUMNS, MIN_ANSWERS, REQUIRED_COLUMNS, type CsvColumn } from '@/constants/csv';
import { PARSE_ISSUE } from '@/constants/parseIssues';
import type { Answer, ParseIssue, ParseResult, Question, Topic } from '@/types/quiz';
import { hash } from '@/utils/hash';

/** Split before "B) ", "C) "... at a line break or after "; " (answers on one line). */
const ANSWER_SPLIT = /(?:\r?\n|;\s+)(?=[A-Z]\)\s)/;

/** "A) text;" -> letter + text without the trailing semicolon. */
const ANSWER_PATTERN = /^([A-Z])\)\s*([\s\S]*?)\s*;?\s*$/;

/** "12. Title — 12. 11. 2026" -> number, title, date. */
const TOPIC_PATTERN = /^(\d+)\.\s*(.+?)\s+[—–-]\s+(.+)$/;

/**
 * Splits the answers cell into options by their letters, so semicolons
 * inside an answer's text are kept.
 * @param raw - Cell content, e.g. "A) Noha;\nB) Ruka;".
 */
export const parseAnswers = (raw: string): Answer[] =>
    raw
        .trim()
        .split(ANSWER_SPLIT)
        .map((chunk) => chunk.trim().match(ANSWER_PATTERN))
        .filter((match): match is RegExpMatchArray => match !== null && match[2] !== '')
        .map(([, letter, text]) => ({ letter, text }));

/**
 * Parses the topic cell. Unknown formats are kept whole as the title.
 * @param raw - Cell content, e.g. "1. Kontajnerizácia aplikácii — 1. 10. 2026".
 */
export const parseTopic = (raw: string): Topic | null => {
    const value = raw.trim();
    if (!value) return null;

    const match = value.match(TOPIC_PATTERN);
    if (!match) return { key: value, number: null, title: value, date: null };

    const [, number, title, date] = match;
    return { key: value, number: Number(number), title, date };
};

/** Finds which CSV header belongs to which column. */
const resolveColumns = (headers: string[]): Partial<Record<CsvColumn, string>> => {
    const columns: Partial<Record<CsvColumn, string>> = {};
    for (const [column, aliases] of Object.entries(CSV_COLUMNS) as [CsvColumn, string[]][]) {
        const header = headers.find((h) => aliases.includes(h.trim().toLowerCase()));
        if (header) columns[column] = header;
    }
    return columns;
};

/** "c", "C)", " C. " -> "C" */
const normalizeLetter = (raw: string): string => raw.toUpperCase().replace(/[^A-Z]/g, '');

/**
 * Reads questions from a CSV export (e.g. Google Forms responses).
 * Empty rows are skipped silently, invalid rows are skipped and reported.
 * @param csv - CSV text.
 * @returns Valid questions and issues with spreadsheet row numbers.
 */
export const parseQuestionsCsv = (csv: string): ParseResult => {
    const { data, errors, meta } = Papa.parse<Record<string, string>>(csv, {
        header: true,
        skipEmptyLines: true,
        transformHeader: (header) => header.replace(/^\uFEFF/, '').trim(),
    });

    const columns = resolveColumns(meta.fields ?? []);
    const missing = REQUIRED_COLUMNS.filter((column) => !columns[column]);
    if (missing.length > 0) {
        return {
            questions: [],
            issues: missing.map((column) => ({ code: PARSE_ISSUE.MISSING_COLUMN, row: 1, params: { column } })),
        };
    }

    const issues: ParseIssue[] = errors
        .filter((error) => error.type === 'Quotes')
        .map((error) => ({ code: PARSE_ISSUE.CSV_SYNTAX, row: (error.row ?? 0) + 2, params: { message: error.message } }));

    const questions: Question[] = [];
    const firstRowById = new Map<string, number>();

    data.forEach((record, index) => {
        const row = index + 2;
        const get = (column: CsvColumn): string => {
            const header = columns[column];
            return header ? (record[header] ?? '').trim() : '';
        };

        const text = get('question');
        const answersRaw = get('answers');
        const correctRaw = get('correct');

        if (!text && !answersRaw && !correctRaw) return;

        if (!text) {
            issues.push({ code: PARSE_ISSUE.MISSING_QUESTION, row });
            return;
        }

        const answers = parseAnswers(answersRaw);
        if (answers.length < MIN_ANSWERS) {
            issues.push({ code: PARSE_ISSUE.TOO_FEW_ANSWERS, row, params: { count: answers.length } });
            return;
        }

        const letters = answers.map((answer) => answer.letter);
        const duplicate = letters.find((letter, i) => letters.indexOf(letter) !== i);
        if (duplicate) {
            issues.push({ code: PARSE_ISSUE.DUPLICATE_LETTER, row, params: { letter: duplicate } });
            return;
        }

        const correct = normalizeLetter(correctRaw);
        if (!letters.includes(correct)) {
            issues.push({
                code: PARSE_ISSUE.INVALID_CORRECT,
                row,
                params: { correct: correctRaw, options: letters.join(', ') },
            });
            return;
        }

        const id = hash(text);
        const firstRow = firstRowById.get(id);
        if (firstRow !== undefined) {
            issues.push({ code: PARSE_ISSUE.DUPLICATE_QUESTION, row, params: { firstRow } });
            return;
        }
        firstRowById.set(id, row);

        questions.push({ id, row, text, answers, correct, topic: parseTopic(get('topic')) });
    });

    return { questions, issues };
};
