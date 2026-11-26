import { useEffect, useRef } from 'react';
import { DockviewReact, themeDark, themeLight, type DockviewApi, type DockviewReadyEvent } from 'dockview-react';
import { useSettingsStore, useTheme } from '@/store/useSettingsStore';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { LAYOUT_VERSION } from '@/constants/workspace';
import { applyDefaultLayout } from '@/utils/dockLayout';
import { PANEL_COMPONENTS } from './panelComponents';
import './dockviewTheme.css';

const SAVE_DELAY_MS = 300;

/** Restores the saved layout, false if there is none or it is outdated. */
const restoreLayout = (api: DockviewApi): boolean => {
    const saved = useSettingsStore.getState().workspaceLayout;
    if (saved?.version !== LAYOUT_VERSION) return false;

    try {
        api.fromJSON(saved.layout);
        return api.panels.length > 0;
    } catch {
        return false;
    }
};

/** Saves the layout after the user stops dragging or resizing. Returns the cleanup. */
const subscribe = (api: DockviewApi): (() => void) => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const layoutSub = api.onDidLayoutChange(() => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            useSettingsStore.getState().setWorkspaceLayout({ version: LAYOUT_VERSION, layout: api.toJSON() });
        }, SAVE_DELAY_MS);
    });

    return () => {
        clearTimeout(timer);
        layoutSub.dispose();
    };
};

/**
 * Desktop/tablet workspace - draggable, resizable panels.
 */
export const DockWorkspace = () => {
    const theme = useTheme();
    const setDockApi = useWorkspaceStore((s) => s.setDockApi);
    const apiRef = useRef<DockviewApi | null>(null);
    const cleanupRef = useRef<(() => void) | null>(null);

    const handleReady = ({ api }: DockviewReadyEvent) => {
        cleanupRef.current?.();
        if (!restoreLayout(api)) applyDefaultLayout(api);

        apiRef.current = api;
        setDockApi(api);
        cleanupRef.current = subscribe(api);
    };

    // StrictMode (dev) unmounts and mounts again without a new onReady -> reconnect the same api
    useEffect(() => {
        if (apiRef.current && !cleanupRef.current) {
            setDockApi(apiRef.current);
            cleanupRef.current = subscribe(apiRef.current);
        }

        return () => {
            cleanupRef.current?.();
            cleanupRef.current = null;
            setDockApi(null);
        };
    }, [setDockApi]);

    return (
        <div className="cc-dock h-full w-full">
            <DockviewReact
                components={PANEL_COMPONENTS}
                onReady={handleReady}
                theme={theme.scheme === 'light' ? themeLight : themeDark}
            />
        </div>
    );
};
