import { Link } from "react-router-dom";
import { UserPlus, PhoneCall, ArrowUpRight, TrendingUp, BadgeCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const perks = [
  { icon: TrendingUp, text: "More qualified leads" },
  { icon: BadgeCheck, text: "Verified seller badge" },
  { icon: Zap, text: "CRM & analytics built-in" },
];

export default function VerifiedPartnerCTA() {
  return (
    <section className="section-padding relative overflow-hidden bg-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-20" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#49B51D]/25 blur-[130px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#1F6FEB]/25 blur-[130px]" aria-hidden="true" />

      <div className="section-shell relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#7ED957] backdrop-blur">
            <BadgeCheck size={14} className="text-emerald-400" />
            Become a Verified Partner
          </span>

          <h2 className="heading-xl mt-6 text-white">
            Grow Your Real Estate Business{" "}
            <span className="bg-gradient-to-r from-[#49B51D] via-[#3EC8FF] to-[#1F6FEB] bg-clip-text text-transparent">
              with RNI
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 md:text-lg">
            Join 5,000+ builders, developers, promoters and agents. List unlimited properties,
            receive verified leads and close more deals with a platform built for growth.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/register">
              <Button size="lg" className="group w-full gap-2 bg-white text-ink shadow-lift hover:bg-slate-100 sm:w-auto">
                <UserPlus size={18} />
                Register Now
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="w-full gap-2 border-white/25 bg-white/5 text-white backdrop-blur hover:border-white/50 hover:bg-white/10 sm:w-auto"
              >
                <PhoneCall size={18} />
                Contact Sales
              </Button>
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {perks.map((perk) => (
              <li key={perk.text} className="flex items-center gap-2 text-sm font-medium text-slate-200">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-emerald-400">
                  <perk.icon size={15} />
                </span>
                {perk.text}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}