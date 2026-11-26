import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { PANELS } from '@/constants/workspace';
import { PANEL_COMPONENTS } from './panelComponents';

/**
 * Phone workspace - one panel at a time, switched by the bottom bar.
 * All panels stay mounted so their state survives switching.
 */
export const MobileWorkspace = () => {
    const activeId = useWorkspaceStore((s) => s.mobilePanel);
    const showPanel = useWorkspaceStore((s) => s.showPanel);

    return (
        <div className="flex h-full w-full flex-col">
            <div className="relative min-h-0 flex-1">
                {PANELS.map(({ id }) => {
                    const Panel = PANEL_COMPONENTS[id];
                    const isActive = id === activeId;

                    return (
                        <div key={id} className={`absolute inset-0 ${isActive ? '' : 'invisible'}`} aria-hidden={!isActive}>
                            <Panel />
                        </div>
                    );
                })}
            </div>

            <nav className="flex shrink-0 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)]">
                {PANELS.map(({ id, title }) => {
                    const isActive = id === activeId;

                    return (
                        <button
                            key={id}
                            type="button"
                            onClick={() => showPanel(id)}
                            aria-current={isActive ? 'page' : undefined}
                            className={`flex-1 cursor-pointer py-3 text-xs font-medium transition-colors ${
                                isActive ? 'text-accent shadow-[inset_0_2px_0_var(--cc-accent)]' : 'text-muted hover:text-fg'
                            }`}
                        >
                            {title}
                        </button>
                    );
                })}
            </nav>
        </div>
    );
};
