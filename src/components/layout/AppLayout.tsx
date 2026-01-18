import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { cn } from '@/lib/utils';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className={cn(
        'transition-all duration-300 ml-64 min-h-screen',
        'max-lg:ml-20'
      )}>
        <div className="container max-w-7xl px-6 py-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
