import { create } from 'zustand';

export type AgentStatus = 'idle' | 'working' | 'cooling' | 'paused';

export interface Log {
  id: string;
  timestamp: string;
  message: string;
  category: 'system' | 'hunt' | 'outreach' | 'sale';
}

interface AgentStore {
  status: AgentStatus;
  timeRemaining: number; // Seconds remaining in current phase
  logs: Log[];
  stats: {
    domainsScanned: number;
    leadsFound: number;
    emailsSent: number;
  };

  // Actions
  startAgent: () => void;
  stopAgent: () => void;
  tick: () => void; // Call every second
  addLog: (message: string, category?: Log['category']) => void;
  incrementStats: (key: keyof AgentStore['stats']) => void;
}

const WORK_DURATION = 50 * 60; // 50 mins
const COOLING_DURATION = 10 * 60; // 10 mins

export const useAgentStore = create<AgentStore>((set, get) => ({
  status: 'idle',
  timeRemaining: WORK_DURATION,
  logs: [],
  stats: {
    domainsScanned: 0,
    leadsFound: 0,
    emailsSent: 0,
  },

  startAgent: () => {
    const { status } = get();
    if (status === 'idle' || status === 'paused') {
      set({ status: 'working', timeRemaining: WORK_DURATION });
      get().addLog('Agent started. Initialization complete.', 'system');
    }
  },

  stopAgent: () => {
    set({ status: 'idle', timeRemaining: WORK_DURATION });
    get().addLog('Agent stopped by user.', 'system');
  },

  tick: () => {
    const { status, timeRemaining } = get();
    if (status === 'idle' || status === 'paused') return;

    if (timeRemaining > 0) {
      set({ timeRemaining: timeRemaining - 1 });
    } else {
      // Switch phase
      if (status === 'working') {
        set({ status: 'cooling', timeRemaining: COOLING_DURATION });
        get().addLog('⚠️ Cooling Protocol Activated: 10m rest to avoid rate-limits.', 'system');
      } else if (status === 'cooling') {
        set({ status: 'working', timeRemaining: WORK_DURATION });
        get().addLog('Cooling complete. Resuming hunt.', 'system');
      }
    }
  },

  addLog: (message, category = 'system') => set((state) => ({
    logs: [
      { 
        id: Math.random().toString(36).substring(7), 
        timestamp: new Date().toISOString(), 
        message, 
        category 
      },
      ...state.logs
    ].slice(0, 100)
  })),

  incrementStats: (key) => set((state) => ({
    stats: {
      ...state.stats,
      [key]: state.stats[key] + 1
    }
  })),
}));
