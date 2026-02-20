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
import { ExternalLink, TrendingUp } from "lucide-react";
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
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm overflow-hidden shadow-sm">
      <div className="p-4 border-b border-zinc-800 flex justify-between items-center">
        <h3 className="font-semibold text-zinc-100">Top Opportunities</h3>
        <Badge variant="outline" className="text-zinc-400 border-zinc-700 bg-zinc-800/50">
          Live Feed
        </Badge>
      </div>
      <Table>
        <TableHeader className="bg-zinc-900/80">
          <TableRow className="border-zinc-800 hover:bg-zinc-900/80">
            <TableHead className="text-zinc-500 w-[200px]">Domain</TableHead>
            <TableHead className="text-zinc-500">Score</TableHead>
            <TableHead className="text-zinc-500">Trend Category</TableHead>
            <TableHead className="text-zinc-500">Est. Value</TableHead>
            <TableHead className="text-zinc-500 text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.length === 0 ? (
             <TableRow className="hover:bg-transparent">
                <TableCell colSpan={5} className="text-center py-16 text-zinc-500">
                    <div className="flex flex-col items-center gap-2">
                        <TrendingUp className="w-8 h-8 text-zinc-700 mb-2" />
                        <p>No leads found yet.</p>
                        <p className="text-xs text-zinc-600">Start the agent to hunt for trends.</p>
                    </div>
                </TableCell>
             </TableRow>
          ) : (
            leads.map((lead) => (
              <TableRow key={lead.id} className="border-zinc-800 hover:bg-zinc-800/30 transition-colors group">
                <TableCell className="font-medium text-zinc-200">
                  {lead.domain}
                </TableCell>
                <TableCell>
                  <div className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium border w-fit", getScoreColor(lead.opportunityScore))}>
                    {lead.opportunityScore}/100
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-zinc-400 text-sm">
                    <TrendingUp className="w-3.5 h-3.5 text-zinc-500" />
                    {lead.trendCategory}
                  </div>
                </TableCell>
                <TableCell className="text-zinc-300 font-mono text-sm">
                  ${lead.estimatedValue.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  <Button 
                    size="sm" 
                    variant="ghost"
                    className="h-8 text-zinc-400 hover:text-sky-400 hover:bg-sky-500/10 group-hover:opacity-100 opacity-60 transition-all cursor-pointer"
                    onClick={() => window.open(`https://www.namecheap.com/domains/registration/results/?domain=${lead.domain}`, '_blank')}
                  >
                    Buy <ExternalLink className="w-3 h-3 ml-2" />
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
