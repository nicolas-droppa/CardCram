import { percent, topicBreakdown } from '@/core/run/stats';
import type { ExamResult } from '@/types/run';
import { ScoreBar } from './ScoreBar';

/**
 * Score per topic of one run - shows which topics need more practice.
 */
export const TopicBreakdown = ({ result }: { result: ExamResult }) => (
    <section className="space-y-2">
        <h3 className="text-[10px] font-semibold tracking-[0.14em] text-subtle uppercase">By topic</h3>
        <ul className="space-y-2">
            {topicBreakdown(result).map((topic) => (
                <li key={topic.key} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-3 text-xs">
                        <span className="min-w-0 truncate text-fg">
                            {topic.number !== null && <span className="mr-1.5 text-subtle tabular-nums">{topic.number}</span>}
                            {topic.title}
                        </span>
                        <span className="shrink-0 text-muted tabular-nums">
                            {topic.correct}/{topic.total}
                        </span>
                    </div>
                    <ScoreBar percent={percent(topic.correct, topic.total)} />
                </li>
            ))}
        </ul>
    </section>
);
