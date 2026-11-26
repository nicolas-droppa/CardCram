import { QUESTION_BANK } from '@/data/questionBank';
import { cardState, currentRunItem } from '@/core/run/current';
import { elapsedMs, remainingMs } from '@/core/stopwatch';
import { useNow } from '@/hooks/useNow';
import { useRunShortcuts } from '@/hooks/useRunShortcuts';
import { useQuizStore } from '@/store/useQuizStore';
import type { QuizRun } from '@/types/run';
import { RunHeader } from './RunHeader';
import { TimerBar } from './TimerBar';
import { QuestionPrompt } from './QuestionPrompt';
import { AnswerCard } from './AnswerCard';
import { RunFeedback } from './RunFeedback';
import { RunControls } from './RunControls';

const CLOCK_REFRESH_MS = 250;

/**
 * Question on screen with its answer cards.
 */
export const RunView = ({ run }: { run: QuizRun }) => {
    const seq = useQuizStore((s) => s.seq);
    const totalWatch = useQuizStore((s) => s.totalWatch);
    const questionWatch = useQuizStore((s) => s.questionWatch);
    const timeLimitSec = useQuizStore((s) => s.timeLimitSec);
    const pick = useQuizStore((s) => s.pick);
    const now = useNow(CLOCK_REFRESH_MS);
    useRunShortcuts();

    const item = currentRunItem(run);
    const question = item && QUESTION_BANK.byId.get(item.id);
    if (!item || !question) return null;

    const answering = run.phase === 'answering';

    return (
        <div className="@container h-full overflow-y-auto">
            <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col gap-6 p-5 @2xl:p-8">
                <RunHeader run={run} elapsedMs={totalWatch ? elapsedMs(totalWatch, now) : 0} />

                {timeLimitSec !== null && questionWatch && (
                    <TimerBar remainingMs={remainingMs(questionWatch, timeLimitSec, now)} limitMs={timeLimitSec * 1000} />
                )}

                <QuestionPrompt question={question} />

                {/* key: fresh cards for every question, so turned cards don't animate back */}
                <div key={seq} className="grid gap-3 @xl:grid-cols-2">
                    {item.order.map((letter, index) => {
                        const state = cardState(run, letter, question.correct);

                        return (
                            <AnswerCard
                                key={letter}
                                index={index}
                                text={question.answers.find((answer) => answer.letter === letter)?.text ?? ''}
                                state={state}
                                disabled={!answering || state === 'wrong'}
                                onPick={() => pick(letter)}
                            />
                        );
                    })}
                </div>

                <RunFeedback run={run} />

                <div className="mt-auto">
                    <RunControls run={run} />
                </div>
            </div>
        </div>
    );
};
