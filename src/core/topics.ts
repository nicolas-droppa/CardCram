import type { Question } from '@/types/quiz';

/** Key for questions without a topic. */
export const NO_TOPIC_KEY = '__none__';

export interface TopicSummary {
    key: string;
    number: number | null;
    title: string;
    date: string | null;
    questionIds: string[];
}

/**
 * Groups questions by topic, sorted by topic number (topics without a number last).
 * @param questions - Parsed questions.
 */
export const buildTopics = (questions: Question[]): TopicSummary[] => {
    const byKey = new Map<string, TopicSummary>();

    for (const question of questions) {
        const key = question.topic?.key ?? NO_TOPIC_KEY;
        let topic = byKey.get(key);
        if (!topic) {
            topic = {
                key,
                number: question.topic?.number ?? null,
                title: question.topic?.title ?? 'No topic',
                date: question.topic?.date ?? null,
                questionIds: [],
            };
            byKey.set(key, topic);
        }
        topic.questionIds.push(question.id);
    }

    return [...byKey.values()].sort(
        (a, b) => (a.number ?? Infinity) - (b.number ?? Infinity) || a.title.localeCompare(b.title)
    );
};

