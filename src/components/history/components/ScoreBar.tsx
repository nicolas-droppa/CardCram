interface ScoreBarProps {
    percent: number;
    className?: string;
}

/**
 * Thin horizontal bar filled by the score.
 */
export const ScoreBar = ({ percent, className = '' }: ScoreBarProps) => (
    <div className={`h-1 overflow-hidden rounded-full bg-surface-raised ${className}`}>
        <div className="h-full rounded-full bg-correct transition-[width] duration-500" style={{ width: `${percent}%` }} />
    </div>
);
