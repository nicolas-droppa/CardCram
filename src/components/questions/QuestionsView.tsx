import { useMemo, useState } from 'react';
import { QUESTION_BANK } from '@/data/questionBank';
import { NO_TOPIC_KEY } from '@/core/topics';
import type { QuestionStatus } from '@/constants/status';
import { useSettingsStore } from '@/store/useSettingsStore';
import { Switch } from '@/components/ui/Switch';
import { normalizeText } from '@/utils/text';
import { SearchInput } from './components/SearchInput';
import { TopicFilter } from './components/TopicFilter';
import { ImportIssues } from './components/ImportIssues';
import { TopicSection } from './components/TopicSection';
import { StatusLegend } from './components/StatusLegend';

interface QuestionsViewProps {
    /** Question id -> state in the current run. Missing = not yet asked. */
    statuses: Record<string, QuestionStatus>;
    /** True during an exam run - answers can't be shown. */
    answersLocked: boolean;
}

const { questions, issues, topics, byId } = QUESTION_BANK;

/** Text a question is searched by: question + all answers, without diacritics. */
const searchIndex = new Map(
    questions.map((q) => [q.id, normalizeText([q.text, ...q.answers.map((a) => a.text)].join(' '))])
);

/**
 * Setup: topic filter for the next run, search, question list with run state.
 */
export const QuestionsView = ({ statuses, answersLocked }: QuestionsViewProps) => {
    const [query, setQuery] = useState('');
    // Not persisted on purpose - correct answers are hidden again after a reload
    const [showCorrectSetting, setShowCorrect] = useState(false);
    const showCorrect = showCorrectSetting && !answersLocked;
    const excluded = useSettingsStore((s) => s.excludedTopics);

    /** Ids matching the search, null when not searching. */
    const matches = useMemo(() => {
        const needle = normalizeText(query.trim());
        if (!needle) return null;
        return new Set(questions.filter((q) => searchIndex.get(q.id)?.includes(needle)).map((q) => q.id));
    }, [query]);

    const sections = topics
        .map((topic) => ({
            topic,
            questions: topic.questionIds
                .filter((id) => !matches || matches.has(id))
                .map((id) => byId.get(id))
                .filter((q) => q !== undefined),
        }))
        .filter((section) => section.questions.length > 0);

    const onlyUnnamedTopic = topics.length === 1 && topics[0].key === NO_TOPIC_KEY;

    if (questions.length === 0) {
        return (
            <div className="flex h-full flex-col bg-surface">
                {issues.length > 0 && <ImportIssues issues={issues} />}
                <p className="m-auto max-w-60 text-center text-xs text-subtle">
                    No questions loaded. Check <code className="text-muted">src/data/questions.csv</code>.
                </p>
            </div>
        );
    }

    return (
        <div className="flex h-full flex-col bg-surface">
            <div className="shrink-0 space-y-3 border-b border-border p-3">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-xs font-semibold text-fg">
                        {questions.length} questions
                        {!onlyUnnamedTopic && <span className="font-normal text-subtle"> · {topics.length} topics</span>}
                    </h2>
                    <Switch
                        label="Show correct"
                        checked={showCorrect}
                        onChange={setShowCorrect}
                        disabled={answersLocked}
                    />
                </div>
                <SearchInput value={query} onChange={setQuery} />
                {!onlyUnnamedTopic && <TopicFilter topics={topics} />}
            </div>

            {issues.length > 0 && <ImportIssues issues={issues} />}

            <div className="min-h-0 flex-1 overflow-y-auto">
                {sections.map(({ topic, questions: topicQuestions }) => (
                    <TopicSection
                        key={topic.key}
                        topic={topic}
                        questions={topicQuestions}
                        statuses={statuses}
                        excluded={excluded.includes(topic.key)}
                        showCorrect={showCorrect}
                        answersLocked={answersLocked}
                        forceOpen={matches !== null}
                        hideHeader={onlyUnnamedTopic}
                    />
                ))}

                {sections.length === 0 && (
                    <p className="p-6 text-center text-xs text-subtle">No questions match “{query.trim()}”.</p>
                )}
            </div>

            <StatusLegend />
        </div>
    );
};
