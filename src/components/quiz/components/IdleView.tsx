import { useMemo } from 'react';
import { MODE_INFO } from '@/constants/run';
import { QUESTION_BANK } from '@/data/questionBank';
import { selectQuestions } from '@/core/run/selection';
import { Button } from '@/components/ui/Button';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useQuizStore } from '@/store/useQuizStore';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { formatDuration } from '@/utils/time';

/**
 * No run yet - what the next run will be and a start button.
 */
export const IdleView = () => {
    const mode = useSettingsStore((s) => s.mode);
    const timerEnabled = useSettingsStore((s) => s.timerEnabled);
    const timeLimitSec = useSettingsStore((s) => s.timeLimitSec);
    const excluded = useSettingsStore((s) => s.excludedTopics);
    const startNew = useQuizStore((s) => s.startNew);
    const showPanel = useWorkspaceStore((s) => s.showPanel);

    const count = useMemo(
        () => selectQuestions(QUESTION_BANK.topics, excluded, QUESTION_BANK.byId).length,
        [excluded]
    );

    return (
        <div className="flex h-full flex-col items-center justify-center gap-7 p-8 text-center">
            <div className="max-w-sm space-y-3">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-subtle uppercase">{MODE_INFO[mode].label}</p>
                <h2 className="text-3xl font-semibold text-fg tabular-nums">
                    {count} {count === 1 ? 'question' : 'questions'}
                </h2>
                <p className="text-sm leading-relaxed text-muted">{MODE_INFO[mode].description}</p>
                <p className="text-xs text-subtle">
                    {timerEnabled ? `${formatDuration(timeLimitSec * 1000)} per question` : 'No time limit'}
                </p>
            </div>

            <Button variant="primary" size="md" disabled={count === 0} onClick={startNew}>
                Start {MODE_INFO[mode].label.toLowerCase()}
            </Button>

            <button
                type="button"
                onClick={() => showPanel('setup')}
                className="cursor-pointer text-xs text-muted transition-colors hover:text-accent"
            >
                {count === 0 ? 'No topics selected. Pick some in Setup' : 'Change mode, timer or topics in Setup'}
            </button>
        </div>
    );
};
