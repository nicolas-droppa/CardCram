import { useEffect, useRef } from 'react';
import { Chevron } from '@/components/ui/Chevron';
import { percent } from '@/core/run/stats';
import { formatDateTime, formatDuration } from '@/utils/time';
import type { ExamResult } from '@/types/run';
import { ScoreBar } from './ScoreBar';
import { TopicBreakdown } from './TopicBreakdown';
import { AnswerList } from './AnswerList';

interface ResultRowProps {
    result: ExamResult;
    open: boolean;
    onToggle: () => void;
}

/**
 * One exam run - score at a glance, topics and answers when opened.
 */
export const ResultRow = ({ result, open, onToggle }: ResultRowProps) => {
    const ref = useRef<HTMLLIElement>(null);
    const score = percent(result.correct, result.total);

    // Scroll an opened run into view (e.g. opened from the exam summary)
    useEffect(() => {
        if (open) ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }, [open]);

    return (
        <li ref={ref} className="border-b border-border">
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={open}
                className="flex w-full cursor-pointer items-start gap-2 px-3 py-3 text-left transition-colors hover:bg-surface-raised/60"
            >
                <Chevron open={open} className="mt-0.5 text-subtle" />
                <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3">
                        <span className="text-xs text-muted">{formatDateTime(result.finishedAt)}</span>
                        <span className="text-sm font-semibold text-fg tabular-nums">
                            {result.correct}
                            <span className="font-normal text-subtle"> / {result.total}</span>
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <ScoreBar percent={score} className="flex-1" />
                        <span className="w-9 text-right text-[11px] text-muted tabular-nums">{score}%</span>
                    </div>
                    <p className="text-[11px] text-subtle tabular-nums">
                        {formatDuration(result.durationMs)} ·{' '}
                        {result.timeLimitSec === null ? 'no timer' : `${result.timeLimitSec} s per question`}
                    </p>
                </div>
            </button>

            {open && (
                <div className="space-y-5 pr-3 pb-5 pl-8">
                    <TopicBreakdown result={result} />
                    <AnswerList result={result} />
                </div>
            )}
        </li>
    );
};
