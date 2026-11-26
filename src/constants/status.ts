/**
 * State of a question in the current run (practice round or exam).
 */
export const QUESTION_STATUS = {
    PENDING: 'pending',
    CORRECT: 'correct',
    /** Wrong on the first pick (practice: asked again at the end of the round). */
    WRONG: 'wrong',
    SKIPPED: 'skipped',
} as const;

export type QuestionStatus = (typeof QUESTION_STATUS)[keyof typeof QUESTION_STATUS];

/** Dot color class and legend label for each status. */
export const STATUS_STYLE: Record<QuestionStatus, { dot: string; label: string }> = {
    pending: { dot: 'bg-subtle/50', label: 'Not yet' },
    correct: { dot: 'bg-correct', label: 'Correct' },
    wrong: { dot: 'bg-wrong', label: 'Wrong' },
    skipped: { dot: 'bg-warning', label: 'Skipped' },
};
