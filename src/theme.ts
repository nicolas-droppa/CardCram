export interface ThemeColors {
    /** Page background. */
    canvas: string;
    /** Panels and cards. */
    surface: string;
    /** Hover, selected rows, raised elements. */
    surfaceRaised: string;
    border: string;
    /** Main text. */
    fg: string;
    /** Secondary text. */
    muted: string;
    /** Disabled text, placeholders. */
    subtle: string;
    accent: string;
    /** Text on an accent background. */
    accentFg: string;
    correct: string;
    wrong: string;
    warning: string;
}

export interface Theme {
    id: string;
    label: string;
    scheme: 'dark' | 'light';
    colors: ThemeColors;
}

export const THEMES = {
    dark: {
        id: 'dark',
        label: 'Slate Dark',
        scheme: 'dark',
        colors: {
            canvas: '#020617',
            surface: '#0f172a',
            surfaceRaised: '#1e293b',
            border: '#243146',
            fg: '#e2e8f0',
            muted: '#94a3b8',
            subtle: '#64748b',
            accent: '#38bdf8',
            accentFg: '#020617',
            correct: '#22c55e',
            wrong: '#ef4444',
            warning: '#f59e0b',
        },
    },

    light: {
        id: 'light',
        label: 'Clean Light',
        scheme: 'light',
        colors: {
            canvas: '#f8fafc',
            surface: '#ffffff',
            surfaceRaised: '#f1f5f9',
            border: '#e2e8f0',
            fg: '#0f172a',
            muted: '#3f4b5e',
            subtle: '#7c8aa0',
            accent: '#0284c7',
            accentFg: '#ffffff',
            correct: '#16a34a',
            wrong: '#dc2626',
            warning: '#d97706',
        },
    },

    monokai: {
        id: 'monokai',
        label: 'Monokai Pro',
        scheme: 'dark',
        colors: {
            canvas: '#19181a',
            surface: '#221f22',
            surfaceRaised: '#2d2a2e',
            border: '#403e41',
            fg: '#fcfcfa',
            muted: '#c1c0c0',
            subtle: '#8c8a8d',
            accent: '#ffd866',
            accentFg: '#19181a',
            correct: '#a9dc76',
            wrong: '#ff6188',
            warning: '#fc9867',
        },
    },

    nord: {
        id: 'nord',
        label: 'Nord',
        scheme: 'dark',
        colors: {
            canvas: '#2e3440',
            surface: '#3b4252',
            surfaceRaised: '#434c5e',
            border: '#4c566a',
            fg: '#eceff4',
            muted: '#d8dee9',
            subtle: '#a3aec4',
            accent: '#88c0d0',
            accentFg: '#2e3440',
            correct: '#a3be8c',
            wrong: '#bf616a',
            warning: '#ebcb8b',
        },
    },

    tokyoNight: {
        id: 'tokyoNight',
        label: 'Tokyo Night',
        scheme: 'dark',
        colors: {
            canvas: '#1a1b26',
            surface: '#1f2335',
            surfaceRaised: '#292e42',
            border: '#3b4261',
            fg: '#c0caf5',
            muted: '#a9b1d6',
            subtle: '#7d84ab',
            accent: '#7aa2f7',
            accentFg: '#1a1b26',
            correct: '#9ece6a',
            wrong: '#f7768e',
            warning: '#e0af68',
        },
    },

    catppuccin: {
        id: 'catppuccin',
        label: 'Catppuccin Mocha',
        scheme: 'dark',
        colors: {
            canvas: '#181825',
            surface: '#1e1e2e',
            surfaceRaised: '#313244',
            border: '#45475a',
            fg: '#cdd6f4',
            muted: '#bac2de',
            subtle: '#8a8fa8',
            accent: '#cba6f7',
            accentFg: '#1e1e2e',
            correct: '#a6e3a1',
            wrong: '#f38ba8',
            warning: '#f9e2af',
        },
    },

    gruvbox: {
        id: 'gruvbox',
        label: 'Gruvbox',
        scheme: 'dark',
        colors: {
            canvas: '#1d2021',
            surface: '#282828',
            surfaceRaised: '#3c3836',
            border: '#504945',
            fg: '#ebdbb2',
            muted: '#bdae93',
            subtle: '#a08f80',
            accent: '#fabd2f',
            accentFg: '#1d2021',
            correct: '#b8bb26',
            wrong: '#fb4934',
            warning: '#fe8019',
        },
    },

    rosePineDawn: {
        id: 'rosePineDawn',
        label: 'Rosé Pine Dawn',
        scheme: 'light',
        colors: {
            canvas: '#faf4ed',
            surface: '#fffaf3',
            surfaceRaised: '#f2e9e1',
            border: '#dfdad9',
            fg: '#4a4566',
            muted: '#625e80',
            subtle: '#86819a',
            accent: '#907aa9',
            accentFg: '#fffaf3',
            correct: '#286983',
            wrong: '#b4637a',
            warning: '#ea9d34',
        },
    },
} satisfies Record<string, Theme>;

export type ThemeId = keyof typeof THEMES;

export const THEME_IDS = Object.keys(THEMES) as ThemeId[];
