import { useEffect, useState } from 'react';

/**
 * Current time that refreshes on an interval (for clocks and countdowns).
 * @param intervalMs - Refresh interval.
 * @param enabled - Stops refreshing when false.
 */
export const useNow = (intervalMs: number, enabled = true): number => {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        if (!enabled) return;
        const id = setInterval(() => setNow(Date.now()), intervalMs);
        return () => clearInterval(id);
    }, [intervalMs, enabled]);

    return now;
};
