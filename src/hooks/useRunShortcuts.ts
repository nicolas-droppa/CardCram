import { useEffect } from 'react';
import { currentRunItem } from '@/core/run/current';
import { useQuizStore } from '@/store/useQuizStore';

/** Typing into a field should not answer questions. */
const isTyping = (target: EventTarget | null) =>
    target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable="true"]') !== null;

/**
 * Keyboard while a run is on screen:
 * 1-9 pick an answer, Enter / Space continue, S skip (practice).
 */
export const useRunShortcuts = (): void => {
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.metaKey || event.ctrlKey || event.altKey || isTyping(event.target)) return;

            const state = useQuizStore.getState();
            const item = state.run && currentRunItem(state.run);
            if (!state.run || !item) return;

            const number = Number(event.key);
            if (Number.isInteger(number) && number >= 1 && number <= item.order.length) {
                event.preventDefault();
                state.pick(item.order[number - 1]);
                return;
            }

            if ((event.key === 'Enter' || event.key === ' ') && state.run.phase !== 'answering') {
                event.preventDefault();
                state.advance();
                return;
            }

            if (event.key.toLowerCase() === 's' && state.run.mode === 'practice') {
                event.preventDefault();
                state.skip();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);
};
