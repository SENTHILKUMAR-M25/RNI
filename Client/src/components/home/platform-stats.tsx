import { Building2, HardHat, Home, Users, MapPin, ThumbsUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface Stat {
  icon: LucideIcon;
  value: number;
  suffix?: string;
  label: string;
  sub: string;
  iconBg: string;
}

const stats: Stat[] = [
  { icon: Building2, value: 500, suffix: "+", label: "Builders", sub: "Verified & RERA registered", iconBg: "bg-[#49B51D]/20 text-[#49B51D]" },
  { icon: HardHat, value: 150, suffix: "+", label: "Developers", sub: "Track-record proven", iconBg: "bg-[#1F6FEB]/20 text-[#1F6FEB]" },
  { icon: Home, value: 20, suffix: "K+", label: "Properties", sub: "Live verified listings", iconBg: "bg-[#F36B21]/20 text-[#F36B21]" },
  { icon: Users, value: 5, suffix: "K+", label: "Agents", sub: "Across India", iconBg: "bg-[#49B51D]/20 text-[#49B51D]" },
  { icon: MapPin, value: 120, suffix: "+", label: "Cities", sub: "Coverage nationwide", iconBg: "bg-[#1F6FEB]/20 text-[#1F6FEB]" },
  { icon: ThumbsUp, value: 95, suffix: "%", label: "Satisfaction", sub: "Customer delight score", iconBg: "bg-[#F36B21]/20 text-[#F36B21]" },
];

export default function PlatformStats() {
  return (
    <section className="section-padding relative overflow-hidden bg-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-30" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-[#49B51D]/25 blur-[110px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#1F6FEB]/25 blur-[110px]" aria-hidden="true" />

      <div className="section-shell relative">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow border-white/15 bg-white/10 text-[#7ED957]">Platform Statistics</span>
          <h2 className="heading-xl mt-4 text-white">
            A Network That{" "}
            <span className="bg-gradient-to-r from-[#49B51D] via-[#3EC8FF] to-[#1F6FEB] bg-clip-text text-transparent">
              Keeps Growing
            </span>
          </h2>
          <p className="mt-4 text-slate-300/90">The numbers behind India&apos;s trusted real estate network.</p>
        </Reveal>

        <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={(i % 3) * 90}>
              <div className="group card-hover flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-7 text-center backdrop-blur">
                <span className={cn("mb-4 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110", stat.iconBg)}>
                  <stat.icon size={26} />
                </span>
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="text-4xl font-extrabold tracking-tight text-white md:text-5xl"
                />
                <p className="mt-2 text-sm font-semibold text-slate-100">{stat.label}</p>
                <p className="mt-1 text-xs text-slate-400">{stat.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}