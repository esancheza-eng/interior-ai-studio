'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Users, FolderOpen, Sparkles, FileText, 
  Calendar, Image, BarChart3, Settings 
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/clients', label: 'Clientes', icon: Users },
  { href: '/projects', label: 'Proyectos', icon: FolderOpen },
  { href: '/ai-studio', label: 'Interior AI', icon: Sparkles },
  { href: '/quotes', label: 'Cotizaciones', icon: FileText },
  { href: '/agenda', label: 'Agenda', icon: Calendar },
  { href: '/gallery', label: 'Galería', icon: Image },
  { href: '/reports', label: 'Reportes', icon: BarChart3 },
  { href: '/settings', label: 'Configuración', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-72 border-r border-white/10 bg-zinc-950 flex flex-col">
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center">
            <span className="text-black font-bold text-xl">IA</span>
          </div>
          <div>
            <div className="font-semibold text-xl tracking-tight">Interior AI</div>
            <div className="text-[10px] text-zinc-500 -mt-1">STUDIO</div>
          </div>
        </div>
      </div>

      <div className="px-4 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-2xl mb-1 text-sm transition-all",
                isActive 
                  ? "bg-white text-black font-medium" 
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="p-6 border-t border-white/10 mt-auto">
        <div className="flex items-center gap-3 px-3">
          <div className="w-8 h-8 rounded-full bg-zinc-700" />
          <div className="text-sm">
            <div className="font-medium">Elhy Christian</div>
            <div className="text-xs text-zinc-500">Plan Pro</div>
          </div>
        </div>
      </div>
    </div>
  );
}
