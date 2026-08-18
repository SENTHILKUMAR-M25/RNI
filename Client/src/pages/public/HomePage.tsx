import { Link } from "react-router-dom";
import { Search, Building2, Users, TrendingUp, Shield, ArrowRight, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useGetPublicPropertiesQuery } from "@/store/api/propertyApi";
import { formatCurrency } from "@/lib/utils";

const features = [
  { icon: Building2, title: "Property Listings", desc: "List and manage your properties with detailed information" },
  { icon: Users, title: "Lead Management", desc: "Track and convert leads with powerful CRM tools" },
  { icon: TrendingUp, title: "Analytics", desc: "Gain insights into your business performance" },
  { icon: Shield, title: "Secure Platform", desc: "Enterprise-grade security for your data" },
];

const stats = [
  { value: "10,000+", label: "Properties Listed" },
  { value: "500+", label: "Builders & Developers" },
  { value: "50,000+", label: "Leads Generated" },
  { value: "98%", label: "Satisfaction Rate" },
];

export default function HomePage() {
  const { data: propertiesData } = useGetPublicPropertiesQuery({ page: "1", limit: "3" });
  const featuredProperties = propertiesData?.data || [];

  return (
    <div>
      <section className="bg-gradient-to-r from-primary/90 to-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            India's Premier Real Estate SaaS Platform
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Connect builders, developers, and agents with buyers. Manage properties, leads, and grow your business.
          </p>
          <div className="max-w-xl mx-auto flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={18} />
              <Input placeholder="Search by location, property type..." className="pl-10 h-12 bg-white" />
            </div>
            <Link to="/properties">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100">Search</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose RNI Platform?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center p-6 rounded-xl border hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Properties</h2>
          {featuredProperties.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-8">
              {featuredProperties.map((p) => (
                <div key={p.id} className="bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-48 bg-gray-200 flex items-center justify-center text-gray-400">
                    <Building2 size={40} />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">{p.type}</Badge>
                      <Badge variant="outline">{p.listingType === "SALE" ? "For Sale" : "For Rent"}</Badge>
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{p.title}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                      <MapPin size={14} />
                      <span>{p.locality || p.city}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {p.bedrooms ? `${p.bedrooms} BHK` : ""} {p.area ? `• ${p.area} ${p.areaUnit}` : ""}
                      {p.bathrooms ? ` • ${p.bathrooms} Bath` : ""}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-primary">{formatCurrency(Number(p.price))}</span>
                      <Link to={`/properties/${p.slug}`}>
                        <Button variant="ghost" size="sm">
                          View Details <ArrowRight size={14} className="ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">Loading properties...</div>
          )}
          <div className="text-center mt-8">
            <Link to="/properties">
              <Button variant="outline" size="lg">
                View All Properties <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Grow Your Real Estate Business?</h2>
          <p className="text-lg opacity-90 mb-8">Join thousands of builders, developers, and agents on RNI Platform</p>
          <div className="flex justify-center gap-4">
            <Link to="/register">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100">Get Started Free</Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Phone size={16} className="mr-2" /> Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
