import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Search, Building2, MapPin, Edit, Trash2, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useGetPublicPropertiesQuery, useDeletePropertyMutation } from "@/store/api/propertyApi";
import { formatCurrency } from "@/lib/utils";
import toast from "react-hot-toast";

export default function PropertiesDashboard() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState("1");
  const { data, isLoading } = useGetPublicPropertiesQuery({ page, limit: "10", search });
  const [deleteProperty] = useDeletePropertyMutation();

  const properties = data?.data || [];
  const meta = data?.meta;

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await deleteProperty(id).unwrap();
      toast.success("Property deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  const statusBadge = (status: string) => {
    const colors: Record<string, string> = {
      APPROVED: "bg-green-100 text-green-800",
      DRAFT: "bg-gray-100 text-gray-800",
      PENDING_APPROVAL: "bg-yellow-100 text-yellow-800",
      REJECTED: "bg-red-100 text-red-800",
    };
    return <Badge className={colors[status] || ""}>{status.replace(/_/g, " ")}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Properties</h1>
        <Button><Plus size={16} className="mr-2" /> Add Property</Button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          <Input placeholder="Search properties..." className="pl-9" value={search}
            onChange={(e) => { setSearch(e.target.value); setPage("1"); }} />
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading...</div>
      ) : properties.length === 0 ? (
        <Card><CardContent className="p-12 text-center text-muted-foreground">
          <Building2 size={48} className="mx-auto mb-4 opacity-30" />
          <p>No properties yet. Click &quot;Add Property&quot; to create your first listing.</p>
        </CardContent></Card>
      ) : (
        <div className="space-y-3">
          {properties.map((p) => (
            <Card key={p.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400 shrink-0">
                  <Building2 size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold truncate">{p.title}</h3>
                    {statusBadge(p.status)}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin size={14} /> {p.locality || p.city}, {p.city}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                    <span>{p.type}</span>
                    {p.bedrooms != null && <span>{p.bedrooms} BHK</span>}
                    <span>{p.area} {p.areaUnit}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-lg font-bold text-primary">{formatCurrency(Number(p.price))}</div>
                  <div className="flex gap-2 mt-2">
                    <Button variant="ghost" size="sm"><Eye size={14} /></Button>
                    <Button variant="ghost" size="sm"><Edit size={14} /></Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(p.id)}><Trash2 size={14} className="text-destructive" /></Button>
                  </div>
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
