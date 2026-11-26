import { useEffect, useState } from 'react';
import { Button, type ButtonVariant } from './Button';

const ARMED_MS = 3000;

interface ConfirmButtonProps {
    label: string;
    /** Shown after the first click, a second click confirms. */
    confirmLabel: string;
    onConfirm: () => void;
    variant?: ButtonVariant;
    className?: string;
}

/**
 * Button that needs two clicks - for actions that throw away progress.
 * Goes back to normal after a few seconds.
 */
export const ConfirmButton = ({ label, confirmLabel, onConfirm, variant = 'secondary', className }: ConfirmButtonProps) => {
    const [armed, setArmed] = useState(false);

    useEffect(() => {
        if (!armed) return;
        const timer = setTimeout(() => setArmed(false), ARMED_MS);
        return () => clearTimeout(timer);
    }, [armed]);

    return (
        <Button
            variant={armed ? 'danger' : variant}
            className={className}
            onClick={() => {
                if (!armed) return setArmed(true);
                setArmed(false);
                onConfirm();
            }}
        >
            {armed ? confirmLabel : label}
        </Button>
    );
};
