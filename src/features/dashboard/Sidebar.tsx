'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Package, Mail, Settings, Globe, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'outreach', label: 'Outreach', icon: Mail },
    { id: 'config', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 border-r border-zinc-800 bg-zinc-950/50 backdrop-blur-xl flex flex-col h-full shrink-0">
      {/* Brand */}
      <div className="h-16 flex items-center px-6 border-b border-zinc-800/50">
        <div className="flex items-center gap-2 font-bold text-zinc-100 tracking-tight">
          <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center border border-sky-500/20 shadow-[0_0_15px_-3px_rgba(14,165,233,0.3)]">
            <Globe className="w-4 h-4 text-sky-400" />
          </div>
          <span>Domain<span className="text-sky-400">Scout</span></span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-6 px-3 space-y-1">
        <div className="px-3 mb-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
            Main Menu
        </div>
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full justify-start gap-3 h-10 px-3 font-medium transition-all duration-200",
              activeTab === item.id 
                ? "bg-zinc-800/50 text-zinc-100 shadow-sm border border-zinc-800/50" 
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50"
            )}
          >
            <item.icon className={cn("w-4 h-4", activeTab === item.id ? "text-sky-400" : "text-zinc-500")} />
            {item.label}
          </Button>
        ))}
      </div>

      {/* Footer / User */}
      <div className="p-4 border-t border-zinc-800/50">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-zinc-900/30 border border-zinc-800/50">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-500 to-purple-500 flex items-center justify-center text-[10px] font-bold text-white shadow-lg">
                DS
            </div>
            <div className="flex flex-col">
                <span className="text-xs font-medium text-zinc-200">Admin User</span>
                <span className="text-[10px] text-zinc-500">Pro Plan</span>
            </div>
        </div>
      </div>
    </aside>
  );
}
