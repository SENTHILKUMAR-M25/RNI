import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StatCardData {
  id: string;
  label: string;
  value: string;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  accent?: "blue" | "green" | "orange";
}

const accentMap = {
  blue: { icon: "bg-[#1F6FEB]/10 text-[#1F6FEB]", bar: "from-[#1F6FEB]" },
  green: { icon: "bg-[#49B51D]/10 text-[#49B51D]", bar: "from-[#49B51D]" },
  orange: { icon: "bg-[#F36B21]/10 text-[#F36B21]", bar: "from-[#F36B21]" },
};

export function StatCard({ card }: { card: StatCardData }) {
  const accent = accentMap[card.accent || "blue"];
  const positive = (card.change ?? 0) >= 0;
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{card.value}</p>
        </div>
        <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110", accent.icon)}>
          <card.icon size={20} />
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2">
        {card.change !== undefined && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
              positive ? "bg-brand-soft text-[#49B51D]" : "bg-red-50 text-red-600"
            )}
          >
            {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {positive ? "+" : ""}{card.change}%
          </span>
        )}
        {card.changeLabel && <span className="text-xs text-muted-foreground">{card.changeLabel}</span>}
      </div>

      <span className={cn("absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r to-transparent opacity-60 transition-opacity group-hover:opacity-100", accent.bar)} aria-hidden="true" />
    </div>
  );
}