import type { ReactNode } from 'react';

interface MenuItemProps {
    label: string;
    onClick: () => void;
    disabled?: boolean;
    /** Highlighted with a dot (e.g. active theme). */
    selected?: boolean;
    /** Shown before the label (e.g. theme swatch). */
    leading?: ReactNode;
}

/**
 * One row in a dropdown menu.
 */
export const MenuItem = ({ label, onClick, disabled = false, selected = false, leading }: MenuItemProps) => (
    <button
        type="button"
        role="menuitem"
        onClick={onClick}
        disabled={disabled}
        className={`flex w-full cursor-pointer items-center gap-2.5 px-3 py-1.5 text-left text-xs transition-colors disabled:cursor-not-allowed disabled:text-subtle ${
            selected ? 'bg-accent/10 text-accent' : 'text-muted hover:bg-surface-raised hover:text-fg'
        }`}
    >
        {leading}
        <span className="flex-1">{label}</span>
        {selected && <span className="size-1.5 rounded-full bg-accent" />}
    </button>
);

/** Small uppercase heading inside a dropdown. */
export const MenuHeading = ({ children }: { children: ReactNode }) => (
    <div className="px-3 pt-2 pb-1 text-[10px] font-semibold tracking-[0.14em] text-subtle uppercase">{children}</div>
);
