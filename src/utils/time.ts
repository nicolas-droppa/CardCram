/**
 * Duration as a clock: "0:07", "12:30", "1:02:03".
 * @param ms - Duration in milliseconds.
 */
export const formatDuration = (ms: number): string => {
    const total = Math.floor(Math.max(0, ms) / 1000);
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    const ss = String(seconds).padStart(2, '0');

    return hours > 0 ? `${hours}:${String(minutes).padStart(2, '0')}:${ss}` : `${minutes}:${ss}`;
};

const DATE_TIME = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
});

/**
 * Date and time of a run: "26 Nov, 21:30".
 * @param timestamp - Milliseconds since epoch.
 */
export const formatDateTime = (timestamp: number): string => DATE_TIME.format(timestamp);
