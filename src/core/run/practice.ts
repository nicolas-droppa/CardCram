import { QUESTION_STATUS } from '@/constants/status';
import { shuffle, type Rng } from '@/core/random';
import type { Question } from '@/types/quiz';
import type { PracticeRun, RunItem } from '@/types/run';

/**
 * Practice mode - endless rounds over the selected questions.
 *
 * - A wrong pick turns the card, the user picks again until correct.
 * - Questions not answered correctly on the first pick come back at the end of the round.
 * - Skip without a pick drops the question from the round and does not count.
 * - When the round is empty, a new reshuffled round starts.
 *
 * All functions are pure: they return a new run, or the same run when the action does not apply.
 */

const toItem = (question: Question, rng: Rng): RunItem => ({
    id: question.id,
    order: shuffle(
        question.answers.map((answer) => answer.letter),
        rng
    ),
});

const reshuffle = (item: RunItem, rng: Rng): RunItem => ({ id: item.id, order: shuffle(item.order, rng) });

/** Reshuffled pool, the question that was just on screen does not come first again. */
const newRoundQueue = (pool: RunItem[], lastId: string | undefined, rng: Rng): RunItem[] => {
    const queue = shuffle(pool, rng).map((item) => reshuffle(item, rng));
    if (queue.length > 1 && queue[0].id === lastId) [queue[0], queue[1]] = [queue[1], queue[0]];
    return queue;
};

/** Continues with the given queue, or starts a new round when it is empty. */
const moveOn = (run: PracticeRun, queue: RunItem[], lastId: string, rng: Rng): PracticeRun => {
    const next = { ...run, phase: 'answering' as const, wrongPicks: [] };
    if (queue.length > 0) return { ...next, queue };
    return { ...next, round: run.round + 1, queue: newRoundQueue(run.pool, lastId, rng), statuses: {} };
};

/**
 * New practice run.
 * @param questions - Selected questions (at least one).
 * @param rng - Random source.
 */
export const startPractice = (questions: Question[], rng: Rng = Math.random): PracticeRun => {
    const pool = questions.map((question) => toItem(question, rng));
    return {
        mode: 'practice',
        pool,
        round: 1,
        queue: shuffle(pool, rng),
        statuses: {},
        phase: 'answering',
        wrongPicks: [],
        answered: 0,
        correct: 0,
    };
};

/** Question on screen. */
export const currentPracticeItem = (run: PracticeRun): RunItem | null => run.queue[0] ?? null;

/**
 * User picked an answer.
 * @param run - Current run.
 * @param letter - Picked answer.
 * @param isCorrect - Whether it is the correct one.
 */
export const pickPractice = (run: PracticeRun, letter: string, isCorrect: boolean): PracticeRun => {
    const item = run.queue[0];
    if (!item || run.phase !== 'answering' || run.wrongPicks.includes(letter)) return run;

    const firstPick = run.wrongPicks.length === 0;
    const answered = run.answered + (firstPick ? 1 : 0);
    const correct = run.correct + (firstPick && isCorrect ? 1 : 0);

    if (isCorrect) {
        return {
            ...run,
            answered,
            correct,
            phase: 'solved',
            statuses: firstPick ? { ...run.statuses, [item.id]: QUESTION_STATUS.CORRECT } : run.statuses,
        };
    }

    return {
        ...run,
        answered,
        correct,
        wrongPicks: [...run.wrongPicks, letter],
        statuses: { ...run.statuses, [item.id]: QUESTION_STATUS.WRONG },
    };
};

/**
 * Time for the question ran out - counts as wrong, the correct answer is shown.
 * @param run - Current run.
 */
export const timeoutPractice = (run: PracticeRun): PracticeRun => {
    const item = run.queue[0];
    if (!item || run.phase !== 'answering') return run;

    return {
        ...run,
        phase: 'timedOut',
        answered: run.answered + (run.wrongPicks.length === 0 ? 1 : 0),
        statuses: { ...run.statuses, [item.id]: QUESTION_STATUS.WRONG },
    };
};

/** Leaves the current question - if it was wrong, it comes back at the end of the round. */
const leaveCurrent = (run: PracticeRun, rng: Rng): PracticeRun => {
    const [item, ...rest] = run.queue;
    const retry = run.statuses[item.id] === QUESTION_STATUS.WRONG;
    return moveOn(run, retry ? [...rest, reshuffle(item, rng)] : rest, item.id, rng);
};

/**
 * Next question after a correct pick or a timeout.
 * @param run - Current run.
 * @param rng - Random source.
 */
export const advancePractice = (run: PracticeRun, rng: Rng = Math.random): PracticeRun =>
    run.queue.length === 0 || run.phase === 'answering' ? run : leaveCurrent(run, rng);

/**
 * Skip button.
 * Without a pick the question leaves the round and does not count.
 * After a wrong pick it behaves like moving on (the question comes back later).
 * @param run - Current run.
 * @param rng - Random source.
 */
export const skipPractice = (run: PracticeRun, rng: Rng = Math.random): PracticeRun => {
    const [item, ...rest] = run.queue;
    if (!item) return run;

    if (run.phase === 'answering' && run.wrongPicks.length === 0) {
        const statuses = { ...run.statuses, [item.id]: run.statuses[item.id] ?? QUESTION_STATUS.SKIPPED };
        return moveOn({ ...run, statuses }, rest, item.id, rng);
    }

    return leaveCurrent(run, rng);
};
