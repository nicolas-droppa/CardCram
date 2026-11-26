import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SerializedDockview } from 'dockview-react';
import { THEMES, type Theme, type ThemeId } from '@/theme';
import { DEFAULT_TIME_LIMIT_SEC, RUN_MODE, type RunMode } from '@/constants/run';

/** Light theme if the system prefers it, otherwise dark. */
const detectTheme = (): ThemeId =>
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

export interface SavedLayout {
    version: number;
    layout: SerializedDockview;
}

interface SettingsState {
    themeId: ThemeId;
    setTheme: (themeId: ThemeId) => void;

    workspaceLayout: SavedLayout | null;
    setWorkspaceLayout: (workspaceLayout: SavedLayout | null) => void;

    /** Topics left out of the next run. Stored as excluded, so new topics are included by default. */
    excludedTopics: string[];
    toggleTopic: (key: string) => void;
    setExcludedTopics: (keys: string[]) => void;

    /** Settings for the next run. */
    mode: RunMode;
    setMode: (mode: RunMode) => void;
    timerEnabled: boolean;
    setTimerEnabled: (timerEnabled: boolean) => void;
    timeLimitSec: number;
    setTimeLimitSec: (timeLimitSec: number) => void;
}

export const useSettingsStore = create<SettingsState>()(
    persist(
        (set) => ({
            themeId: detectTheme(),
            setTheme: (themeId) => set({ themeId }),

            workspaceLayout: null,
            setWorkspaceLayout: (workspaceLayout) => set({ workspaceLayout }),

            excludedTopics: [],
            toggleTopic: (key) =>
                set((state) => ({
                    excludedTopics: state.excludedTopics.includes(key)
                        ? state.excludedTopics.filter((k) => k !== key)
                        : [...state.excludedTopics, key],
                })),
            setExcludedTopics: (excludedTopics) => set({ excludedTopics }),

            mode: RUN_MODE.PRACTICE,
            setMode: (mode) => set({ mode }),
            timerEnabled: false,
            setTimerEnabled: (timerEnabled) => set({ timerEnabled }),
            timeLimitSec: DEFAULT_TIME_LIMIT_SEC,
            setTimeLimitSec: (timeLimitSec) => set({ timeLimitSec }),
        }),
        {
            name: 'cardcram-settings',
            version: 1,
            partialize: (state) => ({
                themeId: state.themeId,
                workspaceLayout: state.workspaceLayout,
                excludedTopics: state.excludedTopics,
                mode: state.mode,
                timerEnabled: state.timerEnabled,
                timeLimitSec: state.timeLimitSec,
            }),
        }
    )
);

/**
 * Theme by id, falls back to dark (e.g. a removed theme still saved in localStorage).
 * @param themeId - Id from THEMES.
 */
export const getTheme = (themeId: ThemeId): Theme => THEMES[themeId] ?? THEMES.dark;

export const useTheme = (): Theme => useSettingsStore((s) => getTheme(s.themeId));
