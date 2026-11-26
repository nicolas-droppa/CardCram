import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { THEMES, type Theme, type ThemeId } from '@/theme';

/** Light theme if the system prefers it, otherwise dark. */
const detectTheme = (): ThemeId =>
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

interface SettingsState {
    themeId: ThemeId;
    setTheme: (themeId: ThemeId) => void;
}

export const useSettingsStore = create<SettingsState>()(
    persist(
        (set) => ({
            themeId: detectTheme(),
            setTheme: (themeId) => set({ themeId }),
        }),
        {
            name: 'cardcram-settings',
            version: 1,
            partialize: (state) => ({ themeId: state.themeId }),
        }
    )
);

/**
 * Theme by id, falls back to dark (e.g. a removed theme still saved in localStorage).
 * @param themeId - Id from THEMES.
 */
export const getTheme = (themeId: ThemeId): Theme => THEMES[themeId] ?? THEMES.dark;

export const useTheme = (): Theme => useSettingsStore((s) => getTheme(s.themeId));
