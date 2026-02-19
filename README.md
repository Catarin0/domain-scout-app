# Domain Scout AI: Architecture & Blueprint

**Goal**: An autonomous system that identifies, values, and manages the outreach for trending "digital real estate" (domains).

## 🎨 Frontend Stack (Clean & Modern)
- **Agent Duty Cycle**: 50 min Work / 10 min "Cooling" (Anti-Rate-Limit protocol)
- **Deployment**: Vercel (Optimized for Vercel Functions/Edge)
- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS + Shadcn/ui
- **State Management**: Zustand (Feature-based stores)
- **Icons**: Lucide-react
- **Organization**: Feature-based architecture (`src/features/`)

## 🏗️ Feature-Based Structure
- `features/dashboard`: Real-time hunting status & trend ticker.
- `features/inventory`: Table of acquired domains vs. "discovered" leads.
- `features/outreach`: AI-generated lead list & email draft management.
- `features/agents`: Live logs from the sub-agent swarms.

## 🤖 Multi-Agent Logic (The Swarm)
1. **Trend Scout**: Periodic web-search for emerging 2026 tech keywords.
2. **Domain Hunter**: Uses WHOIS/Availability APIs to check status.
3. **Valuation Analyst**: Cross-references recent sales data.
4. **Sales Ghostwriter**: Scans Crunchbase/LinkedIn for buyers and drafts outreach.

## 💾 State Schema (Zustand)
```typescript
interface AgentStore {
  status: 'idle' | 'working' | 'cooling' | 'paused';
  timeRemaining: number;
  logs: Log[];
  stats: {
    domainsScanned: number;
    leadsFound: number;
    emailsSent: number;
  };
  startAgent: () => void;
  stopAgent: () => void;
  tick: () => void;
}
```

## 📅 Roadmap (Next 24h)
- [x] Initialize Next.js + Shadcn project.
- [x] Implement Zustand `useAgentStore` with Cooling Protocol.
- [x] Build `DashboardShell` with navigation.
- [x] Create the `HuntingLogs` terminal component.
- [ ] Connect `Trend Scout` agent logic.
- [ ] Implement `Inventory` table.
