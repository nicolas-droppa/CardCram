import { MenuBar } from './components/MenuBar';

/**
 * Top bar: logo and menus on the left. Mode controls will go in the center.
 */
export const Header = () => (
    <header className="relative flex h-11 w-full shrink-0 items-center justify-between border-b border-border bg-surface px-4 select-none">
        <div className="flex items-center gap-3">
            <span className="text-sm font-bold tracking-wide text-fg">
                Card<span className="text-accent">Cram</span>
            </span>
            <MenuBar />
        </div>
    </header>
);
