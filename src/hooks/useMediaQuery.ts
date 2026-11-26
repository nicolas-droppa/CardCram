import { useCallback, useSyncExternalStore } from 'react';

/**
 * True while the CSS media query matches. Re-renders on change.
 * @param query - e.g. '(max-width: 767px)'.
 */
export const useMediaQuery = (query: string): boolean => {
    const subscribe = useCallback(
        (onChange: () => void) => {
            const media = window.matchMedia(query);
            media.addEventListener('change', onChange);
            return () => media.removeEventListener('change', onChange);
        },
        [query]
    );

    return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
};
