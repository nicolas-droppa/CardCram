/**
 * Pausable stopwatch as plain data (serializable to localStorage).
 * Pausing while the app is hidden or closed keeps the total time honest.
 */
export interface Stopwatch {
    /** Time collected before the current running segment. */
    elapsedMs: number;
    /** Start of the current segment, null while paused. */
    runningSince: number | null;
}

export const startStopwatch = (now: number): Stopwatch => ({ elapsedMs: 0, runningSince: now });

export const pauseStopwatch = (stopwatch: Stopwatch, now: number): Stopwatch =>
    stopwatch.runningSince === null
        ? stopwatch
        : { elapsedMs: stopwatch.elapsedMs + Math.max(0, now - stopwatch.runningSince), runningSince: null };

export const resumeStopwatch = (stopwatch: Stopwatch, now: number): Stopwatch =>
    stopwatch.runningSince === null ? { ...stopwatch, runningSince: now } : stopwatch;

export const elapsedMs = (stopwatch: Stopwatch, now: number): number =>
    stopwatch.elapsedMs + (stopwatch.runningSince === null ? 0 : Math.max(0, now - stopwatch.runningSince));

/**
 * Time left on a per-question timer.
 * @param stopwatch - Started when the question appeared.
 * @param limitSec - Time limit.
 * @param now - Current time.
 */
export const remainingMs = (stopwatch: Stopwatch, limitSec: number, now: number): number =>
    Math.max(0, limitSec * 1000 - elapsedMs(stopwatch, now));
