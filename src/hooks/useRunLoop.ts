import { useEffect } from 'react';
import { EXAM_REVEAL_DELAY_MS, PRACTICE_ADVANCE_DELAY_MS, PRACTICE_TIMEOUT_DELAY_MS } from '@/constants/run';
import { remainingMs } from '@/core/stopwatch';
import { useQuizStore } from '@/store/useQuizStore';
import type { QuizRun } from '@/types/run';

/** How long a decided question stays on screen, null while answering. */
const advanceDelay = (run: QuizRun): number | null => {
    if (run.mode === 'exam') return run.phase === 'revealed' ? EXAM_REVEAL_DELAY_MS : null;
    if (run.phase === 'solved') return PRACTICE_ADVANCE_DELAY_MS;
    if (run.phase === 'timedOut') return PRACTICE_TIMEOUT_DELAY_MS;
    return null;
};

/**
 * Drives the run: moves to the next question after a delay, fires the question timer,
 * pauses the clocks while the app is hidden. Mounted once in App.
 */
export const useRunLoop = (): void => {
    const run = useQuizStore((s) => s.run);
    const questionWatch = useQuizStore((s) => s.questionWatch);
    const timeLimitSec = useQuizStore((s) => s.timeLimitSec);
    const advance = useQuizStore((s) => s.advance);
    const timeout = useQuizStore((s) => s.timeout);
    const pause = useQuizStore((s) => s.pause);
    const resume = useQuizStore((s) => s.resume);

    // Next question after the result was shown
    useEffect(() => {
        const delay = run && advanceDelay(run);
        if (delay === null || delay === undefined) return;

        const timer = setTimeout(advance, delay);
        return () => clearTimeout(timer);
    }, [run, advance]);

    // Question timer - runs only while answering and visible (a paused stopwatch has runningSince = null)
    useEffect(() => {
        if (!run || run.phase !== 'answering' || timeLimitSec === null || questionWatch?.runningSince == null) return;

        const timer = setTimeout(timeout, remainingMs(questionWatch, timeLimitSec, Date.now()));
        return () => clearTimeout(timer);
    }, [run, questionWatch, timeLimitSec, timeout]);

    // Clocks stop while the tab is hidden or the page is closed
    useEffect(() => {
        const handleVisibility = () => (document.hidden ? pause() : resume());

        if (!document.hidden) resume();
        document.addEventListener('visibilitychange', handleVisibility);
        window.addEventListener('pagehide', pause);
        return () => {
            document.removeEventListener('visibilitychange', handleVisibility);
            window.removeEventListener('pagehide', pause);
        };
    }, [pause, resume]);
};
