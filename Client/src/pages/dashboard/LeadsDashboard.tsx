import { useMemo, useState } from "react";
import { Plus, Search, Users, Phone, Mail, Trash2, ChevronRight, ChevronLeft, Sparkles, CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { PageHeader } from "@/components/dashboard/page-header";
import { useGetLeadsQuery, useDeleteLeadMutation, useUpdateLeadMutation } from "@/store/api/leadApi";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";
import type { Lead } from "@/types";
import { cn } from "@/lib/utils";

const STAGE_FLOW = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "SITE_VISIT_SCHEDULED",
  "SITE_VISIT_DONE",
  "NEGOTIATION",
  "WON",
  "LOST",
];

interface Stage {
  id: string;
  label: string;
  statuses: string[];
  dot: string;
  chip: string;
}

const STAGES: Stage[] = [
  { id: "new", label: "New Lead", statuses: ["NEW"], dot: "#1F6FEB", chip: "bg-[#1F6FEB]/10 text-[#1F6FEB]" },
  { id: "contacted", label: "Contacted", statuses: ["CONTACTED", "FOLLOW_UP"], dot: "#0EA5E9", chip: "bg-sky-500/10 text-sky-600" },
  { id: "interested", label: "Interested", statuses: ["QUALIFIED"], dot: "#8B5CF6", chip: "bg-violet-500/10 text-violet-600" },
  { id: "sitevisit", label: "Site Visit", statuses: ["SITE_VISIT_SCHEDULED", "SITE_VISIT_DONE"], dot: "#49B51D", chip: "bg-[#49B51D]/10 text-[#49B51D]" },
  { id: "negotiation", label: "Negotiation", statuses: ["NEGOTIATION"], dot: "#F36B21", chip: "bg-[#F36B21]/10 text-[#F36B21]" },
  { id: "booked", label: "Booked", statuses: ["WON"], dot: "#16A34A", chip: "bg-green-600/10 text-green-600" },
  { id: "lost", label: "Lost", statuses: ["LOST"], dot: "#EF4444", chip: "bg-red-500/10 text-red-500" },
];

function nextStatus(status: string): string | undefined {
  const idx = STAGE_FLOW.indexOf(status);
  if (idx < 0 || idx >= STAGE_FLOW.length - 1) return undefined;
  return STAGE_FLOW[idx + 1];
}

function prevStatus(status: string): string | undefined {
  const idx = STAGE_FLOW.indexOf(status);
  if (idx <= 0) return undefined;
  return STAGE_FLOW[idx - 1];
}

function priorityColor(priority: number) {
  if (priority >= 4) return "bg-red-500/10 text-red-600";
  if (priority === 3) return "bg-[#F36B21]/10 text-[#F36B21]";
  return "bg-[#1F6FEB]/10 text-[#1F6FEB]";
}

