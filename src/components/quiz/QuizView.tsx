import { useQuizStore } from '@/store/useQuizStore';
import { RunView } from './components/RunView';
import { SummaryView } from './components/SummaryView';
import { IdleView } from './components/IdleView';

/**
 * Quiz panel: the run, its summary, or the start screen.
 */
export const QuizView = () => {
    const run = useQuizStore((s) => s.run);
    const summary = useQuizStore((s) => s.summary);

    if (run) return <RunView run={run} />;
    if (summary) return <SummaryView summary={summary} />;
    return <IdleView />;
};
