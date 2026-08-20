import { Link } from "react-router-dom";
import { MapPin, Star, Clock, BadgeCheck, ArrowUpRight, Building2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface DirectoryEntry {
  name: string;
  city: string;
  rating: number;
  count: number;
  countLabel: string;
  experience: string;
  verified: boolean;
}

export function DirectoryCard({
  entry,
  icon: Icon,
  href,
}: {
  entry: DirectoryEntry;
  icon: LucideIcon;
  href: string;
}) {
  return (
    <article className="group card-hover flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1F6FEB] to-[#49B51D] text-white transition-transform duration-300 group-hover:scale-105">
              <Icon size={26} />
            </span>
            {entry.verified && (
              <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-white">
                <BadgeCheck size={12} />
              </span>
            )}
          </div>
          <div>
            <h2 className="font-semibold text-ink">{entry.name}</h2>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin size={12} /> {entry.city}
            </p>
          </div>
        </div>
        {entry.verified ? (
          <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Verified</Badge>
        ) : (
          <Badge variant="outline" className="text-ink-faint">Pending</Badge>
        )}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-muted/40 p-3 text-center">
        <div>
          <p className="flex items-center justify-center gap-1 text-sm font-bold text-ink">
            <Star size={13} className="fill-amber-400 text-amber-400" /> {entry.rating.toFixed(1)}
          </p>
          <p className="text-[11px] text-muted-foreground">Rating</p>
        </div>
        <div>
          <p className="text-sm font-bold text-ink">{entry.count}+</p>
          <p className="text-[11px] text-muted-foreground">{entry.countLabel}</p>
        </div>
        <div>
          <p className="flex items-center justify-center gap-1 text-sm font-bold text-ink">
            <Clock size={12} className="text-primary" /> {entry.experience.split(" ")[0]}
          </p>
          <p className="text-[11px] text-muted-foreground">Exp.</p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          <Building2 size={13} className="text-primary" /> {entry.count} live on RNI
        </span>
        <Link
          to={href}
          className={cn(
            "inline-flex items-center gap-1 text-sm font-semibold text-[#1F6FEB] transition-colors hover:text-[#49B51D]"
          )}
        >
          View Profile <ArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
}