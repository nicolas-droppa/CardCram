interface ChevronProps {
    open: boolean;
    className?: string;
}

/**
 * Chevron pointing right when closed, down when open.
 */
export const Chevron = ({ open, className = '' }: ChevronProps) => (
    <svg
        className={`size-3.5 shrink-0 transition-transform duration-200 ${open ? 'rotate-90' : ''} ${className}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
    >
        <path d="M9 6l6 6-6 6" />
    </svg>
);
