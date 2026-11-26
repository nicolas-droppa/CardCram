import { describe, it, expect } from 'vitest';
import { elapsedMs, pauseStopwatch, remainingMs, resumeStopwatch, startStopwatch } from '@/core/stopwatch';
import { formatDuration } from '@/utils/time';

describe('stopwatch', () => {
    it('counts only running time', () => {
        let sw = startStopwatch(1000);
        expect(elapsedMs(sw, 4000)).toBe(3000);

        sw = pauseStopwatch(sw, 4000);
        expect(elapsedMs(sw, 99000)).toBe(3000);

        sw = resumeStopwatch(sw, 100000);
        expect(elapsedMs(sw, 102000)).toBe(5000);
    });

    it('ignores pausing twice and resuming while running', () => {
        const paused = pauseStopwatch(startStopwatch(0), 1000);
        expect(pauseStopwatch(paused, 5000)).toBe(paused);

        const running = startStopwatch(0);
        expect(resumeStopwatch(running, 5000)).toBe(running);
    });

    it('gives remaining time of a question timer, never below zero', () => {
        const sw = startStopwatch(0);
        expect(remainingMs(sw, 120, 30000)).toBe(90000);
        expect(remainingMs(sw, 120, 500000)).toBe(0);
    });
});

describe('formatDuration', () => {
    it.each([
        [0, '0:00'],
        [7400, '0:07'],
        [750000, '12:30'],
        [3723000, '1:02:03'],
        [-5, '0:00'],
    ])('%i ms -> %s', (ms, expected) => {
        expect(formatDuration(ms)).toBe(expected);
    });
});
