import { useMemo } from "react";
import { Globe, Building2, Users, Timer, TrendingUp } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, LineChart, Line, Legend, PieChart, Pie, Cell,
} from "recharts";
import { PageHeader } from "@/components/dashboard/page-header";
import { ChartCard } from "@/components/dashboard/chart-card";
import { Badge } from "@/components/ui/badge";
import { useGetLeadsQuery } from "@/store/api/leadApi";
import { useGetPublicPropertiesQuery } from "@/store/api/propertyApi";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const SOURCE_COLORS: Record<string, string> = {
  WEBSITE: "#1F6FEB",
  WALK_IN: "#49B51D",
  REFERRAL: "#F36B21",
  SOCIAL_MEDIA: "#8B5CF6",
  PHONE: "#0EA5E9",
  OLX: "#F59E0B",
  MAGICBRICKS: "#EF4444",
};

export default function AnalyticsPage() {
  const { data: leadsData } = useGetLeadsQuery({ page: "1", limit: "200" });
  const { data: propertiesData } = useGetPublicPropertiesQuery({ page: "1", limit: "200" });

  const leads = useMemo(() => leadsData?.data ?? [], [leadsData]);
  const properties = useMemo(() => propertiesData?.data ?? [], [propertiesData]);

  const monthly = useMemo(
    () =>
      MONTHS.map((month, i) => {
        const monthLeads = leads.filter((l) => {
          const d = new Date(l.createdAt);
          return d.getMonth() === i && d.getFullYear() === new Date().getFullYear();
        });
        const monthProps = properties.filter((p) => {
          const d = new Date(p.createdAt);
          return d.getMonth() === i && d.getFullYear() === new Date().getFullYear();
        });
        const won = monthLeads.filter((l) => l.status === "WON").length;
        return {
          month,
          leads: monthLeads.length,
          properties: monthProps.length,
          conversion: monthLeads.length > 0 ? Math.round((won / monthLeads.length) * 100) : 0,
        };
      }),
    [leads, properties]
  );

  const sourceMap = new Map<string, number>();
  leads.forEach((l) => sourceMap.set(l.source || "OTHER", (sourceMap.get(l.source || "OTHER") ?? 0) + 1));
  const sourceData = Array.from(sourceMap.entries()).map(([name, value]) => ({ name, value }));

  const statusMap = new Map<string, number>();
  leads.forEach((l) => statusMap.set(l.status, (statusMap.get(l.status) ?? 0) + 1));
  const funnelData = Array.from(statusMap.entries()).map(([name, value]) => ({
    name: name.replace(/_/g, " "),
    value,
  }));

  const avgBudget = leads.length > 0 ? Math.round(leads.reduce((s, l) => s + Number(l.budget || 0), 0) / leads.length) : 0;

  const stats = [
    { label: "Total Leads", value: leads.length, icon: Users, dot: "#1F6FEB" },
    { label: "Total Properties", value: properties.length, icon: Building2, dot: "#49B51D" },
    { label: "Avg. Lead Budget", value: avgBudget > 0 ? `₹${(avgBudget / 100000).toFixed(1)}L` : "—", icon: Timer, dot: "#F36B21" },
    { label: "Top Source", value: sourceData.length > 0 ? sourceData.sort((a, b) => b.value - a.value)[0]?.name ?? "—" : "—", icon: Globe, dot: "#8B5CF6" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Performance insights across your portfolio and pipeline."
        crumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Analytics" }]}
        actions={<Badge variant="outline"><TrendingUp size={13} /> Live data</Badge>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.dot }} aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.label}</p>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <p className="text-2xl font-bold tracking-tight text-foreground">{s.value}</p>
              <s.icon size={20} className="text-muted-foreground/40" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartCard title="Leads vs Properties" subtitle="Growth comparison per month" className="lg:col-span-2">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthly} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="leads" stroke="#1F6FEB" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="properties" stroke="#49B51D" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Lead Sources" subtitle="Where enquiries originate">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={sourceData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3} strokeWidth={0}>
                  {sourceData.map((entry) => (
                    <Cell key={entry.name} fill={SOURCE_COLORS[entry.name] ?? "#94A3B8"} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Pipeline Funnel" subtitle="Leads by sales stage">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ top: 0, right: 10, left: 30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} allowDecimals={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} width={90} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Bar dataKey="value" fill="#1F6FEB" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Monthly Conversion Rate" subtitle="Won / total leads per month" className="lg:col-span-2">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthly} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="convGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#49B51D" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#49B51D" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} formatter={(v) => [`${v}%`, "Conversion"]} />
                <Area type="monotone" dataKey="conversion" stroke="#49B51D" strokeWidth={2.5} fill="url(#convGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}