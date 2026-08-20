import { Link } from "react-router-dom";
import { Building2, MapPin, Calendar, ArrowRight, HardHat } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Skeleton } from "@/components/ui/skeleton";
import { LazyImage } from "@/components/ui/lazy-image";
import { Reveal } from "@/components/ui/reveal";
import { useGetPublicProjectsQuery } from "@/store/api/projectApi";
import { formatCurrency } from "@/lib/utils";
import type { Project } from "@/types";

const statusStyles: Record<string, string> = {
  UPCOMING: "bg-blue-50 text-blue-700 border-blue-200",
  UNDER_CONSTRUCTION: "bg-amber-50 text-amber-700 border-amber-200",
  COMPLETED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "UNDER CONSTRUCTION": "bg-amber-50 text-amber-700 border-amber-200",
};

function statusLabel(status?: string) {
  return (status || "").replace(/_/g, " ");
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const price = project.minPrice ?? project.maxPrice;
  return (
    <Reveal delay={(index % 3) * 100}>
      <article className="group card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        <div className="relative h-52 overflow-hidden">
          <LazyImage
            src={project.coverImage || project.images?.[0]}
            alt={project.name}
            wrapperClassName="h-full w-full"
            skeletonClassName="rounded-none"
            fallback={<HardHat size={42} className="text-primary/40" />}
          />
          <div className="absolute left-3 top-3">
            <Badge className={statusStyles[project.status] || "bg-slate-100 text-slate-700"}>
              {statusLabel(project.status) || "Ongoing"}
            </Badge>
          </div>
          {project.isFeatured && (
            <div className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-[#1F6FEB] to-[#49B51D] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-soft">
              Featured
            </div>
          )}
          <div className="absolute inset-x-3 bottom-3">
            {project.company?.name ? (
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/90 px-3 py-1.5 backdrop-blur">
                <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg bg-[#1F6FEB]/10">
                  {project.company.logo ? (
                    <img src={project.company.logo} alt="" className="h-full w-full object-contain" loading="lazy" />
                  ) : (
                    <Building2 size={15} className="text-primary" />
                  )}
                </span>
                <span className="text-xs font-semibold text-ink">{project.company.name}</span>
              </div>
            ) : (
              project.builderName && (
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/90 px-3 py-1.5 backdrop-blur">
                  <HardHat size={15} className="text-primary" />
                  <span className="text-xs font-semibold text-ink">{project.builderName}</span>
                </div>
              )
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold transition-colors group-hover:text-primary">
            <Link to={`/projects/${project.slug}`} className="focus-visible:outline-none">{project.name}</Link>
          </h3>
          <div className="mt-1.5 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin size={14} className="shrink-0" />
            <span>{[project.locality, project.city].filter(Boolean).join(", ")}</span>
          </div>

          <div className="mt-4 space-y-2 text-sm text-muted-foreground">
            <p className="flex items-center justify-between">
              <span className="flex items-center gap-1.5"><Calendar size={14} /> Possession</span>
              <span className="font-semibold text-ink-soft">
                {project.possessionDate
                  ? new Date(project.possessionDate).toLocaleDateString("en-IN", { month: "short", year: "numeric" })
                  : "On request"}
              </span>
            </p>
            {project.totalUnits ? (
              <p className="flex items-center justify-between">
                <span className="flex items-center gap-1.5"><Building2 size={14} /> Units</span>
                <span className="font-semibold text-ink-soft">{project.totalUnits}</span>
              </p>
            ) : null}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Starting at</p>
              <p className="text-lg font-bold text-primary">
                {price ? formatCurrency(Number(price)) : "Price on request"}
              </p>
            </div>
            <Link to={`/projects/${project.slug}`}>
              <Button variant="outline" size="sm" className="group/btn gap-1.5">
                View Details
                <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-0.5" />
              </Button>
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function FeaturedProjects() {
  const { data, isLoading } = useGetPublicProjectsQuery({ page: "1", limit: "6", isFeatured: "true" });
  const projects = data?.data || [];

  return (
    <section className="section-padding bg-white">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Explore Handpicked"
          highlight="Premium Projects"
          subtitle="RERA-registered projects from India's most trusted builders and developers."
        />

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-border">
                <Skeleton className="h-52 rounded-none" />
                <div className="space-y-3 p-5">
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-9 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        )}

        <Reveal className="mt-12 text-center">
          <Link to="/projects">
            <Button variant="outline" size="lg" className="group gap-2 font-semibold">
              View All Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}