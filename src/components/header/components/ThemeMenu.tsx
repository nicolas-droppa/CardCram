import { THEMES, THEME_IDS, type Theme } from '@/theme';
import { useSettingsStore } from '@/store/useSettingsStore';
import { MenuHeading, MenuItem } from './MenuItem';

/** Mini preview of a theme: background with accent and text dots. */
const ThemeSwatch = ({ theme }: { theme: Theme }) => (
    <span
        className="flex h-4 w-7 shrink-0 items-center justify-center gap-0.5 rounded border border-border"
        style={{ backgroundColor: theme.colors.canvas }}
    >
        <span className="size-1.5 rounded-full" style={{ backgroundColor: theme.colors.accent }} />
        <span className="size-1.5 rounded-full" style={{ backgroundColor: theme.colors.fg }} />
    </span>
);

interface ThemeMenuProps {
    /** Called after a theme is picked (closes the menu). */
    onSelect: () => void;
}

/**
 * Content of the Settings menu: list of themes to pick from.
 */
export const ThemeMenu = ({ onSelect }: ThemeMenuProps) => {
    const themeId = useSettingsStore((s) => s.themeId);
    const setTheme = useSettingsStore((s) => s.setTheme);

    return (
        <>
            <MenuHeading>Theme</MenuHeading>
            {THEME_IDS.map((id) => (
                <MenuItem
                    key={id}
                    label={THEMES[id].label}
                    selected={id === themeId}
                    leading={<ThemeSwatch theme={THEMES[id]} />}
                    onClick={() => {
                        setTheme(id);
                        onSelect();
                    }}
                />
            ))}
        </>
    );
};
