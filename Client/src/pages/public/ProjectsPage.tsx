import { useState } from "react";
import { Search, MapPin, ArrowRight, Building2, Calendar, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LazyImage } from "@/components/ui/lazy-image";
import { Reveal } from "@/components/ui/reveal";
import { useGetPublicProjectsQuery } from "@/store/api/projectApi";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({ page: "1", limit: "12" });
  const { data, isLoading } = useGetPublicProjectsQuery(filters);
  const projects = data?.data || [];
  const meta = data?.meta;

  const statusColors: Record<string, string> = {
    UPCOMING: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
    UNDER_CONSTRUCTION: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    COMPLETED: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  };

  return (
    <div className="section-shell py-10 md:py-14">
      <div className="mb-8">
        <span className="eyebrow mb-3">Projects</span>
        <h1 className="heading-lg mb-2">Upcoming &amp; Ongoing Projects</h1>
        <p className="text-muted-foreground">{meta ? `${meta.total} RERA-focused projects from verified builders` : "Discover RERA-focused projects"}</p>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[280px] flex-1">
          <Search className="absolute left-3 top-2.5 text-muted-foreground" size={16} />
          <Input placeholder="Search projects..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && setFilters((p) => ({ ...p, search, page: "1" }))} />
        </div>
        <Button onClick={() => setFilters((p) => ({ ...p, search, page: "1" }))} className="gap-2 bg-[#1F6FEB] font-medium shadow-soft hover:bg-[#1F6FEB]/90">
          <Search size={16} /> Search
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading projects...</div>
      ) : projects.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center text-muted-foreground">
            <Building2 size={48} className="mx-auto mb-4 text-[#1F6FEB]/40" />
            <p className="text-lg font-medium text-ink dark:text-white">No projects found</p>
            <p className="mt-1 text-sm">Try adjusting your search</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 80}>
                <Card key={p.id} className="group card-hover h-full overflow-hidden rounded-2xl border-border shadow-card">
                  <div className="relative h-48 overflow-hidden">
                    <LazyImage
                      src={p.coverImage || p.images?.[0]}
                      alt={p.name}
                      wrapperClassName="h-full w-full bg-gradient-to-br from-[#1F6FEB] to-[#49B51D]"
                      fallback={<Building2 size={40} className="text-white/40" />}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-20" aria-hidden="true" />
                    <div className="absolute left-3 top-3 flex gap-2">
                      <Badge className={cn("bg-white/90 backdrop-blur", statusColors[p.status] || "")}>
                        {p.status?.replace(/_/g, " ")}
                      </Badge>
                      {p.isFeatured && <Badge variant="orange">Featured</Badge>}
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="text-lg font-semibold text-ink transition-colors group-hover:text-[#1F6FEB] dark:text-white">{p.name}</h3>
                    <div className="mt-1.5 flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin size={14} className="text-[#49B51D]" /> {p.locality || p.city}, {p.city}
                    </div>
                    {p.totalUnits && (
                      <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
                        <Building2 size={14} className="text-[#1F6FEB]" /> {p.totalUnits} units
                      </div>
                    )}
                    {p.possessionDate && (
                      <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar size={14} className="text-[#1F6FEB]" /> Possession: {new Date(p.possessionDate).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
                      </div>
                    )}
                    {p.minPrice && p.maxPrice && (
                      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                        <span className="flex items-center gap-1 text-lg font-bold text-[#1F6FEB]">
                          <Sparkles size={14} className="text-[#F36B21]" />
                          {formatCurrency(Number(p.minPrice))} - {formatCurrency(Number(p.maxPrice))}
                        </span>
                        <Link to={`/projects/${p.slug}`}>
                          <Button variant="ghost" size="sm" className="group/btn font-semibold text-[#1F6FEB]">
                            View <ArrowRight size={14} className="ml-1 transition-transform group-hover/btn:translate-x-0.5" />
                          </Button>
                        </Link>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
          {meta && meta.totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map((page) => (
                <Button key={page} variant={page === meta.page ? "default" : "outline"} size="sm"
                  onClick={() => setFilters((prev) => ({ ...prev, page: String(page) }))}>{page}</Button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}