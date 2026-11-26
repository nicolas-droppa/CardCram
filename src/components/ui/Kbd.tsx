import type { ReactNode } from 'react';

/**
 * Keyboard key hint. Hidden on touch devices.
 */
export const Kbd = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
    <kbd
        className={`hidden min-w-5 items-center justify-center rounded border border-border px-1 font-sans text-[10px] leading-4 text-subtle pointer-fine:inline-flex ${className}`}
    >
        {children}
    </kbd>
);
