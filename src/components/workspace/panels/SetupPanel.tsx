import { QuestionsView } from '@/components/questions/QuestionsView';

// Statuses and the exam lock come from the quiz store (next step)
const NO_STATUSES = {};

export const SetupPanel = () => <QuestionsView statuses={NO_STATUSES} answersLocked={false} />;
