import { NO_TOPIC_KEY } from '@/core/topics';
import type { ExamResult } from '@/types/run';

export interface TopicScore {
    key: string;
    number: number | null;
    title: string;
    correct: number;
    total: number;
}

/**
 * Whole percent, 0 for an empty run.
 * @param correct - Correct answers.
 * @param total - All answers.
 */
export const percent = (correct: number, total: number): number => (total > 0 ? Math.round((correct / total) * 100) : 0);

/**
 * Score per topic of one exam run, sorted by topic number.
 * @param result - Finished exam run.
 */
export const topicBreakdown = (result: ExamResult): TopicScore[] => {
    const byKey = new Map<string, TopicScore>();

    for (const answer of result.answers) {
        const key = answer.topic?.key ?? NO_TOPIC_KEY;
        const score = byKey.get(key) ?? {
            key,
            number: answer.topic?.number ?? null,
            title: answer.topic?.title ?? 'No topic',
            correct: 0,
            total: 0,
        };
        score.total += 1;
        if (answer.correct) score.correct += 1;
        byKey.set(key, score);
    }

    return [...byKey.values()].sort(
        (a, b) => (a.number ?? Infinity) - (b.number ?? Infinity) || a.title.localeCompare(b.title)
    );
};

export interface HistoryStats {
    runs: number;
    averagePercent: number;
    bestPercent: number;
}

/**
 * Overview of all runs in history, null when it is empty.
 * @param history - Exam results.
 */
export const historyStats = (history: ExamResult[]): HistoryStats | null => {
    if (history.length === 0) return null;
    const percents = history.map((result) => percent(result.correct, result.total));

    return {
        runs: history.length,
        averagePercent: Math.round(percents.reduce((sum, value) => sum + value, 0) / percents.length),
        bestPercent: Math.max(...percents),
    };
};
