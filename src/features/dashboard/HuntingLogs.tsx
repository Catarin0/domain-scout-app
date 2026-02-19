'use client';

import React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAgentStore } from '@/store/useAgentStore';

export function HuntingLogs() {
  const { logs } = useAgentStore();
  // Auto-scroll logic could go here, but ScrollArea handles basic overflow well.

  return (
    <Card className="h-full border-t border-l-0 border-r-0 border-b-0 rounded-none bg-black text-green-400 font-mono text-xs flex flex-col">
      <CardHeader className="py-2 px-4 border-b border-white/10 flex flex-row items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
            <CardTitle className="text-sm uppercase tracking-widest text-white/70">System Logs</CardTitle>
            <span className="animate-pulse w-2 h-2 rounded-full bg-green-500"></span>
        </div>
        <Badge variant="outline" className="text-green-400 border-green-400/30 bg-green-400/10">LIVE STREAM</Badge>
      </CardHeader>
      <ScrollArea className="flex-1 w-full p-4">
        <div className="flex flex-col gap-1.5 pb-4">
          {logs.map((log) => (
            <div key={log.id} className="flex gap-3 group hover:bg-white/5 p-0.5 rounded transition-colors">
              <span className="text-white/30 shrink-0 min-w-[80px]">
                {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
              <span className={
                log.category === 'system' ? 'text-blue-400/80 font-bold w-[70px] shrink-0' :
                log.category === 'hunt' ? 'text-yellow-400/80 font-bold w-[70px] shrink-0' :
                log.category === 'outreach' ? 'text-purple-400/80 font-bold w-[70px] shrink-0' :
                'text-green-400/80 font-bold w-[70px] shrink-0'
              }>
                [{log.category.toUpperCase()}]
              </span>
              <span className="text-white/90 break-all">{log.message}</span>
            </div>
          ))}
          {logs.length === 0 && (
            <div className="text-white/30 italic px-2 py-4 text-center">
              -- System Online. Waiting for command. --
            </div>
          )}
        </div>
      </ScrollArea>
    </Card>
  );
}
