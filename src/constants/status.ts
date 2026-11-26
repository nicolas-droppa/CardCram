/**
 * State of a question in the current run.
 */
export const QUESTION_STATUS = {
    PENDING: 'pending',
    CORRECT: 'correct',
    RETRY: 'retry',
    SKIPPED: 'skipped',
} as const;

export type QuestionStatus = (typeof QUESTION_STATUS)[keyof typeof QUESTION_STATUS];

/** Dot color class and legend label for each status. */
export const STATUS_STYLE: Record<QuestionStatus, { dot: string; label: string }> = {
    pending: { dot: 'bg-subtle/50', label: 'Not yet' },
    correct: { dot: 'bg-correct', label: 'Correct' },
    retry: { dot: 'bg-wrong', label: 'To retry' },
    skipped: { dot: 'bg-warning', label: 'Skipped' },
};
