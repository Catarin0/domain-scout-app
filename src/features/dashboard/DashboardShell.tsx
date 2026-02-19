'use client';

import React, { useEffect } from 'react';
import { useAgentStore } from '@/store/useAgentStore';
import { HuntingLogs } from './HuntingLogs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

  const statusColor = {
    idle: 'bg-neutral-600',
    working: 'bg-green-600 animate-pulse',
    cooling: 'bg-blue-500 animate-pulse',
    paused: 'bg-yellow-500'
  };

  return (
    <div className="flex flex-col h-screen bg-neutral-950 text-neutral-100 overflow-hidden font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-white/10 bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]"></div>
            <h1 className="text-lg font-bold tracking-tight text-white uppercase">Domain Scout <span className="text-green-500 text-xs align-top font-mono">v1.0</span></h1>
          </div>
          
          <div className="h-6 w-px bg-white/10 mx-2"></div>
          
          <Badge variant="outline" className={`${statusColor[status]} text-white border-none transition-all duration-500 uppercase tracking-wider text-xs px-3 py-1`}>
            {status}
          </Badge>
          
          <span className="font-mono text-xl font-bold ml-2 tabular-nums tracking-widest text-white/90">
            {formatTime(timeRemaining)}
          </span>
        </div>
        
        <div className="flex gap-3">
          {status === 'idle' || status === 'paused' ? (
            <Button onClick={startAgent} className="bg-green-600 hover:bg-green-700 text-white font-semibold transition-transform active:scale-95">
              Start Hunting
            </Button>
          ) : (
            <Button onClick={stopAgent} variant="destructive" className="transition-transform active:scale-95">
              Stop Agent
            </Button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden flex flex-col relative">
        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          <Tabs defaultValue="dashboard" className="w-full max-w-7xl mx-auto">
            <TabsList className="bg-black/20 border border-white/10 p-1 mb-8">
              <TabsTrigger value="dashboard" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/50">Dashboard</TabsTrigger>
              <TabsTrigger value="inventory" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/50">Inventory</TabsTrigger>
              <TabsTrigger value="outreach" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/50">Outreach</TabsTrigger>
              <TabsTrigger value="agents" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/50">Agents</TabsTrigger>
            </TabsList>
            
            <TabsContent value="dashboard" className="space-y-6 animate-in fade-in-50 slide-in-from-bottom-2 duration-500">
              {/* Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-black/20 border-white/10 hover:bg-white/5 transition-colors">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-medium uppercase tracking-wider text-white/40">Domains Scanned</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-white tabular-nums">{stats.domainsScanned}</div>
                    <p className="text-xs text-neutral-500 mt-1">Total accumulated</p>
                  </CardContent>
                </Card>
                <Card className="bg-black/20 border-white/10 hover:bg-white/5 transition-colors">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-medium uppercase tracking-wider text-white/40">Leads Found</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-400 tabular-nums">{stats.leadsFound}</div>
                    <p className="text-xs text-neutral-500 mt-1">Ready for outreach</p>
                  </CardContent>
                </Card>
                <Card className="bg-black/20 border-white/10 hover:bg-white/5 transition-colors">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-medium uppercase tracking-wider text-white/40">Emails Sent</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-blue-400 tabular-nums">{stats.emailsSent}</div>
                    <p className="text-xs text-neutral-500 mt-1">Campaign activity</p>
                  </CardContent>
                </Card>
              </div>
              
              {/* Main Visualization Area */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
                 <Card className="col-span-2 bg-black/20 border-white/10 flex flex-col items-center justify-center text-white/20 hover:border-white/20 transition-colors">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-current mb-4 animate-spin-slow"></div>
                    <p>Live Map Visualization (Coming Soon)</p>
                 </Card>
                 <Card className="bg-black/20 border-white/10 flex flex-col items-center justify-center text-white/20 hover:border-white/20 transition-colors">
                    <p>Recent Activity Feed</p>
                 </Card>
              </div>
            </TabsContent>

            <TabsContent value="inventory" className="text-white/50 p-10 text-center border border-dashed border-white/10 rounded-lg">
              Inventory Module Not Loaded
            </TabsContent>
            
            <TabsContent value="outreach" className="text-white/50 p-10 text-center border border-dashed border-white/10 rounded-lg">
              Outreach Module Not Loaded
            </TabsContent>

            <TabsContent value="agents" className="text-white/50 p-10 text-center border border-dashed border-white/10 rounded-lg">
              Agents Module Not Loaded
            </TabsContent>
          </Tabs>
        </div>

        {/* Logs Panel - Fixed Bottom */}
        <div className="h-[250px] shrink-0 border-t border-white/10 shadow-2xl z-40">
          <HuntingLogs />
        </div>
      </main>
    </div>
  );
}
