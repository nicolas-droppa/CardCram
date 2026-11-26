import { useState } from 'react';
import { StatusDot } from '@/components/ui/StatusDot';
import type { QuestionStatus } from '@/constants/status';
import type { Question } from '@/types/quiz';

interface QuestionRowProps {
    question: Question;
    status: QuestionStatus;
    /** "Show correct" is on - highlight the correct answer. */
    showCorrect: boolean;
    /** Exam run in progress - answers stay hidden. */
    answersLocked: boolean;
}

/**
 * One question in the list. Click expands it with its answers.
 */
export const QuestionRow = ({ question, status, showCorrect, answersLocked }: QuestionRowProps) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <li>
            <button
                type="button"
                onClick={() => setExpanded((current) => !current)}
                aria-expanded={expanded}
                className="flex w-full cursor-pointer items-start gap-3 py-2 pr-3 pl-8 text-left transition-colors hover:bg-surface-raised/60"
            >
                <StatusDot status={status} className="mt-[7px]" />
                <span className={`text-[13px] leading-relaxed whitespace-pre-line text-fg ${expanded ? '' : 'line-clamp-2'}`}>
                    {question.text}
                </span>
            </button>

            {expanded &&
                (answersLocked ? (
                    <p className="pr-3 pb-3 pl-13 text-xs text-subtle">Answers are hidden during an exam run.</p>
                ) : (
                    <ul className="space-y-0.5 pr-3 pb-3 pl-11">
                        {question.answers.map((answer) => {
                            const highlight = showCorrect && answer.letter === question.correct;

                            return (
                                <li
                                    key={answer.letter}
                                    className={`flex gap-2.5 rounded-md px-2 py-1.5 text-[13px] leading-relaxed transition-colors ${
                                        highlight ? 'bg-correct/12 text-correct' : 'text-muted'
                                    }`}
                                >
                                    <span className={`font-semibold ${highlight ? '' : 'text-subtle'}`}>{answer.letter}</span>
                                    <span>{answer.text}</span>
                                </li>
                            );
                        })}
                    </ul>
                ))}
        </li>
    );
};