function LeadCard({
  lead,
  onMove,
  onDelete,
}: {
  lead: Lead;
  onMove: (id: string, status: string) => void;
  onDelete: (id: string) => void;
}) {
  const next = nextStatus(lead.status);
  const prev = prevStatus(lead.status);
  const stage = STAGES.find((s) => s.statuses.includes(lead.status));

  return (
    <div className="group relative rounded-xl border border-border bg-card p-3.5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{lead.name}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
            <Phone size={11} /> {lead.phone}
          </p>
          {lead.email && (
            <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted-foreground">
              <Mail size={11} /> {lead.email}
            </p>
          )}
        </div>
        <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", priorityColor(lead.priority ?? 0))}>
          P{lead.priority ?? 0}
        </span>
      </div>

      {lead.property && (
        <p className="mt-2.5 truncate rounded-lg bg-muted/60 px-2.5 py-1.5 text-xs text-foreground">
          {lead.property.title}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <Badge variant="outline" className="text-[11px]">{lead.source}</Badge>
        {stage && <Badge className={cn("text-[11px]", stage.chip)}>{stage.label}</Badge>}
        {lead.nextFollowUpAt && (
          <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <CalendarClock size={11} /> {formatDate(lead.nextFollowUpAt)}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5">
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          {lead.assignedTo ? (
            <>
              <Avatar size="xs" fallback={`${lead.assignedTo.firstName[0]}${lead.assignedTo.lastName[0]}`} />
              <span className="max-w-[90px] truncate">{lead.assignedTo.firstName}</span>
            </>
          ) : (
            <span>{formatDate(lead.createdAt)}</span>
          )}
        </div>
        <div className="flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
          {prev && (
            <Button variant="ghost" size="icon-sm" onClick={() => onMove(lead.id, prev)} aria-label="Move to previous stage" title="Move back">
              <ChevronLeft size={14} />
            </Button>
          )}
          {next && (
            <Button variant="ghost" size="icon-sm" onClick={() => onMove(lead.id, next)} aria-label="Move to next stage" title="Advance stage">
              <ChevronRight size={14} className="text-[#1F6FEB]" />
            </Button>
          )}
          <Button variant="ghost" size="icon-sm" onClick={() => onDelete(lead.id)} aria-label="Delete lead" title="Delete">
            <Trash2 size={14} className="text-red-500" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function LeadsDashboard() {
  const [search, setSearch] = useState("");
  const [activeStage, setActiveStage] = useState<string | null>(null);

  const params: Record<string, string> = { page: "1", limit: "100" };
  if (search.trim()) params.search = search;

  const { data, isLoading } = useGetLeadsQuery(params);
  const [deleteLead] = useDeleteLeadMutation();
  const [updateLead] = useUpdateLeadMutation();

  const leads = useMemo(() => data?.data ?? [], [data]);

  const grouped = useMemo(() => {
    const map = new Map<string, Lead[]>();
    STAGES.forEach((s) => map.set(s.id, []));
    leads.forEach((lead) => {
      const stage = STAGES.find((s) => s.statuses.includes(lead.status));
      if (stage) map.get(stage.id)?.push(lead);
    });
    return map;
  }, [leads]);

  const summary = useMemo(() => {
    const won = leads.filter((l) => l.status === "WON").length;
    const lost = leads.filter((l) => l.status === "LOST").length;
    const active = leads.length - won - lost;
    return { total: leads.length, active, won, lost };
  }, [leads]);

  const visibleStages = STAGES.filter((s) => (activeStage ? s.id === activeStage : true));

  const handleMove = async (id: string, status: string) => {
    try {
      await updateLead({ id, data: { status } as Partial<Lead> }).unwrap();
      toast.success("Stage updated");
    } catch {
      toast.error("Failed to update stage");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this lead?")) return;
    try {
      await deleteLead(id).unwrap();
      toast.success("Lead deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="CRM Pipeline"
        description="Visual pipeline of every lead across the buying journey."
        crumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "CRM Pipeline" }]}
        actions={
          <Button className="gap-1.5 bg-[#1F6FEB] hover:bg-[#1F6FEB]/90">
            <Plus size={16} /> Add Lead
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Total Leads", value: summary.total, dot: "#1F6FEB" },
          { label: "Active", value: summary.active, dot: "#49B51D" },
          { label: "Won / Booked", value: summary.won, dot: "#16A34A" },
          { label: "Lost", value: summary.lost, dot: "#EF4444" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-4 shadow-card">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.dot }} aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.label}</p>
            </div>
            <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          <Button
            variant={activeStage === null ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveStage(null)}
          >
            All
          </Button>
          {STAGES.map((s) => (
            <Button
              key={s.id}
              variant={activeStage === s.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveStage(s.id)}
              className={cn(activeStage === s.id && "bg-[#1F6FEB] hover:bg-[#1F6FEB]/90")}
            >
              <span className="mr-1.5 h-1.5 w-1.5 rounded-full" style={{ backgroundColor: activeStage === s.id ? "#fff" : s.dot }} />
              {s.label}
              <span className="ml-1 text-muted-foreground">({grouped.get(s.id)?.length ?? 0})</span>
            </Button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search leads…"
            aria-label="Search leads"
            className="h-9 pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-border bg-card p-16 text-center text-muted-foreground">Loading pipeline…</div>
      ) : leads.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-16 text-center">
          <Users size={40} className="mx-auto mb-3 text-muted-foreground/40" />
          <p className="font-medium text-foreground">No leads in your pipeline yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Add a lead to start tracking the sales journey.</p>
        </div>
      ) : (
        <div className="grid auto-cols-[280px] grid-flow-col gap-4 overflow-x-auto pb-2 lg:grid-flow-row lg:grid-cols-7 lg:overflow-visible">
          {visibleStages.map((stage) => {
            const stageLeads = grouped.get(stage.id) ?? [];
            return (
              <div key={stage.id} className="flex min-h-[360px] flex-col rounded-2xl border border-border bg-muted/30 p-3">
                <div className="mb-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: stage.dot }} aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-foreground">{stage.label}</h3>
                  </div>
                  <span className="rounded-full bg-card px-2 py-0.5 text-xs font-semibold text-muted-foreground shadow-sm">
                    {stageLeads.length}
                  </span>
                </div>
                <div className="space-y-2.5 overflow-y-auto pr-0.5">
                  {stageLeads.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
                      <Sparkles size={16} className="mx-auto mb-1.5 opacity-40" />
                      No leads
                    </div>
                  ) : (
                    stageLeads.map((lead) => (
                      <LeadCard key={lead.id} lead={lead} onMove={handleMove} onDelete={handleDelete} />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}