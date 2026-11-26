import type { TopicSummary } from '@/core/topics';
import { useSettingsStore } from '@/store/useSettingsStore';

interface TopicFilterProps {
    topics: TopicSummary[];
}

/**
 * Topic chips - pick which topics go into the next run.
 */
export const TopicFilter = ({ topics }: TopicFilterProps) => {
    const excluded = useSettingsStore((s) => s.excludedTopics);
    const toggleTopic = useSettingsStore((s) => s.toggleTopic);
    const setExcludedTopics = useSettingsStore((s) => s.setExcludedTopics);

    const includedCount = topics
        .filter((topic) => !excluded.includes(topic.key))
        .reduce((sum, topic) => sum + topic.questionIds.length, 0);

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
                <span className="text-muted">
                    Next run: <span className="font-semibold text-fg tabular-nums">{includedCount}</span> questions
                </span>
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={() => setExcludedTopics([])}
                        className="cursor-pointer text-muted transition-colors hover:text-accent"
                    >
                        All
                    </button>
                    <button
                        type="button"
                        onClick={() => setExcludedTopics(topics.map((topic) => topic.key))}
                        className="cursor-pointer text-muted transition-colors hover:text-accent"
                    >
                        None
                    </button>
                </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
                {topics.map((topic) => {
                    const active = !excluded.includes(topic.key);

                    return (
                        <button
                            key={topic.key}
                            type="button"
                            onClick={() => toggleTopic(topic.key)}
                            aria-pressed={active}
                            title={topic.date ? `${topic.title} — ${topic.date}` : topic.title}
                            className={`flex max-w-full cursor-pointer items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition-colors ${
                                active
                                    ? 'border-accent/40 bg-accent/10 text-fg'
                                    : 'border-border text-subtle hover:border-subtle hover:text-muted'
                            }`}
                        >
                            {topic.number !== null && (
                                <span className={`tabular-nums ${active ? 'text-accent' : ''}`}>{topic.number}</span>
                            )}
                            <span className="truncate">{topic.title}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
