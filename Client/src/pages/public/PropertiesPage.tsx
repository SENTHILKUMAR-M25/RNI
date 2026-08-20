import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, MapPin, BedDouble, Bath, Maximize, ArrowRight, Building2, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { LazyImage } from "@/components/ui/lazy-image";
import { useGetPublicPropertiesQuery } from "@/store/api/propertyApi";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

const filtersFromParams = (params: URLSearchParams): Record<string, string> => {
  const filters: Record<string, string> = {};
  const keys = ["page", "limit", "search", "listingType", "type", "city", "locality", "bedrooms", "minPrice", "maxPrice", "isFeatured"];
  keys.forEach((key) => {
    const value = params.get(key);
    if (value) filters[key] = value;
  });
  return filters;
};

export default function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>(() => ({
    page: "1",
    limit: "12",
    ...filtersFromParams(searchParams),
  }));

  useEffect(() => {
    setFilters((prev) => ({ ...prev, ...filtersFromParams(searchParams) }));
  }, [searchParams]);

  const { data, isLoading, isFetching } = useGetPublicPropertiesQuery(filters);
  const properties = data?.data || [];
  const meta = data?.meta;

  const handleSearch = () => {
    const next = new URLSearchParams(searchParams);
    if (search) next.set("search", search);
    else next.delete("search");
    next.set("page", "1");
    setSearchParams(next);
  };

  const listingType = searchParams.get("listingType");

  return (
    <div className="section-shell py-10 md:py-14">
      <div className="mb-8">
        <h1 className="heading-lg mb-2">
          {listingType === "RENT" ? "Properties for Rent" : "Properties for Sale & Rent"}
        </h1>
        <p className="text-muted-foreground">
          {meta ? `${meta.total} verified properties from top builders` : "Browse verified properties"}
        </p>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[280px] flex-1">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          <Input
            placeholder="Search by location, locality, builder..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>
        <Button onClick={handleSearch} className="gap-2">
          <SlidersHorizontal size={16} /> Search
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <Skeleton className="h-52 rounded-none" />
              <CardContent className="space-y-3 p-5">
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-20 rounded-full" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-8 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : properties.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center text-muted-foreground">
            <Building2 size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium text-foreground">No properties found</p>
            <p className="mt-1 text-sm">Try adjusting your search filters</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className={cn("grid gap-6 md:grid-cols-2 lg:grid-cols-3", isFetching && "opacity-60 transition-opacity")}>
            {properties.map((p) => (
              <Card key={p.id} className="group overflow-hidden card-hover">
                <div className="relative h-52 overflow-hidden">
                  <LazyImage
                    src={p.coverImage || p.images?.[0]}
                    alt={p.title}
                    wrapperClassName="h-full w-full"
                    fallback={<Building2 size={40} className="text-primary/40" />}
                  />
                  <div className="absolute left-3 top-3 flex gap-2">
                    <Badge variant="secondary" className="bg-white/90 backdrop-blur">{p.type}</Badge>
                    <Badge variant="outline" className="bg-white/90 backdrop-blur">
                      {p.listingType === "SALE" ? "For Sale" : "For Rent"}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">{p.title}</h3>
                  <div className="mt-1.5 flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin size={14} />
                    {p.locality || p.city}, {p.city}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    {p.bedrooms != null && <span className="flex items-center gap-1"><BedDouble size={14} /> {p.bedrooms} BHK</span>}
                    {p.bathrooms != null && <span className="flex items-center gap-1"><Bath size={14} /> {p.bathrooms}</span>}
                    <span className="flex items-center gap-1"><Maximize size={14} /> {p.area} {p.areaUnit}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-primary">{formatCurrency(Number(p.price))}</span>
                    <Link to={`/properties/${p.slug}`}>
                      <Button variant="ghost" size="sm" className="group/btn">
                        View <ArrowRight size={14} className="ml-1 transition-transform group-hover/btn:translate-x-0.5" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {meta && meta.totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={page === meta.page ? "default" : "outline"}
                  size="sm"
                  className={cn(page === meta.page && "bg-gradient-to-r from-primary to-violet-600")}
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.set("page", String(page));
                    setSearchParams(next);
                  }}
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