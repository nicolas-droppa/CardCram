import { useMemo } from 'react';
import { MODE_INFO, RUN_MODE, type RunMode } from '@/constants/run';
import { QUESTION_BANK } from '@/data/questionBank';
import { selectQuestions } from '@/core/run/selection';
import { Button } from '@/components/ui/Button';
import { ConfirmButton } from '@/components/ui/ConfirmButton';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Switch } from '@/components/ui/Switch';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useQuizStore } from '@/store/useQuizStore';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { TimeLimitInput } from './TimeLimitInput';

const MODE_OPTIONS = Object.values(RUN_MODE).map((mode) => ({ value: mode, label: MODE_INFO[mode].label }));

/**
 * Mode, timer and the start button for the next run.
 */
export const RunConfig = () => {
    const mode = useSettingsStore((s) => s.mode);
    const setMode = useSettingsStore((s) => s.setMode);
    const timerEnabled = useSettingsStore((s) => s.timerEnabled);
    const setTimerEnabled = useSettingsStore((s) => s.setTimerEnabled);
    const timeLimitSec = useSettingsStore((s) => s.timeLimitSec);
    const setTimeLimitSec = useSettingsStore((s) => s.setTimeLimitSec);
    const excluded = useSettingsStore((s) => s.excludedTopics);
    const hasRun = useQuizStore((s) => s.run !== null);
    const startNew = useQuizStore((s) => s.startNew);
    const showPanel = useWorkspaceStore((s) => s.showPanel);

    const count = useMemo(
        () => selectQuestions(QUESTION_BANK.topics, excluded, QUESTION_BANK.byId).length,
        [excluded]
    );

    const start = () => {
        startNew();
        showPanel('quiz');
    };

    return (
        <div className="shrink-0 space-y-3 border-b border-border p-3">
            <SegmentedControl<RunMode> options={MODE_OPTIONS} value={mode} onChange={setMode} />
            <p className="text-xs leading-relaxed text-muted">{MODE_INFO[mode].description}</p>

            <div className="flex items-center justify-between gap-3">
                <Switch label="Time limit per question" checked={timerEnabled} onChange={setTimerEnabled} />
                <TimeLimitInput value={timeLimitSec} onChange={setTimeLimitSec} disabled={!timerEnabled} />
            </div>

            {hasRun ? (
                <ConfirmButton className="w-full" label="Start a new run" confirmLabel="Discard the current run?" onConfirm={start} />
            ) : (
                <Button variant="primary" className="w-full" disabled={count === 0} onClick={start}>
                    Start {MODE_INFO[mode].label.toLowerCase()} · {count} {count === 1 ? 'question' : 'questions'}
                </Button>
            )}
        </div>
    );
};
