import { useState } from "react";
import { Search, MapPin, BedDouble, Bath, Maximize, ArrowRight, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetPublicPropertiesQuery } from "@/store/api/propertyApi";
import { formatCurrency } from "@/lib/utils";

export default function PropertiesPage() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({ page: "1", limit: "12" });

  const { data, isLoading } = useGetPublicPropertiesQuery(filters);
  const properties = data?.data || [];
  const meta = data?.meta;

  const handleSearch = () => {
    setFilters((prev) => ({ ...prev, search, page: "1" }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Properties for Sale & Rent</h1>
        <p className="text-muted-foreground">
          {meta ? `${meta.total} verified properties from top builders` : "Browse verified properties"}
        </p>
      </div>

      <div className="flex gap-3 mb-8 flex-wrap">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          <Input
            placeholder="Search by location, builder..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>
        <Button onClick={handleSearch}>Search</Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading properties...</div>
      ) : properties.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center text-muted-foreground">
            <Building2 size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg">No properties found</p>
            <p className="text-sm mt-1">Try adjusting your search filters</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((p) => (
              <Card key={p.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gray-200 flex items-center justify-center text-gray-400">
                  <Building2 size={36} />
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">{p.type}</Badge>
                    <Badge variant="outline">{p.listingType === "SALE" ? "For Sale" : "For Rent"}</Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{p.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                    <MapPin size={14} />
                    {p.locality || p.city}, {p.city}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    {p.bedrooms != null && <span className="flex items-center gap-1"><BedDouble size={14} /> {p.bedrooms} BHK</span>}
                    {p.bathrooms != null && <span className="flex items-center gap-1"><Bath size={14} /> {p.bathrooms}</span>}
                    <span className="flex items-center gap-1"><Maximize size={14} /> {p.area} {p.areaUnit}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-primary">{formatCurrency(Number(p.price))}</span>
                    <Link to={`/properties/${p.slug}`}>
                      <Button variant="ghost" size="sm">
                        View <ArrowRight size={14} className="ml-1" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {meta && meta.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={page === meta.page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilters((prev) => ({ ...prev, page: String(page) }))}
                >
                  {page}
                </Button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
