import { cn } from '@/lib/utils';
import { Lucide } from 'lucide-react';
import { NavLink } from 'next/navigation';

export function Sidebar() {
  const navItems = [
    { href: '/dashboard/overview', label: 'Dashboard' },
    { href: '/dashboard/client-management', label: 'Clients' },
    { href: '/dashboard/retainer-tracking', label: 'Retainers' },
    { href: '/dashboard/deliverable-tracking', label: 'Deliverables' },
    { href: '/dashboard/settings', label: 'Settings' },
  ];

  return (
    <aside className="bg-zinc-900 text-zinc-100 p-4 w-64">
      <nav>
        {navItems.map((navItem) => (
          <NavLink
            key={navItem.href}
            href={navItem.href}
            className={({ isActive }) =>
              cn(
                'block',
                'py-2',
                'px-4',
                'text-zinc-100',
                'rounded-lg',
                isActive ? 'bg-zinc-700' : ''
              )
            }
          >
            {navItem.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}