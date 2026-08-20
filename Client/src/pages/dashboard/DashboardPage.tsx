import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { Link } from "react-router-dom";
import { Building2, Users, FolderOpen, TrendingUp, PhoneCall, MapPin, ArrowRight } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from "recharts";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard, type StatCardData } from "@/components/dashboard/stat-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetPublicPropertiesQuery } from "@/store/api/propertyApi";
import { useGetLeadsQuery } from "@/store/api/leadApi";
import { useGetPublicProjectsQuery } from "@/store/api/projectApi";
import { formatCurrency, formatDate } from "@/lib/utils";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const STATUS_COLORS: Record<string, string> = {
  APPROVED: "#49B51D",
  PENDING_APPROVAL: "#F59E0B",
  DRAFT: "#94A3B8",
  REJECTED: "#EF4444",
  ACTIVE: "#1F6FEB",
  SOLD: "#F36B21",
};

export default function DashboardPage() {
  const { user } = useSelector((state: RootState) => state.auth);
  const { data: propertiesData } = useGetPublicPropertiesQuery({ page: "1", limit: "100" });
  const { data: leadsData } = useGetLeadsQuery({ page: "1", limit: "100" });
  const { data: projectsData } = useGetPublicProjectsQuery({ page: "1", limit: "100" });

  const properties = propertiesData?.data ?? [];
  const leads = leadsData?.data ?? [];

  const totalProperties = propertiesData?.meta?.total ?? 0;
  const totalLeads = leadsData?.meta?.total ?? 0;
  const totalProjects = projectsData?.meta?.total ?? 0;

  const wonLeads = leads.filter((l) => l.status === "WON").length;
  const conversionRate = totalLeads > 0 ? Math.round((wonLeads / totalLeads) * 100) : 0;

  const statCards: StatCardData[] = [
    { id: "properties", label: "Total Properties", value: String(totalProperties), change: 12.5, changeLabel: "vs last month", icon: Building2, accent: "blue" },
    { id: "leads", label: "Total Leads", value: String(totalLeads), change: 8.2, changeLabel: "vs last month", icon: Users, accent: "green" },
    { id: "projects", label: "Active Projects", value: String(totalProjects), change: 4.1, changeLabel: "vs last month", icon: FolderOpen, accent: "orange" },
    { id: "conversion", label: "Conversion Rate", value: `${conversionRate}%`, change: 1.8, changeLabel: "vs last month", icon: TrendingUp, accent: "blue" },
  ];

  const leadTrend = MONTHS.map((month, i) => {
    const count = leads.filter((l) => {
      const d = new Date(l.createdAt);
      return d.getMonth() === i && d.getFullYear() === new Date().getFullYear();
    }).length;
    return { month, leads: count };
  });

  const salesTrend = MONTHS.map((month, i) => {
    const monthProps = properties.filter((p) => {
      const d = new Date(p.createdAt);
      return d.getMonth() === i && d.getFullYear() === new Date().getFullYear();
    });
    const value = monthProps.reduce((sum, p) => sum + Number(p.price || 0), 0) / 100000;
    return { month, value: Math.round(value) };
  });

  const statusMap = new Map<string, number>();
  properties.forEach((p) => statusMap.set(p.status, (statusMap.get(p.status) ?? 0) + 1));
  const statusData = Array.from(statusMap.entries()).map(([name, value]) => ({ name, value }));

  const recentLeads = [...leads].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${user?.firstName ?? "there"}`}
        description="Here is what is happening with your real estate business today."
        crumbs={[{ label: "Dashboard" }]}
        actions={
          <Link to="/dashboard/leads">
            <Button className="gap-1.5 bg-[#1F6FEB] hover:bg-[#1F6FEB]/90">
              View Leads <ArrowRight size={15} />
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <StatCard key={card.id} card={card} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ChartCard
          title="Leads Acquisition"
          subtitle="New leads per month"
          className="lg:col-span-2"
          actions={<Badge variant="success">+8.2%</Badge>}
        >
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={leadTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="leadGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1F6FEB" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#1F6FEB" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", boxShadow: "0 10px 30px -10px rgba(0,0,0,0.2)" }}
                  formatter={(value) => [`${value} leads`, "Leads"]}
                />
                <Area type="monotone" dataKey="leads" stroke="#1F6FEB" strokeWidth={2.5} fill="url(#leadGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Average Property Value" subtitle="Listed value per month (₹ Lakh)">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", boxShadow: "0 10px 30px -10px rgba(0,0,0,0.2)" }}
                  formatter={(value) => [`₹${value}L`, "Value"]}
                />
                <Bar dataKey="value" fill="#49B51D" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ChartCard title="Property Status" subtitle="Distribution across listings">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {statusData.map((entry) => (
                    <Cell key={entry.name} fill={STATUS_COLORS[entry.name] ?? "#94A3B8"} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", boxShadow: "0 10px 30px -10px rgba(0,0,0,0.2)" }}
                  formatter={(value) => [`${value} properties`, "Count"]}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Recent Leads" subtitle="Latest enquiries captured" className="lg:col-span-2">
          <div className="divide-y divide-border">
            {recentLeads.length === 0 ? (
              <p className="py-10 text-center text-sm text-muted-foreground">No leads yet.</p>
            ) : (
              recentLeads.map((lead) => (
                <Link key={lead.id} to="/dashboard/leads" className="flex items-center gap-3 py-3 transition-colors hover:bg-muted/40">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1F6FEB]/10 text-sm font-semibold text-[#1F6FEB]">
                    {lead.name?.charAt(0)?.toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">{lead.name}</p>
                    <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                      <PhoneCall size={11} /> {lead.phone}
                      {lead.property && <span className="flex items-center gap-1"><MapPin size={11} /> {lead.property.title}</span>}
                    </p>
                  </div>
                  <div className="hidden text-right sm:block">
                    <Badge variant="outline">{lead.status?.replace(/_/g, " ")}</Badge>
                    <p className="mt-1 text-xs text-muted-foreground">{formatDate(lead.createdAt)}</p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </ChartCard>
      </div>

      <ChartCard title="Top Listings by Value" subtitle="Highest priced properties currently live">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="pb-3 font-medium">Property</th>
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 text-right font-medium">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[...properties]
                .sort((a, b) => Number(b.price || 0) - Number(a.price || 0))
                .slice(0, 5)
                .map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 pr-4">
                      <Link to={`/properties/${p.slug}`} className="font-medium text-foreground transition-colors hover:text-primary">
                        {p.title}
                      </Link>
                    </td>
                    <td className="py-3 pr-4 text-muted-foreground">{p.type}</td>
                    <td className="py-3 pr-4">
                      <Badge variant={p.status === "APPROVED" ? "success" : p.status === "PENDING_APPROVAL" ? "warning" : "outline"}>
                        {p.status?.replace(/_/g, " ")}
                      </Badge>
                    </td>
                    <td className="py-3 text-right font-semibold text-foreground">{formatCurrency(Number(p.price || 0))}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </ChartCard>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-foreground">Quick Actions</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">Common tasks across your portfolio</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/dashboard/properties"><Button variant="outline" className="gap-1.5"><Building2 size={15} /> Add Property</Button></Link>
            <Link to="/dashboard/leads"><Button variant="outline" className="gap-1.5"><Users size={15} /> Add Lead</Button></Link>
            <Link to="/dashboard/crm"><Button className="gap-1.5 bg-[#49B51D] hover:bg-[#49B51D]/90"><FolderOpen size={15} /> Open CRM Pipeline</Button></Link>
          </div>
        </div>
      </div>
    </div>
  );
}