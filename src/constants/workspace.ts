/**
 * Workspace (dockview) configuration.
 */

export const PANELS = [
    { id: 'quiz', title: 'Quiz' },
    { id: 'setup', title: 'Setup' },
    { id: 'history', title: 'History' },
] as const;

export type PanelId = (typeof PANELS)[number]['id'];

type Direction = 'left' | 'right' | 'above' | 'below' | 'within';

export interface LayoutEntry {
    id: PanelId;
    /** Without referencePanel the direction is relative to the whole workspace. */
    position?: { referencePanel?: PanelId; direction: Direction };
    initialWidth?: number;
    initialHeight?: number;
}

/** Quiz in the middle, setup and history as tabs on the right. */
export const DEFAULT_LAYOUT: LayoutEntry[] = [
    { id: 'quiz' },
    { id: 'setup', position: { referencePanel: 'quiz', direction: 'right' }, initialWidth: 340 },
    { id: 'history', position: { referencePanel: 'setup', direction: 'within' } },
];

/** Bump when DEFAULT_LAYOUT or panel ids change, so old saved layouts are dropped. */
export const LAYOUT_VERSION = 2;

export const MOBILE_MEDIA_QUERY = '(max-width: 767px)';
