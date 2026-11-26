import { getTheme, useSettingsStore } from '@/store/useSettingsStore';
import type { Theme } from '@/theme';

/** "surfaceRaised" -> "surface-raised" */
const toKebab = (key: string): string => key.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);

/**
 * Puts theme colors on <html> as CSS variables (read by Tailwind, see index.css)
 * and colors the mobile browser bar.
 * @param theme - Theme to apply.
 */
export const applyTheme = (theme: Theme): void => {
    const root = document.documentElement;

    for (const [key, value] of Object.entries(theme.colors)) {
        root.style.setProperty(`--cc-${toKebab(key)}`, value);
    }
    root.style.colorScheme = theme.scheme;
    root.dataset.theme = theme.id;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'theme-color';
        document.head.append(meta);
    }
    meta.content = theme.colors.canvas;
};

// Apply before the first render (no flash) and keep in sync with the settings store
applyTheme(getTheme(useSettingsStore.getState().themeId));

useSettingsStore.subscribe((state, previous) => {
    if (state.themeId !== previous.themeId) applyTheme(getTheme(state.themeId));
});
