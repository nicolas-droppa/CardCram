import { THEMES, THEME_IDS } from '@/theme';
import { useSettingsStore } from '@/store/useSettingsStore';

export default function App() {
    const themeId = useSettingsStore((s) => s.themeId);
    const setTheme = useSettingsStore((s) => s.setTheme);

    return (
        <div className="flex h-dvh flex-col items-center justify-center gap-6 bg-canvas text-fg">
            <h1 className="text-3xl font-semibold tracking-tight">
                Card<span className="text-accent">Cram</span>
            </h1>

            <div className="flex max-w-xl flex-wrap justify-center gap-2">
                {THEME_IDS.map((id) => (
                    <button
                        key={id}
                        onClick={() => setTheme(id)}
                        className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                            id === themeId
                                ? 'border-accent bg-accent/10 text-accent'
                                : 'border-border bg-surface text-muted hover:bg-surface-raised'
                        }`}
                    >
                        {THEMES[id].label}
                    </button>
                ))}
            </div>

            <div className="flex gap-3 text-sm">
                <span className="rounded-md bg-correct/15 px-3 py-1 text-correct">Correct</span>
                <span className="rounded-md bg-wrong/15 px-3 py-1 text-wrong">Wrong</span>
                <span className="rounded-md bg-warning/15 px-3 py-1 text-warning">Warning</span>
            </div>
        </div>
    );
}
