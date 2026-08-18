import { useState } from "react";
import { Search, MapPin, ArrowRight, Building2, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetPublicProjectsQuery } from "@/store/api/projectApi";
import { formatCurrency } from "@/lib/utils";

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({ page: "1", limit: "12" });
  const { data, isLoading } = useGetPublicProjectsQuery(filters);
  const projects = data?.data || [];
  const meta = data?.meta;

  const statusColors: Record<string, string> = {
    UPCOMING: "bg-blue-100 text-blue-800",
    UNDER_CONSTRUCTION: "bg-yellow-100 text-yellow-800",
    COMPLETED: "bg-green-100 text-green-800",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Projects</h1>
        <p className="text-muted-foreground">{meta ? `${meta.total} upcoming and ongoing projects` : "Discover projects"}</p>
      </div>

      <div className="flex gap-3 mb-8 flex-wrap">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          <Input placeholder="Search projects..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && setFilters((p) => ({ ...p, search, page: "1" }))} />
        </div>
        <Button onClick={() => setFilters((p) => ({ ...p, search, page: "1" }))}>Search</Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading projects...</div>
      ) : projects.length === 0 ? (
        <Card><CardContent className="p-12 text-center text-muted-foreground">
          <Building2 size={48} className="mx-auto mb-4 opacity-30" />
          <p className="text-lg">No projects found</p>
        </CardContent></Card>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <Card key={p.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gray-200 flex items-center justify-center text-gray-400">
                  <Building2 size={36} />
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={statusColors[p.status] || ""}>{p.status?.replace(/_/g, " ")}</Badge>
                    {p.isFeatured && <Badge variant="default">Featured</Badge>}
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{p.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                    <MapPin size={14} /> {p.locality || p.city}, {p.city}
                  </div>
                  {p.totalUnits && (
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                      <Building2 size={14} /> {p.totalUnits} units
                    </div>
                  )}
                  {p.possessionDate && (
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                      <Calendar size={14} /> Possession: {new Date(p.possessionDate).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
                    </div>
                  )}
                  {p.minPrice && p.maxPrice && (
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">
                        {formatCurrency(Number(p.minPrice))} - {formatCurrency(Number(p.maxPrice))}
                      </span>
                      <Link to={`/projects/${p.slug}`}>
                        <Button variant="ghost" size="sm">View <ArrowRight size={14} className="ml-1" /></Button>
                      </Link>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          {meta && meta.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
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
