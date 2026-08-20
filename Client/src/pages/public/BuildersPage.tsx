import { Star, MapPin, Building2, BadgeCheck, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";

const builders = Array.from({ length: 6 }, (_, i) => ({
  id: `${i + 1}`,
  name: `Builder Group ${i + 1}`,
  city: "Bangalore",
  projects: 10 + i * 5,
  rating: 4 + (i % 2 === 0 ? 0.5 : 0),
  isVerified: i < 4,
}));

export default function BuildersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Top Builders"
        title="Trusted Builders & Developers"
        subtitle="Verified builders with proven track records and RERA-focused projects across India."
      />

      <section className="section-padding bg-white">
        <div className="section-shell">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {builders.map((b, i) => (
              <Reveal key={b.id} delay={(i % 3) * 80}>
                <Card className="group card-hover flex h-full flex-col rounded-2xl border-border bg-card p-6 shadow-card">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1F6FEB] to-[#49B51D] text-white shadow-soft transition-transform duration-300 group-hover:scale-105">
                      <Building2 size={26} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-ink dark:text-white">{b.name}</h3>
                      <div className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin size={14} className="text-[#49B51D]" /> {b.city}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-muted/40 p-3 text-center">
                    <div>
                      <p className="flex items-center justify-center gap-1 text-sm font-bold text-ink dark:text-white">
                        <Star size={13} className="fill-amber-400 text-amber-400" /> {b.rating.toFixed(1)}
                      </p>
                      <p className="text-[11px] text-muted-foreground">Rating</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ink dark:text-white">{b.projects}</p>
                      <p className="text-[11px] text-muted-foreground">Projects</p>
                    </div>
                    <div className="flex items-center justify-center">
                      {b.isVerified ? (
                        <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-300">
                          <BadgeCheck size={12} /> Verified
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-ink-faint">Pending</Badge>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <span className="text-xs text-muted-foreground">Registered on RNI</span>
                    <Link to="/contact">
                      <Button variant="ghost" size="sm" className="group/btn font-semibold text-[#1F6FEB]">
                        View Profile <ArrowUpRight size={14} className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}