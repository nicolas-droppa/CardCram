import type { AddPanelPositionOptions, DockviewApi } from 'dockview-react';
import { DEFAULT_LAYOUT, PANELS, type LayoutEntry, type PanelId } from '@/constants/workspace';

const titleOf = (id: PanelId): string => PANELS.find((panel) => panel.id === id)?.title ?? id;

/** Position from DEFAULT_LAYOUT, or undefined when the reference panel is not open. */
const resolvePosition = (api: DockviewApi, entry: LayoutEntry): AddPanelPositionOptions | undefined => {
    const { position } = entry;
    if (!position) return undefined;
    if (!position.referencePanel) return { direction: position.direction };
    return api.getPanel(position.referencePanel)
        ? { referencePanel: position.referencePanel, direction: position.direction }
        : undefined;
};

/**
 * Adds a panel where DEFAULT_LAYOUT says.
 * @param api - Dockview api.
 * @param id - Panel id from PANELS.
 */
const addPanel = (api: DockviewApi, id: PanelId) => {
    const entry = DEFAULT_LAYOUT.find((item) => item.id === id);
    const position = entry && resolvePosition(api, entry);

    return api.addPanel({
        id,
        component: id,
        title: titleOf(id),
        renderer: 'always', // keep the DOM when the tab is hidden (card flip state, scroll)
        ...(position && { position }),
        ...(entry?.initialWidth && { initialWidth: entry.initialWidth }),
        ...(entry?.initialHeight && { initialHeight: entry.initialHeight }),
    });
};

/**
 * Clears the workspace and opens panels from DEFAULT_LAYOUT.
 * @param api - Dockview api.
 */
export const applyDefaultLayout = (api: DockviewApi): void => {
    api.clear();
    DEFAULT_LAYOUT.forEach(({ id }) => addPanel(api, id));

    // "within" makes the last tab active -> show the first tab of each group, focus the quiz
    api.getPanel('setup')?.api.setActive();
    api.getPanel(DEFAULT_LAYOUT[0].id)?.api.setActive();
};

/**
 * Focuses a panel or reopens it if it was closed.
 * @param api - Dockview api.
 * @param id - Panel id from PANELS.
 */
export const revealPanel = (api: DockviewApi, id: PanelId): void => {
    const panel = api.getPanel(id);
    if (panel) panel.api.setActive();
    else addPanel(api, id);
};
