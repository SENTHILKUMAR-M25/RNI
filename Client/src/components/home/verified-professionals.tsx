import { useState } from "react";
import { Link } from "react-router-dom";
import { Building2, Users, Handshake, UserRound, MapPin, Star, BadgeCheck, ArrowUpRight, Clock } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

interface Professional {
  name: string;
  city: string;
  rating: number;
  projects: string;
  experience: string;
  verified: boolean;
}

const tabs: { id: string; label: string; icon: LucideIcon; members: Professional[] }[] = [
  {
    id: "BUILDERS",
    label: "Builders",
    icon: Building2,
    members: [
      { name: "Skyline Builders", city: "Bengaluru", rating: 4.9, projects: "124 Projects", experience: "18 yrs", verified: true },
      { name: "Orbit Infrastructure", city: "Mumbai", rating: 4.8, projects: "98 Projects", experience: "22 yrs", verified: true },
      { name: "Nova Estates", city: "Hyderabad", rating: 4.7, projects: "76 Projects", experience: "15 yrs", verified: true },
      { name: "Atlas Developers", city: "Pune", rating: 4.9, projects: "110 Projects", experience: "20 yrs", verified: true },
      { name: "GreenSpan Homes", city: "Chennai", rating: 4.6, projects: "54 Projects", experience: "12 yrs", verified: true },
      { name: "Urban Crest", city: "Delhi NCR", rating: 4.8, projects: "89 Projects", experience: "16 yrs", verified: true },
    ],
  },
  {
    id: "DEVELOPERS",
    label: "Developers",
    icon: Building2,
    members: [
      { name: "Meridian Realty", city: "Gurugram", rating: 4.8, projects: "142 Projects", experience: "25 yrs", verified: true },
      { name: "Vastu Nirman", city: "Ahmedabad", rating: 4.7, projects: "67 Projects", experience: "14 yrs", verified: true },
      { name: "Horizon Infra", city: "Bengaluru", rating: 4.9, projects: "103 Projects", experience: "19 yrs", verified: true },
      { name: "PrimeLands", city: "Kolkata", rating: 4.6, projects: "48 Projects", experience: "11 yrs", verified: true },
      { name: "StarPoint Group", city: "Mumbai", rating: 4.8, projects: "95 Projects", experience: "21 yrs", verified: true },
      { name: "Vantage Build", city: "Hyderabad", rating: 4.7, projects: "61 Projects", experience: "13 yrs", verified: true },
    ],
  },
  {
    id: "PROMOTERS",
    label: "Promoters",
    icon: Handshake,
    members: [
      { name: "Swastik Promoters", city: "Indore", rating: 4.7, projects: "38 Projects", experience: "10 yrs", verified: true },
      { name: "Royal Arcade", city: "Jaipur", rating: 4.6, projects: "29 Projects", experience: "9 yrs", verified: true },
      { name: "CityReach Promoters", city: "Lucknow", rating: 4.8, projects: "33 Projects", experience: "12 yrs", verified: true },
      { name: "Vista Realtors", city: "Nagpur", rating: 4.5, projects: "22 Projects", experience: "8 yrs", verified: true },
      { name: "Golden Gate Promoters", city: "Surat", rating: 4.6, projects: "27 Projects", experience: "9 yrs", verified: true },
      { name: "UniBuild Promoters", city: "Coimbatore", rating: 4.7, projects: "31 Projects", experience: "11 yrs", verified: true },
    ],
  },
  {
    id: "AGENTS",
    label: "Agents",
    icon: UserRound,
    members: [
      { name: "Realty Point Agency", city: "Bengaluru", rating: 4.9, projects: "312 Listings", experience: "9 yrs", verified: true },
      { name: "KeyFind Realty", city: "Mumbai", rating: 4.8, projects: "278 Listings", experience: "12 yrs", verified: true },
      { name: "PropNest", city: "Hyderabad", rating: 4.7, projects: "245 Listings", experience: "7 yrs", verified: true },
      { name: "EstateMatch", city: "Chennai", rating: 4.8, projects: "301 Listings", experience: "10 yrs", verified: true },
      { name: "DreamNest Advisory", city: "Pune", rating: 4.6, projects: "198 Listings", experience: "6 yrs", verified: true },
      { name: "CityScape Realty", city: "Delhi NCR", rating: 4.7, projects: "264 Listings", experience: "8 yrs", verified: true },
    ],
  },
];

export default function VerifiedProfessionals() {
  const [activeTab, setActiveTab] = useState(tabs[0]!.id);
  const active = tabs.find((t) => t.id === activeTab)!;

  return (
    <section className="section-padding bg-muted/30">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Verified Professionals"
          title="Trusted Experts,"
          highlight="Backed by RERA"
          subtitle="Every builder, developer, promoter and agent on RNI is verified before they can list — so you deal only with genuine professionals."
        />

        <Reveal>
          <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Professional types">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200",
                  activeTab === tab.id
                    ? "bg-primary text-white shadow-soft"
                    : "bg-card text-ink-soft shadow-card hover:bg-muted"
                )}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="tabpanel">
          {active.members.map((m, i) => (
            <Reveal key={`${activeTab}-${m.name}`} delay={(i % 3) * 80}>
              <article className="group card-hover flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="relative">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#49B51D]/10 text-[#49B51D] transition-transform duration-300 group-hover:scale-105">
                        <active.icon size={26} />
                      </span>
                      <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-card">
                        <BadgeCheck size={12} />
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-ink">{m.name}</h3>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin size={12} /> {m.city}
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Verified</Badge>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-muted/30 p-3 text-center">
                  <div>
                    <p className="flex items-center justify-center gap-1 text-sm font-bold text-ink">
                      <Star size={13} className="fill-amber-400 text-amber-400" /> {m.rating.toFixed(1)}
                    </p>
                    <p className="text-[11px] text-muted-foreground">Rating</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">{m.projects.split(" ")[0]}+</p>
                    <p className="text-[11px] text-muted-foreground">{m.projects.split(" ")[1]}</p>
                  </div>
                  <div>
                    <p className="flex items-center justify-center gap-1 text-sm font-bold text-ink">
                      <Clock size={12} className="text-primary" /> {m.experience.split(" ")[0]}
                    </p>
                    <p className="text-[11px] text-muted-foreground">Exp.</p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground">
                    {m.projects} on RNI
                  </p>
                  <Link
                    to={activeTab === "AGENTS" ? "/agents" : "/builders"}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-[#1F6FEB]"
                  >
                    View Profile <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <Link to="/register">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/5 px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/10">
              <Users size={16} /> Join 5,000+ professionals on RNI
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}