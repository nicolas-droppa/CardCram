interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
}

/**
 * Search field for questions (matches question and answer text, ignores diacritics).
 */
export const SearchInput = ({ value, onChange }: SearchInputProps) => (
    <div className="relative">
        <svg
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-subtle"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
        >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
            type="search"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Search questions"
            className="w-full rounded-md border border-border bg-canvas py-1.5 pr-2 pl-8 text-xs text-fg transition-colors outline-none placeholder:text-subtle focus:border-accent/60"
        />
    </div>
);
