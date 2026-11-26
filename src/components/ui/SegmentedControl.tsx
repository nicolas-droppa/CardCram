interface SegmentedControlProps<T extends string> {
    options: { value: T; label: string }[];
    value: T;
    onChange: (value: T) => void;
}

/**
 * Pick one of a few options (e.g. Practice / Exam).
 */
export function SegmentedControl<T extends string>({ options, value, onChange }: SegmentedControlProps<T>) {
    return (
        <div role="radiogroup" className="grid auto-cols-fr grid-flow-col gap-1 rounded-lg bg-canvas p-1 ring-1 ring-border ring-inset">
            {options.map((option) => {
                const selected = option.value === value;

                return (
                    <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => onChange(option.value)}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                            selected ? 'bg-surface-raised text-fg shadow-sm' : 'text-muted hover:text-fg'
                        }`}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}
