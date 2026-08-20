import { Link } from "react-router-dom";
import { Compass, Target, ShieldCheck, Eye, Handshake, Sparkles, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import PlatformStats from "@/components/home/platform-stats";
import VerifiedPartnerCTA from "@/components/home/verified-partner-cta";
import { cn } from "@/lib/utils";

const values = [
  {
    icon: ShieldCheck,
    title: "Trust First",
    desc: "Verification before listing. Every professional is checked, every project is RERA-aware.",
    accent: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Eye,
    title: "Radical Transparency",
    desc: "Real prices, real photos, real possession dates. No bait, no hidden charges.",
    accent: "text-[#1F6FEB]",
    bg: "bg-[#1F6FEB]/10",
  },
  {
    icon: Handshake,
    title: "Direct Connection",
    desc: "Buyers talk to builders and agents directly — removing brokers from the equation.",
    accent: "text-[#F36B21]",
    bg: "bg-[#F36B21]/10",
  },
  {
    icon: Sparkles,
    title: "Built for Growth",
    desc: "A CRM, analytics and lead engine that helps professionals sell faster and smarter.",
    accent: "text-[#49B51D]",
    bg: "bg-[#49B51D]/10",
  },
];

const milestones = [
  { year: "2020", text: "RNI founded with a mission to bring trust to Indian real estate." },
  { year: "2022", text: "Crossed 1,000 verified professionals and 10,000 listings." },
  { year: "2024", text: "Launched CRM tools, RERA checks and direct lead routing." },
  { year: "2026", text: "20,000+ properties, 120+ cities and 5,000+ agents on board." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About RNI"
        title="We're Fixing Indian Real Estate, One Verified Listing at a Time"
        subtitle="RNI exists to connect buyers with verified builders, developers, promoters and agents — so every transaction is transparent, secure and fair."
      />

      <section className="section-padding bg-white">
        <div className="section-shell grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <div>
              <span className="eyebrow mb-4">Our Mission</span>
              <h2 className="heading-xl">
                A platform where <span className="text-gradient">trust meets property</span>
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Buying a home is one of the biggest financial decisions of your life — yet the
                Indian market has long been clouded by fake listings, unverified middlemen and
                opaque pricing. We built RNI to change that.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Every professional on our network is identity-checked, every project is matched
                against RERA records, and every listing is reviewed before it goes live. Buyers
                get clarity. Professionals get a powerful growth engine.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl border border-border p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1F6FEB] text-white">
                    <Compass size={18} />
                  </span>
                  <div>
                    <p className="font-semibold">For Buyers</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">Search, compare and buy with confidence.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-border p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#49B51D] text-white">
                    <Target size={18} />
                  </span>
                  <div>
                    <p className="font-semibold">For Professionals</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">Publish, receive leads and close more deals.</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-[#1F6FEB]/15 via-[#49B51D]/10 to-[#1F6FEB]/15 blur-2xl" aria-hidden="true" />
              <div className="relative rounded-3xl border border-border bg-card p-8 shadow-card">
                <h3 className="text-lg font-bold text-ink">Our Journey</h3>
                <ol className="mt-6 space-y-6">
                  {milestones.map((m) => (
                    <li key={m.year} className="relative flex gap-5">
                      <span className="flex h-10 w-14 shrink-0 items-center justify-center rounded-xl bg-[#49B51D]/10 text-sm font-bold text-[#49B51D]">
                        {m.year}
                      </span>
                      <p className="pt-1.5 text-sm leading-relaxed text-ink-soft">{m.text}</p>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#49B51D]/10 to-[#1F6FEB]/10 p-5">
                  <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <ShieldCheck size={16} className="text-emerald-600" />
                    Proudly RERA-focused since day one.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Our Values"
            title="What We"
            highlight="Stand For"
            subtitle="Four principles guide every decision we make at RNI."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 80}>
                <div className="group card-hover h-full rounded-2xl border border-border bg-card p-6 shadow-card">
                  <span className={cn("mb-4 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110", v.bg)}>
                    <v.icon size={22} className={v.accent} />
                  </span>
                  <h3 className="font-semibold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PlatformStats />

      <section className="section-padding bg-white">
        <div className="section-shell text-center">
          <Reveal>
            <h2 className="heading-xl">Want to be part of the change?</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Whether you're buying your next home or growing your real estate business, RNI is ready when you are.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/register">
                <Button size="lg" className="w-full gap-2 bg-[#1F6FEB] font-semibold sm:w-auto">
                  Get Started <ArrowRight size={16} />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="w-full font-semibold sm:w-auto">
                  Talk to Our Team
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <VerifiedPartnerCTA />
    </>
  );
}