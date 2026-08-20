import { BadgeCheck, ShieldCheck, ListChecks, Handshake, Database, Lock } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
  accent: string;
  iconBg: string;
}

const features: Feature[] = [
  {
    icon: BadgeCheck,
    title: "Verified Professionals",
    desc: "Every builder, developer, promoter and agent undergoes identity and credential checks before listing.",
    accent: "text-[#49B51D]",
    iconBg: "bg-[#49B51D]/10",
  },
  {
    icon: ShieldCheck,
    title: "RERA Focused",
    desc: "Projects are matched against RERA registrations so you only see lawful, compliant developments.",
    accent: "text-[#49B51D]",
    iconBg: "bg-[#49B51D]/10",
  },
  {
    icon: ListChecks,
    title: "Trusted Listings",
    desc: "Photo-verified, price-transparent listings that are reviewed before they go live.",
    accent: "text-[#F36B21]",
    iconBg: "bg-[#F36B21]/10",
  },
  {
    icon: Handshake,
    title: "Direct Builder Connection",
    desc: "Talk straight to the source — no middlemen, no hidden brokerage, no inflated prices.",
    accent: "text-[#F36B21]",
    iconBg: "bg-[#F36B21]/10",
  },
  {
    icon: Database,
    title: "CRM Enabled",
    desc: "Professionals get a powerful CRM to manage listings, leads and follow-ups in one place.",
    accent: "text-[#1F6FEB]",
    iconBg: "bg-[#1F6FEB]/10",
  },
  {
    icon: Lock,
    title: "Secure Transactions",
    desc: "Your data and payments are protected with enterprise-grade encryption and safe practices.",
    accent: "text-[#1F6FEB]",
    iconBg: "bg-[#1F6FEB]/10",
  },
];

export default function WhyChooseRNI() {
  return (
    <section className="section-padding relative overflow-hidden bg-card">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" aria-hidden="true" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Why Choose RNI"
          title="The Smarter Way to"
          highlight="Buy & Sell Real Estate"
          subtitle="We built RNI to remove the noise, risk and opacity from property transactions in India."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 90}>
              <div className="group card-hover relative h-full overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-card">
                <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-[#49B51D]/10 to-[#1F6FEB]/10 transition-transform duration-500 group-hover:scale-150" aria-hidden="true" />
                <span className={cn("relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3", f.iconBg)}>
                  <f.icon size={26} className={f.accent} />
                </span>
                <h3 className="relative text-lg font-semibold">{f.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}