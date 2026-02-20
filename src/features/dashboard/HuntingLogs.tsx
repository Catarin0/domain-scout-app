'use client';

import React, { useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { useAgentStore } from '@/store/useAgentStore';
import { Terminal, Cpu } from 'lucide-react';
import { cn } from '@/lib/utils';

export function HuntingLogs() {
  const { logs } = useAgentStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new logs
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  return (
    <div className="h-full flex flex-col bg-zinc-950 font-mono text-xs border-t border-zinc-800">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur shrink-0">
        <div className="flex items-center gap-2 text-zinc-400">
            <Terminal className="w-3.5 h-3.5" />
            <span className="text-xs font-semibold uppercase tracking-wider">System Terminal</span>
        </div>
        <div className="flex items-center gap-3">
             <div className="flex items-center gap-1.5">
                <Cpu className="w-3 h-3 text-emerald-500" />
                <span className="text-zinc-500 text-[10px]">CPU: NORMAL</span>
             </div>
             <Badge variant="outline" className="text-emerald-400 border-emerald-500/20 bg-emerald-500/5 h-5 px-2 text-[10px] gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                LIVE
             </Badge>
        </div>
      </div>

      {/* Logs Area */}
      <ScrollArea className="flex-1 w-full bg-black/40">
        <div className="flex flex-col p-4 space-y-1">
          {logs.length === 0 && (
            <div className="text-zinc-600 italic px-2 py-4 text-center">
              -- System Online. Waiting for command. --
            </div>
          )}
          {logs.map((log) => (
            <div key={log.id} className="flex gap-3 group hover:bg-white/5 px-2 py-0.5 rounded-sm transition-colors items-start">
              <span className="text-zinc-600 shrink-0 min-w-[65px] select-none">
                {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
              
              <div className="flex items-center gap-2 shrink-0 w-[80px]">
                  <span className={cn(
                    "text-[10px] font-bold px-1 rounded uppercase w-fit",
                    log.category === 'system' && "bg-zinc-800 text-zinc-300",
                    log.category === 'hunt' && "bg-sky-500/10 text-sky-400",
                    log.category === 'outreach' && "bg-purple-500/10 text-purple-400",
                    log.category === 'sale' && "bg-emerald-500/10 text-emerald-400",
                  )}>
                    {log.category}
                  </span>
              </div>

              <span className={cn(
                  "break-all",
                  log.category === 'system' && "text-zinc-400",
                  log.category === 'hunt' && "text-zinc-300",
                  log.category === 'outreach' && "text-zinc-300",
                  "text-zinc-300"
              )}>
                {log.message}
              </span>
            </div>
          ))}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>
    </div>
  );
}
