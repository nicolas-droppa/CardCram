import { Header } from '@/components/header/Header';
import { Workspace } from '@/components/workspace/Workspace';
import { useRunLoop } from '@/hooks/useRunLoop';

export default function App() {
    useRunLoop();

    return (
        <div className="flex h-dvh w-screen flex-col overflow-hidden bg-canvas">
            <Header />
            <main className="relative min-h-0 flex-1">
                <Workspace />
            </main>
        </div>
    );
}
