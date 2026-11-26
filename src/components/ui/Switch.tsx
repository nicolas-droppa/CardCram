interface SwitchProps {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
}

/**
 * Small on/off toggle with a label on the left.
 */
export const Switch = ({ label, checked, onChange, disabled = false }: SwitchProps) => (
    <label
        className={`flex items-center gap-2 text-[11px] transition-colors select-none ${
            disabled ? 'cursor-not-allowed text-subtle' : 'cursor-pointer text-muted hover:text-fg'
        }`}
    >
        {label}
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            disabled={disabled}
            onClick={() => onChange(!checked)}
            className={`relative h-4 w-7 shrink-0 cursor-[inherit] rounded-full transition-colors ${
                checked ? 'bg-accent' : 'bg-surface-raised ring-1 ring-border ring-inset'
            }`}
        >
            <span
                className={`absolute top-0.5 left-0.5 size-3 rounded-full transition-all duration-200 ${
                    checked ? 'translate-x-3 bg-accent-fg' : 'bg-subtle'
                }`}
            />
        </button>
    </label>
);
