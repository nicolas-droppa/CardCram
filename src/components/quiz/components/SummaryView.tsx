import { Button } from '@/components/ui/Button';
import { useQuizStore, type RunSummary } from '@/store/useQuizStore';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { formatDuration } from '@/utils/time';

const Stat = ({ label, value }: { label: string; value: string }) => (
    <div className="space-y-1">
        <dt className="text-[11px] tracking-[0.12em] text-subtle uppercase">{label}</dt>
        <dd className="text-sm font-medium text-fg tabular-nums">{value}</dd>
    </div>
);

/**
 * Result of the run that just ended.
 */
export const SummaryView = ({ summary }: { summary: RunSummary }) => {
    const startNew = useQuizStore((s) => s.startNew);
    const dismissSummary = useQuizStore((s) => s.dismissSummary);
    const focusHistory = useWorkspaceStore((s) => s.focusHistory);
    const percent = summary.total > 0 ? Math.round((summary.correct / summary.total) * 100) : 0;
    const isExam = summary.mode === 'exam';

    return (
        <div className="flex h-full flex-col items-center justify-center gap-8 p-8 text-center">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-subtle uppercase">
                {isExam ? 'Exam finished' : 'Practice stopped'}
            </p>

            <div className="space-y-2">
                <p className="tabular-nums">
                    <span className="text-6xl font-semibold text-fg">{summary.correct}</span>
                    <span className="text-2xl text-subtle"> / {summary.total}</span>
                </p>
                <p className="text-sm text-muted">
                    {percent}% {isExam ? 'correct' : 'correct on the first try'}
                </p>
            </div>

            <dl className="flex gap-10">
                <Stat label="Time" value={formatDuration(summary.durationMs)} />
                {summary.rounds !== null && <Stat label="Rounds" value={String(summary.rounds)} />}
                {isExam && <Stat label="History" value="Saved" />}
            </dl>

            <div className="flex gap-2">
                <Button variant="primary" size="md" onClick={startNew}>
                    Go again
                </Button>
                {isExam && summary.resultId && (
                    <Button size="md" onClick={() => focusHistory(summary.resultId!)}>
                        Review answers
                    </Button>
                )}
                <Button size="md" variant="ghost" onClick={dismissSummary}>
                    Done
                </Button>
            </div>
        </div>
    );
};
