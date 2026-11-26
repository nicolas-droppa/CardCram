import type { QuestionStatus } from '@/constants/status';
import type { QuizRun, RunItem } from '@/types/run';
import { currentPracticeItem } from './practice';
import { currentExamItem, examStatuses } from './exam';

/** Question on screen in either mode. */
export const currentRunItem = (run: QuizRun): RunItem | null =>
    run.mode === 'practice' ? currentPracticeItem(run) : currentExamItem(run);

/** Question id -> status dot, for the Setup list. */
export const runStatuses = (run: QuizRun): Record<string, QuestionStatus> =>
    run.mode === 'practice' ? run.statuses : examStatuses(run);

/** Ids of all questions in the run. */
export const runQuestionIds = (run: QuizRun): string[] =>
    (run.mode === 'practice' ? run.pool : run.items).map((item) => item.id);

/**
 * idle    - front side, can be picked
 * correct - turned, picked correctly
 * wrong   - turned, picked wrong
 * reveal  - not picked, highlighted as the correct one (timeout, wrong exam pick)
 * dimmed  - not relevant anymore
 */
export type CardState = 'idle' | 'correct' | 'wrong' | 'reveal' | 'dimmed';

/**
 * How an answer card looks right now.
 * @param run - Current run.
 * @param letter - Answer of the card.
 * @param correct - Correct letter of the question.
 */
export const cardState = (run: QuizRun, letter: string, correct: string): CardState => {
    if (run.mode === 'practice') {
        if (run.wrongPicks.includes(letter)) return 'wrong';
        if (run.phase === 'solved') return letter === correct ? 'correct' : 'dimmed';
        if (run.phase === 'timedOut') return letter === correct ? 'reveal' : 'dimmed';
        return 'idle';
    }

    if (run.phase !== 'revealed') return 'idle';
    const answer = run.answers[run.index];
    if (answer?.picked === letter) return answer.correct ? 'correct' : 'wrong';
    return letter === correct ? 'reveal' : 'dimmed';
};
