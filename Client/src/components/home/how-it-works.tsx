import { Link } from "react-router-dom";
import {
  Search, Scale, Phone, Eye, KeyRound, UserPlus, ShieldCheck, Megaphone, Inbox, Handshake,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

interface Step {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const buyerSteps: Step[] = [
  { icon: Search, title: "Search", desc: "Filter by city, budget, BHK and type to shortlist verified options." },
  { icon: Scale, title: "Compare", desc: "Stack up projects side-by-side on price, amenities and RERA status." },
  { icon: Phone, title: "Contact", desc: "Reach the builder or agent directly — no middlemen, no spam." },
  { icon: Eye, title: "Visit", desc: "Book site visits on your schedule and inspect in person." },
  { icon: KeyRound, title: "Buy", desc: "Close the deal with confidence, backed by verified paperwork." },
];

const professionalSteps: Step[] = [
  { icon: UserPlus, title: "Register", desc: "Create your free company profile in under two minutes." },
  { icon: ShieldCheck, title: "Get Verified", desc: "Submit your credentials and RERA documents for verification." },
  { icon: Megaphone, title: "Publish", desc: "List projects and properties with rich photos, plans and pricing." },
  { icon: Inbox, title: "Receive Leads", desc: "Get qualified buyer enquiries routed to your CRM instantly." },
  { icon: Handshake, title: "Close Deals", desc: "Follow up, schedule visits and convert leads into sales." },
];

function FlowCard({ kind, steps }: { kind: "buyer" | "professional"; steps: Step[] }) {
  return (
    <div className="relative rounded-3xl border border-border bg-card p-7 shadow-card md:p-9">
      <div className="mb-8 flex items-center justify-between">
        <h3 className="text-xl font-bold md:text-2xl">
          For <span className={kind === "buyer" ? "text-primary" : "text-gradient-brand"}>{kind === "buyer" ? "Buyers" : "Professionals"}</span>
        </h3>
        <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {steps.length} Steps
        </span>
      </div>

      <ol className="relative space-y-8">
        <span
          className="absolute left-[26px] top-3 bottom-3 w-px bg-gradient-to-b from-[#1F6FEB]/60 via-[#49B51D]/40 to-transparent"
          aria-hidden="true"
        />
        {steps.map((step, i) => (
          <li key={step.title} className="group relative flex items-start gap-5">
            <span className="relative z-10 flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl border border-border bg-card text-primary shadow-card transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-soft">
              <step.icon size={22} />
              <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-[#1F6FEB] to-[#49B51D] text-[10px] font-bold text-white">
                {i + 1}
              </span>
            </span>
            <div className="pt-1">
              <h4 className="font-semibold text-ink">{step.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="section-shell">
        <SectionHeading
          eyebrow="How It Works"
          title="Simple, Transparent,"
          highlight="End-to-End"
          subtitle="Whether you're buying your first home or growing your real estate business — the process is effortless."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal direction="right">
            <FlowCard kind="buyer" steps={buyerSteps} />
          </Reveal>
          <Reveal direction="left">
            <FlowCard kind="professional" steps={professionalSteps} />
          </Reveal>
        </div>

        <Reveal className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/properties">
            <Button className="w-full gap-2 bg-gradient-to-r from-[#1F6FEB] to-[#49B51D] font-semibold sm:w-auto">
              <Search size={17} /> Start Searching
            </Button>
          </Link>
          <Link to="/register">
            <Button variant="outline" className="w-full gap-2 font-semibold sm:w-auto">
              <UserPlus size={17} /> Become a Professional
            </Button>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}