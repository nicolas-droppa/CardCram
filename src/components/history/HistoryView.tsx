import { useEffect, useState } from 'react';
import { HISTORY_LIMIT } from '@/constants/run';
import { ConfirmButton } from '@/components/ui/ConfirmButton';
import { useQuizStore } from '@/store/useQuizStore';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { HistoryStats } from './components/HistoryStats';
import { ResultRow } from './components/ResultRow';

/**
 * Last finished exam runs with their answers.
 */
export const HistoryView = () => {
    const history = useQuizStore((s) => s.history);
    const clearHistory = useQuizStore((s) => s.clearHistory);
    const focusId = useWorkspaceStore((s) => s.historyFocusId);
    const [openId, setOpenId] = useState<string | null>(focusId);

    // "Review answers" in the exam summary opens that run
    useEffect(() => {
        if (focusId) setOpenId(focusId);
    }, [focusId]);

    if (history.length === 0) {
        return (
            <div className="flex h-full flex-col items-center justify-center gap-2 bg-surface p-8 text-center">
                <p className="text-sm font-medium text-fg">No exam runs yet</p>
                <p className="max-w-60 text-xs leading-relaxed text-muted">
                    Finish an exam and it shows up here with your answers. The last {HISTORY_LIMIT} runs are kept.
                </p>
            </div>
        );
    }

    return (
        <div className="flex h-full flex-col bg-surface">
            <HistoryStats history={history} />

            <ul className="min-h-0 flex-1 overflow-y-auto">
                {history.map((result) => (
                    <ResultRow
                        key={result.id}
                        result={result}
                        open={openId === result.id}
                        onToggle={() => setOpenId((current) => (current === result.id ? null : result.id))}
                    />
                ))}
            </ul>

            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border px-3 py-2">
                <span className="text-[11px] text-subtle">Last {HISTORY_LIMIT} exam runs are kept</span>
                <ConfirmButton variant="ghost" label="Clear" confirmLabel="Clear history?" onConfirm={clearHistory} />
            </div>
        </div>
    );
};
