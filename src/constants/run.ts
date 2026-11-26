/**
 * Quiz run configuration.
 */

export const RUN_MODE = {
    PRACTICE: 'practice',
    EXAM: 'exam',
} as const;

export type RunMode = (typeof RUN_MODE)[keyof typeof RUN_MODE];

/** Pause after a correct pick before the next question (practice). */
export const PRACTICE_ADVANCE_DELAY_MS = 900;

/** How long the result of a pick stays visible (exam). */
export const EXAM_REVEAL_DELAY_MS = 1200;

/** Per-question time limit offered when the timer is turned on. */
export const DEFAULT_TIME_LIMIT_SEC = 120;
export const MIN_TIME_LIMIT_SEC = 5;
export const MAX_TIME_LIMIT_SEC = 3600;

/** Finished exam runs kept in history. */
export const HISTORY_LIMIT = 10;

/** Pause after a timeout before the next question (practice) - time to read the correct answer. */
export const PRACTICE_TIMEOUT_DELAY_MS = 2200;

export const MODE_INFO: Record<RunMode, { label: string; description: string }> = {
    practice: {
        label: 'Practice',
        description: 'Endless rounds. Wrong answers come back at the end until you get them right.',
    },
    exam: {
        label: 'Exam',
        description: 'Every question once, one try each. The result is saved to history.',
    },
};
