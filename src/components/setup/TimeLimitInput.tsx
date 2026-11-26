import { useEffect, useState } from 'react';
import { MAX_TIME_LIMIT_SEC, MIN_TIME_LIMIT_SEC } from '@/constants/run';

interface TimeLimitInputProps {
    value: number;
    onChange: (seconds: number) => void;
    disabled: boolean;
}

/**
 * Seconds per question. Saved on blur / Enter, clamped to the allowed range.
 */
export const TimeLimitInput = ({ value, onChange, disabled }: TimeLimitInputProps) => {
    const [draft, setDraft] = useState(String(value));

    useEffect(() => setDraft(String(value)), [value]);

    const commit = () => {
        const seconds = Math.round(Number(draft));
        const next = Number.isFinite(seconds)
            ? Math.min(MAX_TIME_LIMIT_SEC, Math.max(MIN_TIME_LIMIT_SEC, seconds))
            : value;
        setDraft(String(next));
        if (next !== value) onChange(next);
    };

    return (
        <label className={`flex items-center gap-1.5 text-xs transition-colors ${disabled ? 'text-subtle' : 'text-muted'}`}>
            <input
                type="number"
                inputMode="numeric"
                min={MIN_TIME_LIMIT_SEC}
                max={MAX_TIME_LIMIT_SEC}
                value={draft}
                disabled={disabled}
                onChange={(event) => setDraft(event.target.value)}
                onBlur={commit}
                onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
                aria-label="Seconds per question"
                className="w-16 [appearance:textfield] rounded-md border border-border bg-canvas px-2 py-1 text-right text-xs text-fg tabular-nums transition-colors outline-none focus:border-accent/60 disabled:opacity-50 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            s
        </label>
    );
};
