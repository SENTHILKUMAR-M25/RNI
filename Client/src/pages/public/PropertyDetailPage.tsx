import { useParams } from "react-router-dom";
import { MapPin, BedDouble, Bath, Maximize, Calendar, Building2, Phone, MessageCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetPropertyBySlugQuery } from "@/store/api/propertyApi";
import { formatCurrency } from "@/lib/utils";

export default function PropertyDetailPage() {
  const { slug } = useParams();
  const { data, isLoading, error } = useGetPropertyBySlugQuery(slug || "");
  const property = data?.data;

  if (isLoading) return <div className="max-w-7xl mx-auto px-4 py-8 text-center text-muted-foreground">Loading property...</div>;
  if (error || !property) return <div className="max-w-7xl mx-auto px-4 py-8 text-center text-destructive">Property not found</div>;

  const pricePerSqft = property.pricePerSqFt ? Number(property.pricePerSqFt) : Math.round(Number(property.price) / property.area);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="h-96 bg-gray-200 rounded-xl flex items-center justify-center text-gray-400">
            <Building2 size={64} />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge>{property.type}</Badge>
              <Badge variant="outline">{property.listingType === "SALE" ? "For Sale" : "For Rent"}</Badge>
              {property.isFeatured && <Badge variant="default">Featured</Badge>}
            </div>
            <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={16} />
              <span>{property.address}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              ...(property.bedrooms != null ? [{ icon: BedDouble, label: `${property.bedrooms} BHK` }] : []),
              ...(property.bathrooms != null ? [{ icon: Bath, label: `${property.bathrooms} Baths` }] : []),
              { icon: Maximize, label: `${property.area} ${property.areaUnit}` },
              ...(property.facing ? [{ icon: MapPin, label: `${property.facing} Facing` }] : []),
            ].map((item) => (
              <Card key={item.label} className="text-center p-3">
                <item.icon className="mx-auto text-primary mb-1" size={20} />
                <span className="text-sm">{item.label}</span>
              </Card>
            ))}
          </div>

          {property.description && (
            <Card>
              <CardHeader><CardTitle>Description</CardTitle></CardHeader>
              <CardContent><p className="text-muted-foreground whitespace-pre-line">{property.description}</p></CardContent>
            </Card>
          )}

          {property.amenities && property.amenities.length > 0 && (
            <Card>
              <CardHeader><CardTitle>Amenities</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {property.amenities.map((a) => (
                    <div key={a.amenity.id} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      {a.amenity.name}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {property.latitude && property.longitude && (
            <Card>
              <CardHeader><CardTitle>Location</CardTitle></CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <MapPin size={32} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm">{property.locality || property.city}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {property.latitude}, {property.longitude}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader><CardTitle>Property Details</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                {property.furnishing && <div><span className="text-muted-foreground">Furnishing:</span> <span className="font-medium">{property.furnishing}</span></div>}
                {property.floorNumber && <div><span className="text-muted-foreground">Floor:</span> <span className="font-medium">{property.floorNumber} / {property.totalFloors}</span></div>}
                {property.age && <div><span className="text-muted-foreground">Age:</span> <span className="font-medium">{property.age}</span></div>}
                {property.landmark && <div><span className="text-muted-foreground">Landmark:</span> <span className="font-medium">{property.landmark}</span></div>}
                {property.pincode && <div><span className="text-muted-foreground">Pincode:</span> <span className="font-medium">{property.pincode}</span></div>}
                <div><span className="text-muted-foreground">Status:</span> <span className="font-medium">{property.status}</span></div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24">
            <CardContent className="p-6 space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Price</p>
                <p className="text-3xl font-bold text-primary">{formatCurrency(Number(property.price))}</p>
                <p className="text-sm text-muted-foreground">₹{pricePerSqft.toLocaleString("en-IN")} /sqft</p>
              </div>
              <Button className="w-full"><Phone size={16} className="mr-2" /> Enquire Now</Button>
              <Button variant="outline" className="w-full">
                <MessageCircle size={16} className="mr-2" /> WhatsApp
              </Button>
              <Button variant="outline" className="w-full">
                <Calendar size={16} className="mr-2" /> Schedule Visit
              </Button>
              {property.company && (
                <div className="border-t pt-4">
                  <p className="text-sm font-medium mb-2">Listed By</p>
                  <p className="text-sm text-muted-foreground">{property.company.name}</p>
                </div>
              )}
              {property.project && (
                <div className="border-t pt-4">
                  <p className="text-sm font-medium mb-2">Project</p>
                  <a href={`/projects/${property.project.slug}`} className="text-sm text-primary flex items-center gap-1 hover:underline">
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
