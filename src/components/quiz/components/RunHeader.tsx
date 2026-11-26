import { MODE_INFO } from '@/constants/run';
import { formatDuration } from '@/utils/time';
import type { QuizRun } from '@/types/run';
import { ExamProgress } from './ExamProgress';

interface RunHeaderProps {
    run: QuizRun;
    elapsedMs: number;
}

/**
 * Mode, position in the run, score and total time.
 */
export const RunHeader = ({ run, elapsedMs }: RunHeaderProps) => (
    <div className="space-y-3">
        <div className="flex items-center justify-between gap-4 text-xs">
            <div className="flex min-w-0 items-center gap-2.5">
                <span className="rounded-md bg-accent/12 px-2 py-0.5 font-semibold text-accent">{MODE_INFO[run.mode].label}</span>
                <span className="truncate text-muted">
                    {run.mode === 'practice'
                        ? `Round ${run.round} · ${run.queue.length} left`
                        : `Question ${Math.min(run.index + 1, run.items.length)} of ${run.items.length}`}
                </span>
            </div>

            <div className="flex shrink-0 items-center gap-4 tabular-nums">
                {run.mode === 'practice' && (
                    <span className="text-muted" title="Correct on the first try / answered">
                        <span className="font-semibold text-fg">{run.correct}</span> / {run.answered}
                    </span>
                )}
                <span className="text-subtle">{formatDuration(elapsedMs)}</span>
            </div>
        </div>

        {run.mode === 'exam' && <ExamProgress run={run} />}
    </div>
);
