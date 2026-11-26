import { STATUS_STYLE, type QuestionStatus } from '@/constants/status';

interface StatusDotProps {
    status: QuestionStatus;
    className?: string;
}

/**
 * Small colored dot showing the state of a question.
 */
export const StatusDot = ({ status, className = '' }: StatusDotProps) => (
    <span
        title={STATUS_STYLE[status].label}
        className={`inline-block size-2 shrink-0 rounded-full transition-colors duration-300 ${STATUS_STYLE[status].dot} ${className}`}
    />
);
