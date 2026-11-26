import type { ButtonHTMLAttributes } from 'react';

const VARIANTS = {
    primary: 'bg-accent text-accent-fg hover:brightness-110 disabled:opacity-40 disabled:hover:brightness-100',
    secondary: 'border border-border bg-surface text-fg hover:bg-surface-raised disabled:text-subtle',
    ghost: 'text-muted hover:bg-surface-raised hover:text-fg disabled:text-subtle',
    danger: 'bg-wrong/15 text-wrong hover:bg-wrong/25',
} as const;

const SIZES = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-10 px-5 text-sm',
} as const;

export type ButtonVariant = keyof typeof VARIANTS;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: keyof typeof SIZES;
}

/**
 * App button.
 */
export const Button = ({ variant = 'secondary', size = 'sm', className = '', ...props }: ButtonProps) => (
    <button
        type="button"
        className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-[color,background-color,filter] disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
        {...props}
    />
);
