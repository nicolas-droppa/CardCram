import { useCallback, useRef, useState } from 'react';
import { useClickOutside } from '@/hooks/useClickOutside';
import { MENUS } from '@/constants/menu';
import { PANELS } from '@/constants/workspace';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { MenuDropdown } from './MenuDropdown';
import { MenuItem } from './MenuItem';
import { ThemeMenu } from './ThemeMenu';

/**
 * View / Settings menus.
 */
export const MenuBar = () => {
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const ref = useRef<HTMLElement>(null);

    const closeMenu = useCallback(() => setOpenMenu(null), []);
    const toggleMenu = (id: string) => setOpenMenu((current) => (current === id ? null : id));
    useClickOutside(ref, closeMenu);

    const showPanel = useWorkspaceStore((s) => s.showPanel);
    const resetLayout = useWorkspaceStore((s) => s.resetLayout);

    /** Item id -> action. Items without an action are disabled. */
    const actions: Record<string, (() => void) | undefined> = {
        ...Object.fromEntries(PANELS.map((panel) => [`show:${panel.id}`, () => showPanel(panel.id)])),
        resetLayout,
    };

    return (
        <nav ref={ref} className="flex items-center gap-1">
            {MENUS.map((menu) => (
                <MenuDropdown
                    key={menu.id}
                    label={menu.label}
                    isOpen={openMenu === menu.id}
                    onToggle={() => toggleMenu(menu.id)}
                >
                    {menu.items.map((item) => (
                        <MenuItem
                            key={item.id}
                            label={item.label}
                            disabled={!actions[item.id]}
                            onClick={() => {
                                actions[item.id]?.();
                                closeMenu();
                            }}
                        />
                    ))}
                </MenuDropdown>
            ))}

            <MenuDropdown label="Settings" isOpen={openMenu === 'settings'} onToggle={() => toggleMenu('settings')}>
                <ThemeMenu onSelect={closeMenu} />
            </MenuDropdown>
        </nav>
    );
};
