import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, TrendingUp, DollarSign, Globe, ArrowUpRight } from "lucide-react";
import { useAgentStore } from "@/store/useAgentStore";
import { cn } from "@/lib/utils";

export function LeadTable() {
  const leads = useAgentStore((state) => state.leads);

  const getScoreColor = (score: number) => {
    if (score >= 90) return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    if (score >= 80) return "bg-sky-500/10 text-sky-400 border-sky-500/20";
    if (score >= 60) return "bg-amber-500/10 text-amber-400 border-amber-500/20";
    return "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
  };

  return (
    <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-sm overflow-hidden shadow-sm">
      <div className="px-6 py-4 border-b border-zinc-800/60 flex justify-between items-center bg-zinc-900/20">
        <div className="flex items-center gap-2">
            <h3 className="font-medium text-zinc-100 text-sm tracking-wide">Top Opportunities</h3>
            <Badge variant="outline" className="text-[10px] text-zinc-500 border-zinc-800 h-5 px-1.5 font-mono">
                LIVE
            </Badge>
        </div>
        <div className="text-xs text-zinc-500">
            {leads.length} leads found
        </div>
      </div>
      <Table>
        <TableHeader className="bg-zinc-950/30">
          <TableRow className="border-zinc-800/60 hover:bg-transparent">
            <TableHead className="text-zinc-500 text-xs font-medium uppercase tracking-wider pl-6 w-[250px]">Domain Asset</TableHead>
            <TableHead className="text-zinc-500 text-xs font-medium uppercase tracking-wider">Score</TableHead>
            <TableHead className="text-zinc-500 text-xs font-medium uppercase tracking-wider">Trend Signal</TableHead>
            <TableHead className="text-zinc-500 text-xs font-medium uppercase tracking-wider">Est. Value</TableHead>
            <TableHead className="text-zinc-500 text-xs font-medium uppercase tracking-wider text-right pr-6">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.length === 0 ? (
             <TableRow className="hover:bg-transparent border-zinc-800/40">
                <TableCell colSpan={5} className="text-center py-24 text-zinc-500">
                    <div className="flex flex-col items-center gap-3">
                        <div className="p-4 rounded-full bg-zinc-900/50 border border-zinc-800">
                             <TrendingUp className="w-6 h-6 text-zinc-700" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-zinc-400">No leads discovered yet</p>
                            <p className="text-xs text-zinc-600">Initialize the agent to begin trend analysis</p>
                        </div>
                    </div>
                </TableCell>
             </TableRow>
          ) : (
            leads.map((lead) => (
              <TableRow key={lead.id} className="border-zinc-800/40 hover:bg-zinc-800/20 transition-colors group">
                <TableCell className="font-medium text-zinc-200 pl-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-600 group-hover:text-sky-500 group-hover:border-sky-500/30 transition-colors">
                        <Globe className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-sm tracking-tight">{lead.domain}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className={cn("px-2 py-0.5 rounded text-[10px] font-bold border w-fit font-mono", getScoreColor(lead.opportunityScore))}>
                    {lead.opportunityScore}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-zinc-400 text-xs">
                    <Badge variant="secondary" className="bg-zinc-800/50 hover:bg-zinc-800 border-zinc-700 text-zinc-400 font-normal">
                        {lead.trendCategory}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="text-zinc-300 font-mono text-xs">
                  <span className="text-zinc-500 mr-1">$</span>
                  {lead.estimatedValue.toLocaleString()}
                </TableCell>
                <TableCell className="text-right pr-6">
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="h-7 text-xs border-zinc-700 bg-transparent text-zinc-400 hover:text-sky-400 hover:border-sky-500/50 hover:bg-sky-500/5 transition-all w-24"
                    onClick={() => window.open(`https://www.namecheap.com/domains/registration/results/?domain=${lead.domain}`, '_blank')}
                  >
                    Buy Now <ArrowUpRight className="w-3 h-3 ml-1 opacity-50" />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
