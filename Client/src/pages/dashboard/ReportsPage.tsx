import { useMemo } from "react";
import { FileText, Download, CalendarRange } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { ChartCard } from "@/components/dashboard/chart-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useGetLeadsQuery } from "@/store/api/leadApi";
import { useGetPublicPropertiesQuery } from "@/store/api/propertyApi";
import { useGetPublicProjectsQuery } from "@/store/api/projectApi";
import { formatCurrency } from "@/lib/utils";

function downloadCSV(filename: string, headers: string[], rows: (string | number)[][]) {
  const csv = [headers, ...rows]
    .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ReportsPage() {
  const { data: leadsData } = useGetLeadsQuery({ page: "1", limit: "500" });
  const { data: propertiesData } = useGetPublicPropertiesQuery({ page: "1", limit: "500" });
  const { data: projectsData } = useGetPublicProjectsQuery({ page: "1", limit: "500" });

  const leads = useMemo(() => leadsData?.data ?? [], [leadsData]);
  const properties = useMemo(() => propertiesData?.data ?? [], [propertiesData]);
  const projects = useMemo(() => projectsData?.data ?? [], [projectsData]);
  const today = new Date().toISOString().slice(0, 10);

  const wonValue = useMemo(() => {
    const wonIds = new Set(leads.filter((l) => l.status === "WON").map((l) => l.property?.id).filter(Boolean));
    return properties.filter((p) => wonIds.has(p.id)).reduce((s, p) => s + Number(p.price || 0), 0);
  }, [leads, properties]);

  const avgBudget = leads.length > 0 ? Math.round(leads.reduce((s, l) => s + Number(l.budget || 0), 0) / leads.length) : 0;
  const totalValue = properties.reduce((s, p) => s + Number(p.price || 0), 0);

  const reports = [
    {
      name: "Pipeline Summary",
      description: "Leads grouped by stage with conversion metrics",
      metric: `${leads.length} leads`,
      period: "This month",
      action: () =>
        downloadCSV(
          `rni-pipeline-${today}.csv`,
          ["Stage", "Count"],
          Object.entries(
            leads.reduce<Record<string, number>>((acc, l) => {
              acc[l.status] = (acc[l.status] ?? 0) + 1;
              return acc;
            }, {})
          )
        ),
    },
    {
      name: "Portfolio Valuation",
      description: "Total listed value of all active properties",
      metric: formatCurrency(totalValue),
      period: "Live",
      action: () =>
        downloadCSV(
          `rni-valuation-${today}.csv`,
          ["Title", "Type", "City", "Price"],
          properties.map((p) => [p.title, p.type || "", p.city, Number(p.price || 0)])
        ),
    },
    {
      name: "Lead Source Breakdown",
      description: "Enquiries grouped by acquisition channel",
      metric: `${new Set(leads.map((l) => l.source)).size} sources`,
      period: "All time",
      action: () =>
        downloadCSV(
          `rni-sources-${today}.csv`,
          ["Source", "Count"],
          Object.entries(
            leads.reduce<Record<string, number>>((acc, l) => {
              const s = l.source || "OTHER";
              acc[s] = (acc[s] ?? 0) + 1;
              return acc;
            }, {})
          )
        ),
    },
    {
      name: "Project Portfolio",
      description: "All developer projects and their status",
      metric: `${projects.length} projects`,
      period: "Live",
      action: () =>
        downloadCSV(
          `rni-projects-${today}.csv`,
          ["Name", "City", "Status", "Units", "Min Price", "Max Price"],
          projects.map((p) => [
            p.name,
            p.city,
            p.status || "",
            p.totalUnits ?? "",
            p.minPrice ?? "",
            p.maxPrice ?? "",
          ])
        ),
    },
  ];

  const keyMetrics = [
    { label: "Total Portfolio Value", value: formatCurrency(totalValue), dot: "#1F6FEB" },
    { label: "Estimated Booked Value", value: formatCurrency(wonValue), dot: "#49B51D" },
    { label: "Average Lead Budget", value: avgBudget > 0 ? `₹${(avgBudget / 100000).toFixed(1)} Lakh` : "—", dot: "#F36B21" },
    { label: "Avg. Property Price", value: properties.length > 0 ? formatCurrency(totalValue / properties.length) : "—", dot: "#8B5CF6" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Generate and download business intelligence reports."
        crumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Reports" }]}
        actions={
          <Button className="gap-1.5 bg-[#1F6FEB] hover:bg-[#1F6FEB]/90">
            <FileText size={16} /> Generate Report
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {keyMetrics.map((m) => (
          <div key={m.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: m.dot }} aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{m.label}</p>
            </div>
            <p className="mt-2 text-xl font-bold tracking-tight text-foreground">{m.value}</p>
          </div>
        ))}
      </div>

      <ChartCard title="Available Reports" subtitle="Pre-built reports ready to export" className="p-0">
        <div className="divide-y divide-border">
          {reports.map((report) => (
            <div key={report.name} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1F6FEB]/10 text-[#1F6FEB]">
                  <FileText size={18} />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-foreground">{report.name}</h3>
                    <Badge variant="outline">{report.metric}</Badge>
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground">{report.description}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <CalendarRange size={11} /> {report.period}
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="shrink-0 gap-1.5" onClick={report.action}>
                <Download size={14} /> Export CSV
              </Button>
            </div>
          ))}
        </div>
      </ChartCard>
    </div>
  );
}