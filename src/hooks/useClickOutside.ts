import { useEffect, type RefObject } from 'react';

/**
 * Calls onOutside when the user presses outside of the element or hits Escape.
 * @param ref - Element to watch.
 * @param onOutside - Called on outside press or Escape.
 */
export const useClickOutside = (ref: RefObject<HTMLElement | null>, onOutside: () => void): void => {
    useEffect(() => {
        const handlePointerDown = (event: PointerEvent) => {
            if (!ref.current || ref.current.contains(event.target as Node)) return;
            onOutside();
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onOutside();
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [ref, onOutside]);
};
