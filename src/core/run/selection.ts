import type { TopicSummary } from '@/core/topics';
import type { Question } from '@/types/quiz';

/**
 * Questions of the topics that are not excluded, in topic order.
 * @param topics - From buildTopics.
 * @param excluded - Topic keys left out of the run.
 * @param byId - Question lookup.
 */
export const selectQuestions = (
    topics: TopicSummary[],
    excluded: readonly string[],
    byId: ReadonlyMap<string, Question>
): Question[] =>
    topics
        .filter((topic) => !excluded.includes(topic.key))
        .flatMap((topic) => topic.questionIds)
        .map((id) => byId.get(id))
        .filter((question) => question !== undefined);
