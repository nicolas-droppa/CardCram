import type { QuizRun } from '@/types/run';
import { Kbd } from '@/components/ui/Kbd';

/** Short message under the cards, null when there is nothing to say. */
const feedback = (run: QuizRun): { text: string; color: string } | null => {
    if (run.mode === 'practice') {
        if (run.phase === 'solved') {
            return run.wrongPicks.length === 0
                ? { text: 'Correct!', color: 'text-correct' }
                : { text: 'Got it. This one comes back later.', color: 'text-muted' };
        }
        if (run.phase === 'timedOut') return { text: "Time's up. This one comes back later.", color: 'text-warning' };
        if (run.wrongPicks.length > 0) return { text: 'Not quite, try again.', color: 'text-wrong' };
        return null;
    }

    if (run.phase !== 'revealed') return null;
    const answer = run.answers[run.index];
    if (answer?.correct) return { text: 'Correct!', color: 'text-correct' };
    return answer?.picked === null ? { text: "Time's up.", color: 'text-warning' } : { text: 'Wrong.', color: 'text-wrong' };
};

/**
 * Result line under the cards. Keeps its height so the layout does not jump.
 */
export const RunFeedback = ({ run }: { run: QuizRun }) => {
    const message = feedback(run);
    const canContinue = run.phase !== 'answering';

    return (
        <div className="flex h-5 items-center justify-between gap-3 text-sm" aria-live="polite">
            <span className={`font-medium ${message?.color ?? ''}`}>{message?.text}</span>
            {canContinue && (
                <span className="flex items-center gap-1.5 text-xs text-subtle">
                    <Kbd>Enter</Kbd>
                    <span className="hidden pointer-fine:inline">to continue</span>
                </span>
            )}
        </div>
    );
};
