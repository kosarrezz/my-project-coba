import { Outlet } from 'react-router-dom';
import PanelSidebar from './PanelSidebar';
import PanelHeader from './PanelHeader';

export default function PanelLayout() {
  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950 overflow-hidden font-sans" dir="rtl">
      <PanelSidebar />

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <PanelHeader />
        
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
