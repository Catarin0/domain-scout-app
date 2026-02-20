'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAgentStore } from '@/store/useAgentStore';
import { Terminal, Cpu, ChevronUp, ChevronDown, Maximize2, Minimize2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BottomLogDrawer() {
  const { logs, status } = useAgentStore();
  const [isOpen, setIsOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new logs
  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isOpen]);

  return (
    <div 
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 flex flex-col bg-zinc-950/90 backdrop-blur-xl border-t border-zinc-800 transition-all duration-300 ease-in-out shadow-2xl",
        isOpen ? "h-[350px]" : "h-10"
      )}
    >
      {/* Header / Toggle Bar */}
      <div 
        className="flex items-center justify-between px-4 h-10 cursor-pointer hover:bg-zinc-900/50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-zinc-400">
                <Terminal className="w-4 h-4" />
                <span className="text-xs font-mono font-medium uppercase tracking-wider">System Terminal</span>
            </div>
            
            <div className="h-4 w-px bg-zinc-800 hidden sm:block"></div>
            
            <div className="hidden sm:flex items-center gap-2">
                 <span className="text-[10px] text-zinc-500 font-mono">STATUS:</span>
                 <span className={cn(
                    "text-[10px] font-mono uppercase", 
                    status === 'working' ? "text-emerald-400" : "text-zinc-400"
                 )}>
                    {status}
                 </span>
            </div>
        </div>

        <div className="flex items-center gap-3">
             <div className="flex items-center gap-1.5 hidden sm:flex">
                <Cpu className="w-3 h-3 text-zinc-600" />
                <span className="text-zinc-600 text-[10px] font-mono">CPU: 12%</span>
             </div>
             
             <Button variant="ghost" size="icon" className="h-6 w-6 text-zinc-500 hover:text-zinc-300">
                {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
             </Button>
        </div>
      </div>

      {/* Logs Area */}
      <div className={cn("flex-1 overflow-hidden relative", !isOpen && "hidden")}>
         <ScrollArea className="h-full w-full bg-black/40">
            <div className="flex flex-col p-4 space-y-1 font-mono text-xs">
            {logs.length === 0 && (
                <div className="text-zinc-600 italic px-2 py-4 text-center">
                -- System Online. Waiting for command. --
                </div>
            )}
            {logs.map((log, i) => (
                <div key={i} className="flex gap-3 group hover:bg-white/5 px-2 py-0.5 rounded-sm transition-colors items-start">
                    <span className="text-zinc-600 shrink-0 min-w-[65px] select-none">
                        {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                
                    <div className="flex items-center gap-2 shrink-0 w-[80px]">
                        <span className={cn(
                            "text-[10px] font-bold px-1 rounded uppercase w-fit",
                            log.category === 'system' && "text-zinc-500",
                            log.category === 'hunt' && "text-sky-400",
                            log.category === 'outreach' && "text-purple-400",
                            log.category === 'sale' && "text-emerald-400",
                        )}>
                            {log.category}
                        </span>
                    </div>

                    <span className={cn(
                        "break-all",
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
    </div>
  );
}
