import { Link } from "react-router-dom";
import { UserRound, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { DirectoryCard, type DirectoryEntry } from "@/components/directory-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const agents: DirectoryEntry[] = [
  { name: "Realty Point Agency", city: "Bengaluru", rating: 4.9, count: 312, countLabel: "Listings", experience: "9 yrs", verified: true },
  { name: "KeyFind Realty", city: "Mumbai", rating: 4.8, count: 278, countLabel: "Listings", experience: "12 yrs", verified: true },
  { name: "PropNest", city: "Hyderabad", rating: 4.7, count: 245, countLabel: "Listings", experience: "7 yrs", verified: true },
  { name: "EstateMatch", city: "Chennai", rating: 4.8, count: 301, countLabel: "Listings", experience: "10 yrs", verified: true },
  { name: "DreamNest Advisory", city: "Pune", rating: 4.6, count: 198, countLabel: "Listings", experience: "6 yrs", verified: true },
  { name: "CityScape Realty", city: "Delhi NCR", rating: 4.7, count: 264, countLabel: "Listings", experience: "8 yrs", verified: true },
  { name: "UrbanKey Realty", city: "Ahmedabad", rating: 4.8, count: 219, countLabel: "Listings", experience: "11 yrs", verified: true },
  { name: "VistaPro Estates", city: "Jaipur", rating: 4.5, count: 176, countLabel: "Listings", experience: "5 yrs", verified: true },
  { name: "HomeSage Advisors", city: "Kolkata", rating: 4.6, count: 231, countLabel: "Listings", experience: "9 yrs", verified: true },
];

export default function AgentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Verified Agents"
        title="Trusted Real Estate Agents Across India"
        subtitle="Handpicked, verified agents who deliver honest advice, fair deals and local expertise."
      >
        <Link to="/register">
          <Button className="gap-2 bg-white text-ink shadow-lift hover:bg-slate-100">
            Join as an Agent <ArrowRight size={16} />
          </Button>
        </Link>
      </PageHeader>

      <section className="section-padding bg-white">
        <div className="section-shell">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map((agent, i) => (
              <Reveal key={agent.name} delay={(i % 3) * 80}>
                <DirectoryCard entry={agent} icon={UserRound} href="/contact" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}