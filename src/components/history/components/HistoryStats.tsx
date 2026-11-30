import { historyStats, percent } from '@/core/run/stats';
import type { ExamResult } from '@/types/run';

const Stat = ({ label, value }: { label: string; value: string }) => (
    <div className="space-y-0.5">
        <dt className="text-[10px] tracking-[0.14em] text-subtle uppercase">{label}</dt>
        <dd className="text-lg font-semibold text-fg tabular-nums">{value}</dd>
    </div>
);

/**
 * Runs, average, best and a bar per run (oldest left, newest right).
 */
export const HistoryStats = ({ history }: { history: ExamResult[] }) => {
    const stats = historyStats(history);
    if (!stats) return null;

    const oldestFirst = [...history].reverse();

    return (
        <div className="flex items-end justify-between gap-4 border-b border-border p-3">
            <dl className="flex gap-6">
                <Stat label="Runs" value={String(stats.runs)} />
                <Stat label="Average" value={`${stats.averagePercent}%`} />
                <Stat label="Best" value={`${stats.bestPercent}%`} />
            </dl>

            <div className="flex h-10 items-end gap-1" aria-hidden>
                {oldestFirst.map((result, index) => {
                    const value = percent(result.correct, result.total);
                    const isLatest = index === oldestFirst.length - 1;

                    return (
                        <span
                            key={result.id}
                            title={`${value}%`}
                            className={`w-1.5 rounded-sm ${isLatest ? 'bg-accent' : 'bg-accent/35'}`}
                            style={{ height: `${Math.max(8, value)}%` }}
                        />
                    );
                })}
            </div>
        </div>
    );
};
