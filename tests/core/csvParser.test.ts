import { describe, it, expect } from 'vitest';
import { parseAnswers, parseQuestionsCsv, parseTopic } from '@/core/csvParser';
import { PARSE_ISSUE } from '@/constants/parseIssues';

const HEADER = 'Časová pečiatka,Otázka,Odpovede,Správna odpoveď,Téma';
const ANSWERS = 'A) Prvá;\nB) Druhá;\nC) Tretia;\nD) Štvrtá;';
const TOPIC = '1. Kontajnerizácia aplikácii — 1. 10. 2026';

/** One CSV row the way Google Sheets exports it (every cell quoted). */
const row = (question: string, answers = ANSWERS, correct = 'A', topic = TOPIC) =>
    ['24.11.2026 17:18:39', question, answers, correct, topic]
        .map((cell) => `"${cell.replaceAll('"', '""')}"`)
        .join(',');

const csv = (...rows: string[]) => [HEADER, ...rows].join('\n');

/** Codes of all issues for the CSV. */
const codesOf = (text: string) => parseQuestionsCsv(text).issues.map((issue) => issue.code);

describe('parseAnswers', () => {
    it('splits by letters and strips trailing semicolons', () => {
        expect(parseAnswers(ANSWERS)).toEqual([
            { letter: 'A', text: 'Prvá' },
            { letter: 'B', text: 'Druhá' },
            { letter: 'C', text: 'Tretia' },
            { letter: 'D', text: 'Štvrtá' },
        ]);
    });

    it.each([
        ['semicolon inside an answer', 'A) jedna; dva;\nB) tri;', ['jedna; dva', 'tri']],
        ['answers on one line', 'A) Áno; B) Nie;', ['Áno', 'Nie']],
        ['five answers', 'A) prvá;\nB) druhá;\nC) tretia;\nD) štvrtá;\nE) piata;', ['prvá', 'druhá', 'tretia', 'štvrtá', 'piata']],
        ['period before the semicolon', 'A) Ľavá rekurzia.;\nB) Pravá.;', ['Ľavá rekurzia.', 'Pravá.']],
        ['windows line endings', 'A) x;\r\nB) y;', ['x', 'y']],
        ['code with a trailing dot', 'A) COPY . .;\nB) CMD ["app"];', ['COPY . .', 'CMD ["app"]']],
    ])('%s', (_name, raw, expected) => {
        expect(parseAnswers(raw).map((answer) => answer.text)).toEqual(expected);
    });
});

describe('parseTopic', () => {
    it('reads number, title and date', () => {
        expect(parseTopic('12. AI-asistovaný vývoj software — 12. 11. 2026')).toEqual({
            key: '12. AI-asistovaný vývoj software — 12. 11. 2026',
            number: 12,
            title: 'AI-asistovaný vývoj software',
            date: '12. 11. 2026',
        });
    });

    it('keeps unknown formats whole', () => {
        expect(parseTopic('Docker')).toEqual({ key: 'Docker', number: null, title: 'Docker', date: null });
    });

    it('returns null for an empty cell', () => {
        expect(parseTopic('  ')).toBeNull();
    });
});

describe('parseQuestionsCsv', () => {
    it('parses a valid row', () => {
        const { questions, issues } = parseQuestionsCsv(csv(row('Čo je cgroups?', ANSWERS, 'C')));

        expect(issues).toEqual([]);
        expect(questions).toHaveLength(1);
        expect(questions[0]).toMatchObject({
            row: 2,
            text: 'Čo je cgroups?',
            correct: 'C',
            topic: { number: 1, title: 'Kontajnerizácia aplikácii' },
        });
        expect(questions[0].answers).toHaveLength(4);
    });

    it('skips empty rows silently and keeps spreadsheet row numbers', () => {
        const { questions, issues } = parseQuestionsCsv(csv(',,,,', ',,,,', row('Otázka?')));

        expect(issues).toEqual([]);
        expect(questions[0].row).toBe(4);
    });

    it('works without the topic column', () => {
        const text = 'Otázka,Odpovede,Správna odpoveď\n"Q?","A) x;\nB) y;",B';
        expect(parseQuestionsCsv(text).questions[0]).toMatchObject({ correct: 'B', topic: null });
    });

    it('accepts the Možnosti answer header', () => {
        const text = 'Časová pečiatka,Otázka,Možnosti,Správna odpoveď,Téma\n"","Q?","A) x;\nB) y;",B,"Téma"';
        expect(parseQuestionsCsv(text).questions[0]).toMatchObject({ text: 'Q?', correct: 'B' });
    });

    it.each(['c', 'C)', ' C. '])('accepts "%s" as the correct answer', (correct) => {
        expect(parseQuestionsCsv(csv(row('Q?', ANSWERS, correct))).questions[0].correct).toBe('C');
    });

    it.each([
        ['missing question', row('', ANSWERS), PARSE_ISSUE.MISSING_QUESTION],
        ['one answer only', row('Q?', 'A) Len jedna;'), PARSE_ISSUE.TOO_FEW_ANSWERS],
        ['duplicate letter', row('Q?', 'A) x;\nA) y;'), PARSE_ISSUE.DUPLICATE_LETTER],
        ['correct letter not among answers', row('Q?', ANSWERS, 'E'), PARSE_ISSUE.INVALID_CORRECT],
        ['empty correct answer', row('Q?', ANSWERS, ''), PARSE_ISSUE.INVALID_CORRECT],
    ])('%s', (_name, line, expected) => {
        const { questions, issues } = parseQuestionsCsv(csv(line));

        expect(questions).toEqual([]);
        expect(issues).toMatchObject([{ code: expected, row: 2 }]);
    });

    it('reports a duplicate question with the row of the first one', () => {
        const { questions, issues } = parseQuestionsCsv(csv(row('Q?'), row('Q?')));

        expect(questions).toHaveLength(1);
        expect(issues).toEqual([{ code: PARSE_ISSUE.DUPLICATE_QUESTION, row: 3, params: { firstRow: 2 } }]);
    });

    it('reports a missing required column', () => {
        expect(parseQuestionsCsv('Otázka,Téma\n"Q?","T"').issues).toEqual([
            { code: PARSE_ISSUE.MISSING_COLUMN, row: 1, params: { column: 'answers' } },
            { code: PARSE_ISSUE.MISSING_COLUMN, row: 1, params: { column: 'correct' } },
        ]);
    });

    it('ignores a BOM and unknown columns', () => {
        expect(codesOf(`\uFEFF${csv(row('Q?'))}`)).toEqual([]);
    });

    it('gives the same id for the same question text', () => {
        const first = parseQuestionsCsv(csv(row('Q?'))).questions[0].id;
        const second = parseQuestionsCsv(csv(row('Iná?'), row('Q?'))).questions[1].id;
        expect(first).toBe(second);
    });
});
