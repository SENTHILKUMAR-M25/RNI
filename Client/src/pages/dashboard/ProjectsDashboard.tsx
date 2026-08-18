import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Search, FolderOpen, MapPin, Building2, Edit, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useGetPublicProjectsQuery, useDeleteProjectMutation } from "@/store/api/projectApi";
import { formatCurrency } from "@/lib/utils";
import toast from "react-hot-toast";

const statusColors: Record<string, string> = {
  UPCOMING: "bg-blue-100 text-blue-800",
  UNDER_CONSTRUCTION: "bg-yellow-100 text-yellow-800",
  COMPLETED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
  DRAFT: "bg-gray-100 text-gray-800",
};

export default function ProjectsDashboard() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState("1");
  const { data, isLoading } = useGetPublicProjectsQuery({ page, limit: "10", search });
  const [deleteProject] = useDeleteProjectMutation();

  const projects = data?.data || [];
  const meta = data?.meta;

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await deleteProject(id).unwrap();
      toast.success("Project deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Button><Plus size={16} className="mr-2" /> Add Project</Button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          <Input placeholder="Search projects..." className="pl-9" value={search}
            onChange={(e) => { setSearch(e.target.value); setPage("1"); }} />
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading...</div>
      ) : projects.length === 0 ? (
        <Card><CardContent className="p-12 text-center text-muted-foreground">
          <FolderOpen size={48} className="mx-auto mb-4 opacity-30" />
          <p>No projects yet. Click &quot;Add Project&quot; to get started.</p>
        </CardContent></Card>
      ) : (
        <div className="space-y-3">
          {projects.map((p) => (
            <Card key={p.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400 shrink-0">
                  <Building2 size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold truncate">{p.name}</h3>
                    <Badge className={statusColors[p.status] || ""}>{p.status?.replace(/_/g, " ")}</Badge>
                    {p.isFeatured && <Badge>Featured</Badge>}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin size={14} /> {p.locality || p.city}, {p.city}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                    {p.totalUnits && <span>{p.totalUnits} units</span>}
                    {p.minPrice && p.maxPrice && (
                      <span>{formatCurrency(Number(p.minPrice))} - {formatCurrency(Number(p.maxPrice))}</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <Button variant="ghost" size="sm"><Edit size={14} /></Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(p.id)}>
                    <Trash2 size={14} className="text-destructive" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {meta && meta.totalPages > 1 && (
            <div className="flex justify-center gap-2">
              {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map((p) => (
                <Button key={p} variant={p === meta.page ? "default" : "outline"} size="sm"
                  onClick={() => setPage(String(p))}>{p}</Button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
