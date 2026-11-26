import { formatDuration } from '@/utils/time';

interface TimerBarProps {
    remainingMs: number;
    limitMs: number;
}

/**
 * Time left on the question - thin bar that turns orange, then red, near the end.
 */
export const TimerBar = ({ remainingMs, limitMs }: TimerBarProps) => {
    const ratio = Math.min(1, remainingMs / limitMs);
    const color = ratio < 0.1 ? 'bg-wrong' : ratio < 0.25 ? 'bg-warning' : 'bg-accent';

    return (
        <div className="flex items-center gap-3" role="timer" aria-label="Time left">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface-raised">
                <div
                    className={`h-full rounded-full transition-[width,background-color] duration-300 ease-linear ${color}`}
                    style={{ width: `${ratio * 100}%` }}
                />
            </div>
            <span className="w-10 text-right text-xs text-muted tabular-nums">
                {formatDuration(Math.ceil(remainingMs / 1000) * 1000)}
            </span>
        </div>
    );
};
