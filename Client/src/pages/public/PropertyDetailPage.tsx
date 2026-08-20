import { useParams } from "react-router-dom";
import { MapPin, BedDouble, Bath, Maximize, Calendar, Building2, Phone, MessageCircle, ExternalLink, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetPropertyBySlugQuery } from "@/store/api/propertyApi";
import { formatCurrency } from "@/lib/utils";

export default function PropertyDetailPage() {
  const { slug } = useParams();
  const { data, isLoading, error } = useGetPropertyBySlugQuery(slug || "");
  const property = data?.data;

  if (isLoading) return <div className="section-shell py-10 text-center text-muted-foreground">Loading property...</div>;
  if (error || !property) return <div className="section-shell py-10 text-center text-destructive">Property not found</div>;

  const pricePerSqft = property.pricePerSqFt ? Number(property.pricePerSqFt) : Math.round(Number(property.price) / property.area);

  return (
    <div className="section-shell py-10 md:py-14">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="relative flex h-96 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#1F6FEB] via-[#1F6FEB]/90 to-[#49B51D] shadow-card">
            <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-20" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-[80px]" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[#49B51D]/40 blur-[80px]" aria-hidden="true" />
            <Building2 size={72} className="text-white/40" />
          </div>

          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge variant="info">{property.type}</Badge>
              <Badge variant="outline">{property.listingType === "SALE" ? "For Sale" : "For Rent"}</Badge>
              {property.isFeatured && <Badge variant="orange">Featured</Badge>}
            </div>
            <h1 className="heading-lg mb-2 text-ink dark:text-white">{property.title}</h1>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={16} className="text-[#49B51D]" />
              <span>{property.address}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              ...(property.bedrooms != null ? [{ icon: BedDouble, label: `${property.bedrooms} BHK` }] : []),
              ...(property.bathrooms != null ? [{ icon: Bath, label: `${property.bathrooms} Baths` }] : []),
              { icon: Maximize, label: `${property.area} ${property.areaUnit}` },
              ...(property.facing ? [{ icon: MapPin, label: `${property.facing} Facing` }] : []),
            ].map((item) => (
              <Card key={item.label} className="rounded-2xl border-border p-3 text-center shadow-card">
                <item.icon className="mx-auto mb-1 text-[#1F6FEB]" size={20} />
                <span className="text-sm font-medium text-ink dark:text-white">{item.label}</span>
              </Card>
            ))}
          </div>

          {property.description && (
            <Card className="rounded-2xl border-border shadow-card">
              <CardHeader><CardTitle className="text-ink dark:text-white">Description</CardTitle></CardHeader>
              <CardContent><p className="whitespace-pre-line leading-relaxed text-muted-foreground">{property.description}</p></CardContent>
            </Card>
          )}

          {property.amenities && property.amenities.length > 0 && (
            <Card className="rounded-2xl border-border shadow-card">
              <CardHeader><CardTitle className="text-ink dark:text-white">Amenities</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
                  {property.amenities.map((a) => (
                    <div key={a.amenity.id} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#49B51D]/10">
                        <CheckCircle2 size={13} className="text-[#49B51D]" />
                      </span>
                      {a.amenity.name}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {property.latitude && property.longitude && (
            <Card className="rounded-2xl border-border shadow-card">
              <CardHeader><CardTitle className="text-ink dark:text-white">Location</CardTitle></CardHeader>
              <CardContent>
                <div className="flex h-64 items-center justify-center rounded-xl bg-gradient-to-br from-[#1F6FEB]/10 to-[#49B51D]/10 text-muted-foreground">
                  <div className="text-center">
                    <MapPin size={32} className="mx-auto mb-2 text-[#1F6FEB]/60" />
                    <p className="text-sm">{property.locality || property.city}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {property.latitude}, {property.longitude}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="rounded-2xl border-border shadow-card">
            <CardHeader><CardTitle className="text-ink dark:text-white">Property Details</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-3">
                {property.furnishing && <div><span className="text-muted-foreground">Furnishing:</span> <span className="font-medium text-ink dark:text-white">{property.furnishing}</span></div>}
                {property.floorNumber && <div><span className="text-muted-foreground">Floor:</span> <span className="font-medium text-ink dark:text-white">{property.floorNumber} / {property.totalFloors}</span></div>}
                {property.age && <div><span className="text-muted-foreground">Age:</span> <span className="font-medium text-ink dark:text-white">{property.age}</span></div>}
                {property.landmark && <div><span className="text-muted-foreground">Landmark:</span> <span className="font-medium text-ink dark:text-white">{property.landmark}</span></div>}
                {property.pincode && <div><span className="text-muted-foreground">Pincode:</span> <span className="font-medium text-ink dark:text-white">{property.pincode}</span></div>}
                <div><span className="text-muted-foreground">Status:</span> <span className="font-medium text-ink dark:text-white">{property.status}</span></div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24 rounded-2xl border-border shadow-card">
            <CardContent className="space-y-4 p-6">
              <div>
                <p className="text-sm text-muted-foreground">Price</p>
                <p className="mt-1 text-3xl font-bold text-[#1F6FEB]">{formatCurrency(Number(property.price))}</p>
                <p className="text-sm text-muted-foreground">₹{pricePerSqft.toLocaleString("en-IN")} /sqft</p>
              </div>
              <Button className="w-full gap-2 bg-[#1F6FEB] font-semibold shadow-soft hover:bg-[#1F6FEB]/90"><Phone size={16} /> Enquire Now</Button>
              <Button variant="outline" className="w-full gap-2 border-[#49B51D]/40 font-semibold text-[#49B51D] hover:bg-brand-soft">
                <MessageCircle size={16} /> WhatsApp
              </Button>
              <Button variant="outline" className="w-full gap-2 font-semibold">
                <Calendar size={16} /> Schedule Visit
              </Button>
              {property.company && (
                <div className="border-t border-border pt-4">
                  <p className="mb-2 text-sm font-medium text-ink dark:text-white">Listed By</p>
                  <p className="text-sm text-muted-foreground">{property.company.name}</p>
                </div>
              )}
              {property.project && (
                <div className="border-t border-border pt-4">
                  <p className="mb-2 text-sm font-medium text-ink dark:text-white">Project</p>
                  <a href={`/projects/${property.project.slug}`} className="flex items-center gap-1 text-sm font-semibold text-[#1F6FEB] hover:underline">
                    {property.project.name} <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}