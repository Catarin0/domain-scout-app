'use client';

import React, { useEffect } from 'react';
import { useAgentStore } from '@/store/useAgentStore';
import { HuntingLogs } from './HuntingLogs';
import { TrendCard } from './TrendCard';
import { LeadTable } from './LeadTable';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Globe, Target, Mail, Activity, Play, Square, Pause } from 'lucide-react';

export function DashboardShell() {
  const { status, timeRemaining, startAgent, stopAgent, tick, stats } = useAgentStore();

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
    <div className="flex flex-col h-screen bg-background text-foreground overflow-hidden font-sans selection:bg-sky-500/30">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center border border-sky-500/20">
               <Activity className="w-5 h-5 text-sky-500" />
            </div>
            <div>
                <h1 className="text-lg font-bold tracking-tight text-foreground">DOMAIN SCOUT</h1>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Auto-Hunter v1.0</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>
            </div>
          </div>
          
          <div className="h-8 w-px bg-border mx-2 hidden md:block"></div>
          
          <div className="hidden md:flex items-center gap-4">
              <Badge variant={statusVariant[status]} className="px-3 py-1 transition-all duration-300">
                {statusLabel[status]}
              </Badge>
              
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Time Remaining</span>
                <span className="font-mono text-lg font-bold tabular-nums leading-none">
                    {formatTime(timeRemaining)}
                </span>
              </div>
          </div>
        </div>
        
        <div className="flex gap-3">
          {status === 'idle' || status === 'paused' ? (
            <Button onClick={startAgent} className="bg-sky-500 hover:bg-sky-600 text-white font-semibold shadow-lg shadow-sky-500/20 transition-all active:scale-95">
              <Play className="w-4 h-4 mr-2 fill-current" />
              Start Operation
            </Button>
          ) : (
            <Button onClick={stopAgent} variant="destructive" className="transition-all active:scale-95 shadow-lg shadow-rose-500/20">
              <Square className="w-4 h-4 mr-2 fill-current" />
              Stop Operation
            </Button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden flex flex-col relative bg-zinc-950/50">
        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
          <Tabs defaultValue="dashboard" className="w-full max-w-7xl mx-auto space-y-8">
            <TabsList className="bg-zinc-900/80 border border-zinc-800 p-1">
              <TabsTrigger value="dashboard" className="data-[state=active]:bg-sky-500 data-[state=active]:text-white text-zinc-400">Dashboard</TabsTrigger>
              <TabsTrigger value="inventory" className="data-[state=active]:bg-sky-500 data-[state=active]:text-white text-zinc-400">Inventory</TabsTrigger>
              <TabsTrigger value="outreach" className="data-[state=active]:bg-sky-500 data-[state=active]:text-white text-zinc-400">Outreach</TabsTrigger>
              <TabsTrigger value="config" className="data-[state=active]:bg-sky-500 data-[state=active]:text-white text-zinc-400">Configuration</TabsTrigger>
            </TabsList>
            
            <TabsContent value="dashboard" className="space-y-6 animate-in fade-in-50 slide-in-from-bottom-2 duration-500 outline-none">
              {/* Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <TrendCard 
                    title="Domains Scanned" 
                    value={stats.domainsScanned} 
                    icon={Globe}
                    trend="up"
                    trendValue="+12%"
                    description="vs. last session"
                />
                <TrendCard 
                    title="High-Value Leads" 
                    value={stats.leadsFound} 
                    icon={Target}
                    trend="neutral"
                    trendValue="0%"
                    description="Waiting for analysis"
                />
                <TrendCard 
                    title="Outreach Sent" 
                    value={stats.emailsSent} 
                    icon={Mail}
                    description="Campaign paused"
                />
              </div>
              
              {/* Ranking Table */}
              <div className="w-full">
                 <LeadTable />
              </div>
            </TabsContent>

            <TabsContent value="inventory" className="text-zinc-500 p-20 text-center border border-dashed border-zinc-800 rounded-xl bg-zinc-900/20">
              Inventory Module Not Loaded
            </TabsContent>
            
            <TabsContent value="outreach" className="text-zinc-500 p-20 text-center border border-dashed border-zinc-800 rounded-xl bg-zinc-900/20">
              Outreach Module Not Loaded
            </TabsContent>

            <TabsContent value="config" className="text-zinc-500 p-20 text-center border border-dashed border-zinc-800 rounded-xl bg-zinc-900/20">
              Configuration Module Not Loaded
            </TabsContent>
          </Tabs>
        </div>

        {/* Logs Panel - Fixed Bottom */}
        <div className="h-[200px] shrink-0 border-t border-zinc-800 bg-zinc-900 z-40 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)]">
          <HuntingLogs />
        </div>
      </main>
    </div>
  );
}
