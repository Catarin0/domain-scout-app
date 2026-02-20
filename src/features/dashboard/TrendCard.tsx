import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LucideIcon, ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrendCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  className?: string;
}

export function TrendCard({ 
  title, 
  value, 
  icon: Icon, 
  description, 
  trend,
  trendValue,
  className 
}: TrendCardProps) {
  return (
    <Card className={cn("bg-zinc-900/50 backdrop-blur-sm border-zinc-800/60 shadow-lg shadow-black/20", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-zinc-400 font-mono tracking-tight uppercase">{title}</CardTitle>
        <div className="p-2 bg-zinc-800/40 rounded-lg border border-zinc-700/50">
          <Icon className="h-4 w-4 text-sky-500" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-zinc-100 tracking-tight">{value}</div>
        {(description || trend) && (
          <div className="flex items-center mt-2 space-x-2">
            {trend && (
              <div className={cn(
                "flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider",
                trend === "up" && "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
                trend === "down" && "text-rose-400 bg-rose-500/10 border-rose-500/20",
                trend === "neutral" && "text-zinc-400 bg-zinc-500/10 border-zinc-500/20",
              )}>
                {trend === "up" && <ArrowUpRight className="w-3 h-3 mr-1" />}
                {trend === "down" && <ArrowDownRight className="w-3 h-3 mr-1" />}
                {trend === "neutral" && <Minus className="w-3 h-3 mr-1" />}
                {trendValue}
              </div>
            )}
            {description && (
              <p className="text-xs text-zinc-500 font-medium">
                {description}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
