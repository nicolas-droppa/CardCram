import type { Question } from '@/types/quiz';

/**
 * Topic and question text.
 */
export const QuestionPrompt = ({ question }: { question: Question }) => (
    <div className="space-y-2.5">
        {question.topic && (
            <p className="text-xs text-muted">
                {question.topic.number !== null && <span className="mr-1.5 text-subtle tabular-nums">{question.topic.number}</span>}
                {question.topic.title}
            </p>
        )}
        <h2 className="text-lg leading-relaxed font-medium whitespace-pre-line text-fg @2xl:text-xl">{question.text}</h2>
    </div>
);
