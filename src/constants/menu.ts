import { PANELS } from './workspace';

export interface MenuDefinition {
    id: string;
    label: string;
    items: { id: string; label: string }[];
}

/**
 * Menus in the header. Item ids map to actions in MenuBar.
 */
export const MENUS: MenuDefinition[] = [
    {
        id: 'view',
        label: 'View',
        items: [
            ...PANELS.map((panel) => ({ id: `show:${panel.id}`, label: panel.title })),
            { id: 'resetLayout', label: 'Reset layout' },
        ],
    },
];
