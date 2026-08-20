import { Link } from "react-router-dom";
import { Building2, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { DirectoryCard, type DirectoryEntry } from "@/components/directory-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const developers: DirectoryEntry[] = [
  { name: "Meridian Realty", city: "Gurugram", rating: 4.8, count: 142, countLabel: "Projects", experience: "25 yrs", verified: true },
  { name: "Vastu Nirman", city: "Ahmedabad", rating: 4.7, count: 67, countLabel: "Projects", experience: "14 yrs", verified: true },
  { name: "Horizon Infra", city: "Bengaluru", rating: 4.9, count: 103, countLabel: "Projects", experience: "19 yrs", verified: true },
  { name: "PrimeLands", city: "Kolkata", rating: 4.6, count: 48, countLabel: "Projects", experience: "11 yrs", verified: true },
  { name: "StarPoint Group", city: "Mumbai", rating: 4.8, count: 95, countLabel: "Projects", experience: "21 yrs", verified: true },
  { name: "Vantage Build", city: "Hyderabad", rating: 4.7, count: 61, countLabel: "Projects", experience: "13 yrs", verified: true },
  { name: "Iconic Realty", city: "Pune", rating: 4.6, count: 52, countLabel: "Projects", experience: "12 yrs", verified: true },
  { name: "BrickStone Developers", city: "Chennai", rating: 4.8, count: 74, countLabel: "Projects", experience: "17 yrs", verified: true },
  { name: "GreenHarbour", city: "Kochi", rating: 4.5, count: 39, countLabel: "Projects", experience: "10 yrs", verified: true },
];

export default function DevelopersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Verified Developers"
        title="India's Top Real Estate Developers"
        subtitle="Track-record proven developers with RERA-registered projects, transparent pricing and strong delivery history."
      >
        <Link to="/register">
          <Button className="gap-2 bg-white text-ink shadow-lift hover:bg-slate-100">
            Register as Developer <ArrowRight size={16} />
          </Button>
        </Link>
      </PageHeader>

      <section className="section-padding bg-white">
        <div className="section-shell">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {developers.map((dev, i) => (
              <Reveal key={dev.name} delay={(i % 3) * 80}>
                <DirectoryCard entry={dev} icon={Building2} href="/contact" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}