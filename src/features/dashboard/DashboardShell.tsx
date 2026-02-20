'use client';

import React, { useEffect, useState } from 'react';
import { useAgentStore } from '@/store/useAgentStore';
import { BottomLogDrawer } from './BottomLogDrawer';
import { Sidebar } from './Sidebar';
import { TrendCard } from './TrendCard';
import { LeadTable } from './LeadTable';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Globe, Target, Mail, Activity, Play, Square, Pause } from 'lucide-react';
import { cn } from '@/lib/utils';

export function DashboardShell() {
  const { status, timeRemaining, startAgent, stopAgent, tick, stats } = useAgentStore();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Tick effect
  useEffect(() => {
    const interval = setInterval(() => {
      tick();
    }, 1000);
    return () => clearInterval(interval);
  }, [tick]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const statusVariant = {
    idle: 'secondary',
    working: 'default', // Sky blue
    cooling: 'outline',
    paused: 'secondary'
  } as const;

  const statusLabel = {
    idle: 'System Idle',
    working: 'Hunting Active',
    cooling: 'Cooling Down',
    paused: 'System Paused'
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-50 overflow-hidden font-sans selection:bg-sky-500/30">
      
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-grid-zinc-900/[0.04]">
        
        {/* Header */}
        <header className="flex items-center justify-between px-8 py-5 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold tracking-tight text-white capitalize">
                {activeTab === 'dashboard' ? 'Overview' : activeTab}
            </h1>
            
            <div className="h-6 w-px bg-zinc-800 hidden md:block"></div>
            
            <div className="hidden md:flex items-center gap-4">
                <Badge variant={statusVariant[status]} className={cn(
                    "px-2.5 py-0.5 transition-all duration-300 font-mono uppercase tracking-wider text-[10px]",
                    status === 'working' ? "bg-sky-500/10 text-sky-400 border-sky-500/20 hover:bg-sky-500/20" : "bg-zinc-800 text-zinc-400 border-zinc-700"
                )}>
                  {statusLabel[status]}
                </Badge>
                
                <div className="flex items-center gap-2 text-zinc-500">
                  <span className="text-[10px] uppercase tracking-widest font-semibold">Remaining:</span>
                  <span className="font-mono text-sm font-bold tabular-nums text-zinc-300">
                      {formatTime(timeRemaining)}
                  </span>
                </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            {status === 'idle' || status === 'paused' ? (
              <Button 
                onClick={startAgent} 
                size="sm"
                className="bg-sky-600 hover:bg-sky-500 text-white font-medium shadow-lg shadow-sky-500/20 transition-all active:scale-95 text-xs h-8 px-4"
              >
                <Play className="w-3 h-3 mr-2 fill-current" />
                Start Operation
              </Button>
            ) : (
              <Button 
                onClick={stopAgent} 
                size="sm"
                variant="destructive" 
                className="transition-all active:scale-95 shadow-lg shadow-rose-500/20 text-xs h-8 px-4 bg-rose-900/50 hover:bg-rose-900 text-rose-200 border border-rose-800"
              >
                <Square className="w-3 h-3 mr-2 fill-current" />
                Stop Operation
              </Button>
            )}
          </div>
        </header>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-8 pb-24 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
            {activeTab === 'dashboard' && (
                <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Stats Row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <TrendCard 
                            title="Domains Scanned" 
                            value={stats.domainsScanned} 
                            icon={Globe}
                            trend="up"
                            trendValue="+12%"
                            description="vs. last session"
                            className="bg-zinc-900/40 backdrop-blur-sm border-zinc-800/60"
                        />
                        <TrendCard 
                            title="High-Value Leads" 
                            value={stats.leadsFound} 
                            icon={Target}
                            trend="neutral"
                            trendValue="0%"
                            description="Waiting for analysis"
                            className="bg-zinc-900/40 backdrop-blur-sm border-zinc-800/60"
                        />
                        <TrendCard 
                            title="Outreach Sent" 
                            value={stats.emailsSent} 
                            icon={Mail}
                            description="Campaign paused"
                            className="bg-zinc-900/40 backdrop-blur-sm border-zinc-800/60"
                        />
                    </div>
                    
                    {/* Ranking Table */}
                    <div className="w-full">
                        <LeadTable />
                    </div>
                </div>
            )}

            {activeTab === 'inventory' && (
                <div className="flex h-full items-center justify-center p-20 border border-dashed border-zinc-800 rounded-xl bg-zinc-900/20 max-w-7xl mx-auto">
                   <div className="text-center space-y-2">
                        <div className="bg-zinc-800/50 p-4 rounded-full w-fit mx-auto mb-4">
                            <Target className="w-8 h-8 text-zinc-500" />
                        </div>
                        <h3 className="text-lg font-medium text-zinc-300">Inventory Module</h3>
                        <p className="text-sm text-zinc-500">Manage your acquired domains and assets here.</p>
                   </div>
                </div>
            )}
            
            {activeTab === 'outreach' && (
                <div className="flex h-full items-center justify-center p-20 border border-dashed border-zinc-800 rounded-xl bg-zinc-900/20 max-w-7xl mx-auto">
                    <div className="text-center space-y-2">
                        <div className="bg-zinc-800/50 p-4 rounded-full w-fit mx-auto mb-4">
                            <Mail className="w-8 h-8 text-zinc-500" />
                        </div>
                        <h3 className="text-lg font-medium text-zinc-300">Outreach Module</h3>
                        <p className="text-sm text-zinc-500">Configure email templates and campaign settings.</p>
                   </div>
                </div>
            )}

            {activeTab === 'config' && (
                <div className="flex h-full items-center justify-center p-20 border border-dashed border-zinc-800 rounded-xl bg-zinc-900/20 max-w-7xl mx-auto">
                    <div className="text-center space-y-2">
                        <div className="bg-zinc-800/50 p-4 rounded-full w-fit mx-auto mb-4">
                            <Activity className="w-8 h-8 text-zinc-500" />
                        </div>
                        <h3 className="text-lg font-medium text-zinc-300">System Configuration</h3>
                        <p className="text-sm text-zinc-500">Adjust scan parameters and agent behavior.</p>
                   </div>
                </div>
            )}
        </div>

        {/* Floating Bottom Drawer for Logs */}
        <BottomLogDrawer />

      </main>
    </div>
  );
}
