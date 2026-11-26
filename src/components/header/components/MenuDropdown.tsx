import type { ReactNode } from 'react';

interface MenuDropdownProps {
    label: string;
    isOpen: boolean;
    onToggle: () => void;
    children: ReactNode;
}

/**
 * Menu button with a dropdown panel.
 */
export const MenuDropdown = ({ label, isOpen, onToggle, children }: MenuDropdownProps) => (
    <div className="relative">
        <button
            type="button"
            onClick={onToggle}
            aria-haspopup="menu"
            aria-expanded={isOpen}
            className={`flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                isOpen ? 'bg-accent/10 text-fg' : 'text-muted hover:text-fg'
            }`}
        >
            <span>{label}</span>
            <svg
                className={`size-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M6 9l6 6 6-6" />
            </svg>
        </button>

        {isOpen && (
            <div
                role="menu"
                className="absolute left-0 z-50 mt-1 min-w-52 rounded-lg border border-border bg-surface py-1 shadow-xl"
            >
                {children}
            </div>
        )}
    </div>
);
