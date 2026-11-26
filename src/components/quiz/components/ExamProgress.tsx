import type { ExamRun } from '@/types/run';

/**
 * One square per exam question: green / red when answered, outlined = current.
 */
export const ExamProgress = ({ run }: { run: ExamRun }) => (
    <div className="flex flex-wrap gap-1" aria-label={`Question ${run.index + 1} of ${run.items.length}`}>
        {run.items.map((item, index) => {
            const answer = run.answers[index];
            const style = answer
                ? answer.correct
                    ? 'bg-correct'
                    : 'bg-wrong'
                : index === run.index
                  ? 'bg-accent/20 ring-1 ring-accent ring-inset'
                  : 'bg-surface-raised';

            return <span key={item.id} className={`size-2.5 rounded-[3px] transition-colors duration-300 ${style}`} />;
        })}
    </div>
);
