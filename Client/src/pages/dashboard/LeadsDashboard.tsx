import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Search, Users, Phone, Mail, Clock, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useGetLeadsQuery, useDeleteLeadMutation, useUpdateLeadMutation } from "@/store/api/leadApi";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

const statusColors: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-800",
  CONTACTED: "bg-yellow-100 text-yellow-800",
  QUALIFIED: "bg-green-100 text-green-800",
  SITE_VISIT_SCHEDULED: "bg-purple-100 text-purple-800",
  SITE_VISIT_DONE: "bg-indigo-100 text-indigo-800",
  NEGOTIATION: "bg-orange-100 text-orange-800",
  WON: "bg-green-100 text-green-800",
  LOST: "bg-red-100 text-red-800",
  FOLLOW_UP: "bg-cyan-100 text-cyan-800",
};

const statusFilters = ["ALL", "NEW", "CONTACTED", "QUALIFIED", "WON", "LOST"];

export default function LeadsDashboard() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState("1");

  const params: Record<string, string> = { page, limit: "10" };
  if (search) params.search = search;
  if (status && status !== "ALL") params.status = status;

  const { data, isLoading } = useGetLeadsQuery(params);
  const [deleteLead] = useDeleteLeadMutation();
  const [updateLead] = useUpdateLeadMutation();

  const leads = data?.data || [];
  const meta = data?.meta;

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this lead?")) return;
    try {
      await deleteLead(id).unwrap();
      toast.success("Lead deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await updateLead({ id, data: { status: newStatus } as any }).unwrap();
      toast.success("Status updated");
    } catch {
      toast.error("Failed to update");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Leads</h1>
          <p className="text-sm text-muted-foreground">{meta?.total || 0} total leads</p>
        </div>
        <Button><Plus size={16} className="mr-2" /> Add Lead</Button>
      </div>

      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          <Input placeholder="Search by name, email, phone..." className="pl-9" value={search}
            onChange={(e) => { setSearch(e.target.value); setPage("1"); }} />
        </div>
        <div className="flex gap-1 flex-wrap">
          {statusFilters.map((s) => (
            <Badge key={s} variant={status === s ? "default" : "secondary"} className="cursor-pointer"
              onClick={() => { setStatus(s); setPage("1"); }}>
              {s.replace(/_/g, " ")}
            </Badge>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading...</div>
      ) : leads.length === 0 ? (
        <Card><CardContent className="p-12 text-center text-muted-foreground">
          <Users size={48} className="mx-auto mb-4 opacity-30" />
          <p>No leads yet. Create your first lead to get started.</p>
        </CardContent></Card>
      ) : (
        <div className="space-y-3">
          {leads.map((lead) => (
            <Card key={lead.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{lead.name}</h3>
                      <Badge className={statusColors[lead.status] || ""}>{lead.status?.replace(/_/g, " ")}</Badge>
                      <Badge variant="outline">{lead.source}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Phone size={14} /> {lead.phone}</span>
                      {lead.email && <span className="flex items-center gap-1"><Mail size={14} /> {lead.email}</span>}
                      <span className="flex items-center gap-1"><Clock size={14} /> {formatDate(lead.createdAt)}</span>
                    </div>
                    {lead.budget && (
                      <p className="text-sm text-muted-foreground mt-1">Budget: ₹{(Number(lead.budget) / 100000).toFixed(1)} Lakh</p>
                    )}
                    {lead.property && (
                      <p className="text-sm text-primary mt-1">Property: {lead.property.title}</p>
                    )}
                    {lead.notes && <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{lead.notes}</p>}
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <select
                      className="text-xs border rounded px-2 py-1"
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                    >
                      {["NEW", "CONTACTED", "QUALIFIED", "SITE_VISIT_SCHEDULED", "SITE_VISIT_DONE", "NEGOTIATION", "WON", "LOST", "FOLLOW_UP"].map((s) => (
                        <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
                      ))}
                    </select>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(lead.id)}>
                      <Trash2 size={14} className="text-destructive" />
                    </Button>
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
