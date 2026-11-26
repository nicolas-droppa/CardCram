import { StatusDot } from '@/components/ui/StatusDot';
import { QUESTION_STATUS, STATUS_STYLE } from '@/constants/status';

/**
 * What the dot colors mean.
 */
export const StatusLegend = () => (
    <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-t border-border px-3 py-2">
        {Object.values(QUESTION_STATUS).map((status) => (
            <span key={status} className="flex items-center gap-1.5 text-[11px] text-subtle">
                <StatusDot status={status} />
                {STATUS_STYLE[status].label}
            </span>
        ))}
    </div>
);
