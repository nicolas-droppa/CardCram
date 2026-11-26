import { useState } from 'react';
import { Chevron } from '@/components/ui/Chevron';
import { QUESTION_STATUS, type QuestionStatus } from '@/constants/status';
import type { TopicSummary } from '@/core/topics';
import type { Question } from '@/types/quiz';
import { QuestionRow } from './QuestionRow';

interface TopicSectionProps {
    topic: TopicSummary;
    questions: Question[];
    statuses: Record<string, QuestionStatus>;
    /** Topic is left out of the next run - shown dimmed. */
    excluded: boolean;
    showCorrect: boolean;
    answersLocked: boolean;
    /** Keep open regardless of the toggle (e.g. while searching). */
    forceOpen: boolean;
    /** Only one topic without a name - show just the rows. */
    hideHeader: boolean;
}

/**
 * Collapsible group of questions of one topic.
 */
export const TopicSection = ({
    topic,
    questions,
    statuses,
    excluded,
    showCorrect,
    answersLocked,
    forceOpen,
    hideHeader,
}: TopicSectionProps) => {
    const [open, setOpen] = useState(true);
    const isOpen = open || forceOpen || hideHeader;
    const correct = questions.filter((q) => statuses[q.id] === QUESTION_STATUS.CORRECT).length;

    return (
        <section className={`transition-opacity ${excluded ? 'opacity-40' : ''}`}>
            {!hideHeader && (
                <button
                    type="button"
                    onClick={() => setOpen((current) => !current)}
                    aria-expanded={isOpen}
                    title={topic.date ?? undefined}
                    className="sticky top-0 z-10 flex w-full cursor-pointer items-center gap-2 bg-surface/95 px-3 py-2 text-left backdrop-blur transition-colors hover:bg-surface-raised"
                >
                    <Chevron open={isOpen} className="text-subtle" />
                    <span className="min-w-0 flex-1 truncate text-xs font-semibold text-fg">
                        {topic.number !== null && <span className="mr-1.5 font-normal text-subtle tabular-nums">{topic.number}</span>}
                        {topic.title}
                    </span>
                    <span className="text-[11px] text-subtle tabular-nums">
                        {correct}/{questions.length}
                    </span>
                </button>
            )}

            {isOpen && (
                <ul className="pb-1">
                    {questions.map((question) => (
                        <QuestionRow
                            key={question.id}
                            question={question}
                            status={statuses[question.id] ?? QUESTION_STATUS.PENDING}
                            showCorrect={showCorrect}
                            answersLocked={answersLocked}
                        />
                    ))}
                </ul>
            )}
        </section>
    );
};
