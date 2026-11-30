import { useState } from 'react';
import { StatusDot } from '@/components/ui/StatusDot';
import { Switch } from '@/components/ui/Switch';
import { QUESTION_STATUS } from '@/constants/status';
import type { ExamResult } from '@/types/run';

/**
 * Every question of a run with the picked and the correct answer.
 */
export const AnswerList = ({ result }: { result: ExamResult }) => {
    const [onlyMistakes, setOnlyMistakes] = useState(false);
    const answers = onlyMistakes ? result.answers.filter((answer) => !answer.correct) : result.answers;

    return (
        <section className="space-y-2">
            <div className="flex items-center justify-between gap-3">
                <h3 className="text-[10px] font-semibold tracking-[0.14em] text-subtle uppercase">Answers</h3>
                <Switch label="Only mistakes" checked={onlyMistakes} onChange={setOnlyMistakes} />
            </div>

            {answers.length === 0 && <p className="py-2 text-xs text-muted">No mistakes in this run.</p>}

            <ul className="space-y-3">
                {answers.map((answer) => (
                    <li key={answer.id} className="flex gap-3">
                        <StatusDot
                            status={answer.correct ? QUESTION_STATUS.CORRECT : QUESTION_STATUS.WRONG}
                            className="mt-[7px]"
                        />
                        <div className="min-w-0 space-y-1">
                            <p className="text-[13px] leading-relaxed whitespace-pre-line text-fg">{answer.question}</p>

                            {answer.correct ? (
                                <p className="text-xs leading-relaxed text-muted">{answer.correctAnswer.text}</p>
                            ) : (
                                <>
                                    <p className="text-xs leading-relaxed text-wrong">
                                        {answer.picked ? answer.picked.text : 'No answer, time ran out'}
                                    </p>
                                    <p className="text-xs leading-relaxed text-correct">{answer.correctAnswer.text}</p>
                                </>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
};
