import { cn } from '@/lib/utils';
import { Lucide } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-zinc-900 text-zinc-100 py-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">RetainerFlow Pro</h1>
        <button
          type="button"
          className={cn('bg-zinc-900', 'text-white', 'hover:bg-zinc-700', 'rounded-lg', 'py-2', 'px-4')}
        >
          <Lucide icon="Settings" size={20} />
        </button>
      </div>
    </header>
  );
}