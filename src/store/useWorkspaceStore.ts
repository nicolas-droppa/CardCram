import { create } from 'zustand';
import type { DockviewApi } from 'dockview-react';
import { PANELS, type PanelId } from '@/constants/workspace';
import { applyDefaultLayout, revealPanel } from '@/utils/dockLayout';

interface WorkspaceState {
    /** Set while the desktop (dockview) workspace is mounted. */
    dockApi: DockviewApi | null;
    /** Panel shown on phones. */
    mobilePanel: PanelId;
    /** Exam result to open in the History panel. */
    historyFocusId: string | null;
    setDockApi: (dockApi: DockviewApi | null) => void;
    showPanel: (id: PanelId) => void;
    /** Shows the History panel with the given result opened. */
    focusHistory: (resultId: string) => void;
    resetLayout: () => void;
}

export const useWorkspaceStore = create<WorkspaceState>()((set, get) => ({
    dockApi: null,
    mobilePanel: PANELS[0].id,
    historyFocusId: null,

    setDockApi: (dockApi) => set({ dockApi }),

    /**
     * Shows a panel - focuses or reopens it on desktop, switches to it on mobile.
     */
    showPanel: (id) => {
        const { dockApi } = get();
        if (dockApi) revealPanel(dockApi, id);
        else set({ mobilePanel: id });
    },

    focusHistory: (resultId) => {
        set({ historyFocusId: resultId });
        get().showPanel('history');
    },

    /**
     * Restores the default layout.
     */
    resetLayout: () => {
        const { dockApi } = get();
        if (dockApi) applyDefaultLayout(dockApi);
        else set({ mobilePanel: PANELS[0].id });
    },
}));
