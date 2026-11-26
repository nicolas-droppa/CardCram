import type { QuestionStatus } from '@/constants/status';
import type { Answer, Topic } from '@/types/quiz';

/** A question in a run with its answers in shuffled order. */
export interface RunItem {
    id: string;
    /** Answer letters in display order. */
    order: string[];
}

/**
 * answering - waiting for a pick
 * solved    - picked correctly, waiting to move on
 * timedOut  - time ran out, correct answer is shown
 */
export type PracticePhase = 'answering' | 'solved' | 'timedOut';

export interface PracticeRun {
    mode: 'practice';
    /** All questions of the run, a new round reshuffles them. */
    pool: RunItem[];
    round: number;
    /** Questions left in this round, the first one is on screen. */
    queue: RunItem[];
    /** Question id -> state in this round. */
    statuses: Record<string, QuestionStatus>;
    phase: PracticePhase;
    /** Wrong letters picked on the current question. */
    wrongPicks: string[];
    /** Questions answered (first pick or timeout), skips excluded. */
    answered: number;
    /** Questions answered correctly on the first pick. */
    correct: number;
}

/**
 * answering - waiting for a pick
 * revealed  - result shown, waiting to move on
 */
export type ExamPhase = 'answering' | 'revealed';

export interface ExamAnswer {
    id: string;
    /** Null when the time ran out. */
    picked: string | null;
    correct: boolean;
}

export interface ExamRun {
    mode: 'exam';
    items: RunItem[];
    index: number;
    answers: ExamAnswer[];
    phase: ExamPhase;
}

export type QuizRun = PracticeRun | ExamRun;

/** Snapshot of one answer, so history survives changes in the CSV. */
export interface ExamResultAnswer {
    id: string;
    question: string;
    topic: Topic | null;
    picked: Answer | null;
    correctAnswer: Answer;
    correct: boolean;
}

/** A finished exam run in history. */
export interface ExamResult {
    id: string;
    startedAt: number;
    finishedAt: number;
    durationMs: number;
    /** Null when the timer was off. */
    timeLimitSec: number | null;
    correct: number;
    total: number;
    answers: ExamResultAnswer[];
}
