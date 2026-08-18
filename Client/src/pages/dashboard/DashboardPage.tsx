import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, FolderOpen, Users, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useGetPublicPropertiesQuery } from "@/store/api/propertyApi";
import { useGetLeadsQuery } from "@/store/api/leadApi";

export default function DashboardPage() {
  const { user } = useSelector((state: RootState) => state.auth);
  const { data: propertiesData } = useGetPublicPropertiesQuery({ page: "1", limit: "1" });
  const { data: leadsData } = useGetLeadsQuery({ page: "1", limit: "1" });

  const totalProperties = propertiesData?.meta?.total || 0;
  const totalLeads = leadsData?.meta?.total || 0;

  const statCards = [
    { title: "Properties", value: totalProperties, icon: Building2, link: "/dashboard/properties", color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Leads", value: totalLeads, icon: Users, link: "/dashboard/leads", color: "text-orange-600", bg: "bg-orange-50" },
    { title: "Projects", value: "—", icon: FolderOpen, link: "/dashboard/projects", color: "text-green-600", bg: "bg-green-50" },
    { title: "Conversion", value: "0%", icon: TrendingUp, link: "/dashboard", color: "text-purple-600", bg: "bg-purple-50" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {user?.firstName}</h1>
        <p className="text-muted-foreground">Here&apos;s an overview of your account</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Link key={stat.title} to={stat.link}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={stat.color} size={20} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 size={18} /> Recent Properties
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">View all properties in the properties section.</p>
            <Link to="/dashboard/properties" className="text-sm text-primary hover:underline mt-2 inline-block">
              Manage Properties →
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users size={18} /> Recent Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">Track and manage your leads efficiently.</p>
            <Link to="/dashboard/leads" className="text-sm text-primary hover:underline mt-2 inline-block">
              View Leads →
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
