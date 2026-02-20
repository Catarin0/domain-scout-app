import { create } from 'zustand';

export type AgentStatus = 'idle' | 'working' | 'cooling' | 'paused';

export interface Log {
  id: string;
  timestamp: string;
  message: string;
  category: 'system' | 'hunt' | 'outreach' | 'sale';
}

export interface Lead {
  id: string;
  domain: string;
  opportunityScore: number;
  trendCategory: string;
  estimatedValue: number;
  status: 'new' | 'analyzed' | 'purchased';
}

interface AgentStore {
  status: AgentStatus;
  timeRemaining: number; // Seconds remaining in current phase
  logs: Log[];
  leads: Lead[];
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
  huntTrends: () => Promise<void>;
}

const WORK_DURATION = 50 * 60; // 50 mins
const COOLING_DURATION = 10 * 60; // 10 mins

export const useAgentStore = create<AgentStore>((set, get) => ({
  status: 'idle',
  timeRemaining: WORK_DURATION,
  logs: [],
  leads: [],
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
      // Start hunting immediately
      get().huntTrends();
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
      
      // Every 10 seconds while working, trigger a hunt (simulated loop)
      if (status === 'working' && timeRemaining % 10 === 0) {
        get().huntTrends();
      }
    } else {
      // Switch phase
      if (status === 'working') {
        set({ status: 'cooling', timeRemaining: COOLING_DURATION });
        get().addLog('⚠️ Cooling Protocol Activated: 10m rest to avoid rate-limits.', 'system');
      } else if (status === 'cooling') {
        set({ status: 'working', timeRemaining: WORK_DURATION });
        get().addLog('Cooling complete. Resuming hunt.', 'system');
        get().huntTrends();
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

  huntTrends: async () => {
    const { status, addLog, incrementStats } = get();
    
    // Cooling Check
    if (status === 'cooling' || status === 'paused' || status === 'idle') {
      if (status === 'cooling') {
        addLog('Hunt skipped: Cooling protocol active.', 'system');
      }
      return;
    }

    addLog('Scanning for emerging tech trends via Tavily API...', 'hunt');

    try {
      const response = await fetch('/api/trend-scout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: 'high growth tech keywords 2026' })
      });

      if (!response.ok) throw new Error('API request failed');

      const data = await response.json();
      
      if (data.success) {
        // Log raw trends found
        const trends = data.data.rawTrends.join(', ');
        addLog(`Trends identified: ${trends}`, 'hunt');

        // Log domain variations
        const variations = data.data.domainVariations.slice(0, 5); // Show top 5 in log
        
        const trendCategories = ['Agentic AI', 'H2S Health', 'Bio-Composites', 'Neuro-Design', 'Quantum-Resistant'];

        // Add to leads store
        const newLeads: Lead[] = variations.map((domain: string) => ({
          id: Math.random().toString(36).substring(7),
          domain: `${domain}.com`,
          opportunityScore: Math.floor(Math.random() * 40) + 60, // Mock 60-99
          trendCategory: trendCategories[Math.floor(Math.random() * trendCategories.length)],
          estimatedValue: Math.floor(Math.random() * 5000) + 500, // Mock $500-$5500
          status: 'new'
        }));

        set((state) => ({
          leads: [...newLeads, ...state.leads].slice(0, 50) // Keep last 50
        }));

        variations.forEach((domain: string) => {
          addLog(`Domain candidate found: ${domain}.com`, 'hunt');
          incrementStats('domainsScanned');
        });

        if (variations.length > 0) {
            incrementStats('leadsFound'); 
        }

      } else {
        addLog(`Error during hunt: ${data.error}`, 'system');
      }

    } catch (error) {
      addLog('Failed to connect to Trend Scout API.', 'system');
    }
  }
}));
