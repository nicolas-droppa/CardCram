import { useMemo } from 'react';
import { RunConfig } from '@/components/setup/RunConfig';
import { QuestionsView } from '@/components/questions/QuestionsView';
import { runStatuses } from '@/core/run/current';
import { useQuizStore } from '@/store/useQuizStore';

const NO_STATUSES = {};

export const SetupPanel = () => {
    const run = useQuizStore((s) => s.run);
    const statuses = useMemo(() => (run ? runStatuses(run) : NO_STATUSES), [run]);

    return (
        <div className="flex h-full flex-col bg-surface">
            <RunConfig />
            <div className="min-h-0 flex-1">
                <QuestionsView statuses={statuses} answersLocked={run?.mode === 'exam'} />
            </div>
        </div>
    );
};
