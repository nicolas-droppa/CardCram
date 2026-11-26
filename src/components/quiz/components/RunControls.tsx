import { Button } from '@/components/ui/Button';
import { ConfirmButton } from '@/components/ui/ConfirmButton';
import { Kbd } from '@/components/ui/Kbd';
import { useQuizStore } from '@/store/useQuizStore';
import type { QuizRun } from '@/types/run';

/**
 * Skip (practice), restart and stop / quit.
 */
export const RunControls = ({ run }: { run: QuizRun }) => {
    const skip = useQuizStore((s) => s.skip);
    const stop = useQuizStore((s) => s.stop);
    const startNew = useQuizStore((s) => s.startNew);

    return (
        <div className="flex items-center justify-between gap-2 border-t border-border pt-4">
            <div>
                {run.mode === 'practice' && (
                    <Button variant="ghost" onClick={skip}>
                        Skip <Kbd>S</Kbd>
                    </Button>
                )}
            </div>

            <div className="flex gap-2">
                <ConfirmButton variant="ghost" label="Restart" confirmLabel="Restart?" onConfirm={startNew} />
                {run.mode === 'practice' ? (
                    <Button onClick={stop}>Stop</Button>
                ) : (
                    <ConfirmButton label="Quit" confirmLabel="Quit without saving?" onConfirm={stop} />
                )}
            </div>
        </div>
    );
};
