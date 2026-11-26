import type { ParseIssueCode } from '@/constants/parseIssues';

export interface Answer {
    letter: string;
    text: string;
}

export interface Topic {
    key: string;
    number: number | null;
    title: string;
    date: string | null;
}

export interface Question {
    id: string;
    row: number;
    text: string;
    answers: Answer[];
    correct: string;
    topic: Topic | null;
}

export interface ParseIssue {
    code: ParseIssueCode;
    row: number;
    params?: Record<string, string | number>;
}

export interface ParseResult {
    questions: Question[];
    issues: ParseIssue[];
}
