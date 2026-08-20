import { Link } from "react-router-dom";
import { Search, UserPlus, ShieldCheck, BadgeCheck, Lock, ListChecks, Sparkles, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const trustBadges = [
  { icon: BadgeCheck, label: "Verified Professionals" },
  { icon: ShieldCheck, label: "RERA Focused" },
  { icon: Lock, label: "Secure Platform" },
  { icon: ListChecks, label: "Trusted Listings" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-soft/70 via-background to-background">
      <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#49B51D]/15 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#1F6FEB]/10 blur-[120px]" aria-hidden="true" />

      <div className="section-shell relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-2 lg:gap-10">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#49B51D] shadow-soft backdrop-blur dark:bg-slate-900/70">
            <Sparkles size={14} className="text-[#F36B21]" />
            India&apos;s Trusted Real Estate Network
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-ink dark:text-white sm:text-5xl lg:text-6xl">
            Find Your Dream Home from{" "}
            <span className="text-gradient-brand">
              Verified Professionals
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
            RNI is India&apos;s trusted platform for verified builders, developers, promoters and
            real estate agents. Discover RERA-focused projects and listings with confidence.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/properties">
              <Button size="lg" className="group w-full gap-2 bg-[#1F6FEB] font-medium shadow-soft hover:bg-[#1F6FEB]/90 sm:w-auto">
                <Search size={18} />
                Explore Properties
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </Link>
            <Link to="/register">
              <Button
                size="lg"
                variant="outline"
                className="w-full gap-2 border-brand/40 bg-white/60 font-medium backdrop-blur hover:border-brand hover:bg-brand-soft sm:w-auto"
              >
                <UserPlus size={18} />
                Join as Professional
              </Button>
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {trustBadges.map((badge) => (
              <li
                key={badge.label}
                className="flex items-center gap-2 rounded-xl border border-border bg-white/80 px-3 py-2.5 text-xs font-medium text-ink-soft shadow-card backdrop-blur transition-colors hover:border-brand/40 dark:bg-slate-900/60"
              >
                <badge.icon size={16} className="shrink-0 text-[#49B51D]" />
                {badge.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}