import type { FunctionComponent } from 'react';
import type { PanelId } from '@/constants/workspace';
import { QuizPanel } from './panels/QuizPanel';
import { SetupPanel } from './panels/SetupPanel';
import { HistoryPanel } from './panels/HistoryPanel';

/**
 * Panel id -> component. Used by dockview (desktop) and the tab view (mobile).
 */
export const PANEL_COMPONENTS: Record<PanelId, FunctionComponent> = {
    quiz: QuizPanel,
    setup: SetupPanel,
    history: HistoryPanel,
};
