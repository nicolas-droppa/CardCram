import type { ReactNode } from 'react';
import type { CardState } from '@/core/run/current';
import { Kbd } from '@/components/ui/Kbd';

/** Look of the back side once the card is turned. */
const BACK = {
    correct: { face: 'border-correct/50 bg-correct/12', label: 'Correct', labelColor: 'text-correct' },
    wrong: { face: 'border-wrong/50 bg-wrong/12', label: 'Wrong', labelColor: 'text-wrong' },
} as const;

interface FaceProps {
    back?: boolean;
    className: string;
    children: ReactNode;
}

/** One side of the card. Both sides share one grid cell, so the card is as tall as the longer one. */
const Face = ({ back = false, className, children }: FaceProps) => (
    <div
        className={`flex items-start gap-3 rounded-xl border p-4 transition-colors backface-hidden [grid-area:1/1] ${
            back ? 'rotate-y-180' : ''
        } ${className}`}
    >
        {children}
    </div>
);

interface AnswerCardProps {
    /** Position, shown as the keyboard shortcut (1-4). */
    index: number;
    text: string;
    state: CardState;
    disabled: boolean;
    onPick: () => void;
}

/**
 * Answer that turns over when picked and shows whether it was right.
 */
export const AnswerCard = ({ index, text, state, disabled, onPick }: AnswerCardProps) => {
    const flipped = state === 'correct' || state === 'wrong';
    const back = BACK[state === 'wrong' ? 'wrong' : 'correct'];

    const front = [
        'bg-surface',
        state === 'reveal' ? 'border-correct/60 ring-1 ring-correct/40 ring-inset' : 'border-border',
        disabled ? '' : 'group-hover:border-accent/60 group-hover:bg-surface-raised',
    ].join(' ');

    return (
        <button
            type="button"
            onClick={onPick}
            disabled={disabled}
            aria-label={`Answer ${index + 1}: ${text}`}
            className={`group text-left perspective-[1200px] transition-opacity duration-300 ${
                state === 'dimmed' ? 'opacity-35' : ''
            } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
        >
            <div
                className={`grid h-full transition-transform duration-500 ease-out transform-3d ${flipped ? 'rotate-y-180' : ''}`}
            >
                <Face className={front}>
                    <Kbd className="mt-0.5 shrink-0">{index + 1}</Kbd>
                    <span className="flex-1 space-y-1">
                        {state === 'reveal' && <span className="block text-[11px] font-semibold text-correct">Correct answer</span>}
                        <span className="block text-[15px] leading-relaxed text-fg">{text}</span>
                    </span>
                </Face>

                <Face back className={back.face}>
                    <span className="flex-1 space-y-1">
                        <span className={`block text-[11px] font-semibold ${back.labelColor}`}>{back.label}</span>
                        <span className="block text-[15px] leading-relaxed text-fg">{text}</span>
                    </span>
                </Face>
            </div>
        </button>
    );
};
