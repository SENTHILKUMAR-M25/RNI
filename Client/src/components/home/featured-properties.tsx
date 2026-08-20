import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2, MapPin, BedDouble, Bath, Maximize, Heart, Scale,
  ChevronLeft, ChevronRight, BadgeCheck, Phone, ArrowRight, Star,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Skeleton } from "@/components/ui/skeleton";
import { LazyImage } from "@/components/ui/lazy-image";
import { Reveal } from "@/components/ui/reveal";
import { useGetPublicPropertiesQuery } from "@/store/api/propertyApi";
import { formatCurrency } from "@/lib/utils";
import type { Property } from "@/types";

function PropertyGallery({ property }: { property: Property }) {
  const images = [property.coverImage, ...(property.images || [])].filter(Boolean) as string[];
  const [index, setIndex] = useState(0);

  if (images.length === 0) {
    return (
      <LazyImage
        src={null}
        alt={property.title}
        wrapperClassName="h-full w-full"
        fallback={<Building2 size={44} className="text-primary/40" />}
      />
    );
  }

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <div className="group/image relative h-full w-full">
      <LazyImage
        src={images[index]}
        alt={`${property.title} — image ${index + 1}`}
        wrapperClassName="h-full w-full"
        skeletonClassName="rounded-none"
      />
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur transition-all duration-200 hover:bg-black/70 focus-visible:opacity-100 group-hover/image:opacity-100"
          >
            <ChevronLeft size={17} />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur transition-all duration-200 hover:bg-black/70 focus-visible:opacity-100 group-hover/image:opacity-100"
          >
            <ChevronRight size={17} />
          </button>
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to image ${i + 1}`}
                onClick={(e) => { e.stopPropagation(); setIndex(i); }}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-200",
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/60 hover:bg-white/90"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function PropertyCard({ property, index }: { property: Property; index: number }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [compared, setCompared] = useState(false);

  const amenities = (property.amenities || []).slice(0, 3).map((a) => a.amenity.name);

  return (
    <Reveal delay={(index % 3) * 100}>
      <article className="group card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        <div className="relative h-56 overflow-hidden">
          <PropertyGallery property={property} />

          <div className="absolute left-3 top-3 flex flex-col gap-2">
            <Badge variant="secondary" className="bg-white/90 backdrop-blur">{property.type}</Badge>
            <Badge className="bg-[#49B51D] text-white shadow-soft">
              {property.listingType === "SALE" ? "For Sale" : "For Rent"}
            </Badge>
          </div>

          <div className="absolute right-3 top-3 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setWishlisted((v) => !v)}
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wishlisted}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-all duration-200 hover:scale-110",
                wishlisted ? "bg-rose-500 text-white shadow-lift" : "bg-white/85 text-ink-soft hover:bg-white"
              )}
            >
              <Heart size={16} className={wishlisted ? "fill-white" : ""} />
            </button>
            <button
              type="button"
              onClick={() => setCompared((v) => !v)}
              aria-label={compared ? "Remove from comparison" : "Add to comparison"}
              aria-pressed={compared}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-all duration-200 hover:scale-110",
                compared ? "bg-primary text-white shadow-lift" : "bg-white/85 text-ink-soft hover:bg-white"
              )}
            >
              <Scale size={16} />
            </button>
          </div>

          {property.company?.name && (
            <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/90 px-3 py-1.5 backdrop-blur">
              <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg bg-[#1F6FEB]/10">
                {property.company.logo ? (
                  <img src={property.company.logo} alt="" className="h-full w-full object-contain" loading="lazy" />
                ) : (
                  <Building2 size={15} className="text-primary" />
                )}
              </span>
              <span className="text-xs font-semibold text-ink">{property.company.name}</span>
              <BadgeCheck size={15} className="text-emerald-500" />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
              <Link to={`/properties/${property.slug}`} className="focus-visible:outline-none">{property.title}</Link>
            </h3>
            {property.isFeatured && (
              <span className="mt-1 flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-600">
                <Star size={11} className="fill-amber-500 text-amber-500" /> Featured
              </span>
            )}
          </div>
          <div className="mt-1.5 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin size={14} className="shrink-0" />
            <span>{[property.locality, property.city].filter(Boolean).join(", ")}</span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-muted/40 p-3 text-center">
            {property.bedrooms != null && (
              <div className="flex flex-col items-center gap-0.5">
                <BedDouble size={16} className="text-primary" />
                <span className="text-sm font-semibold text-ink">{property.bedrooms} BHK</span>
              </div>
            )}
            <div className="flex flex-col items-center gap-0.5">
              <Maximize size={16} className="text-primary" />
              <span className="text-sm font-semibold text-ink">{property.area} {property.areaUnit}</span>
            </div>
            {property.bathrooms != null && (
              <div className="flex flex-col items-center gap-0.5">
                <Bath size={16} className="text-primary" />
                <span className="text-sm font-semibold text-ink">{property.bathrooms} Bath</span>
              </div>
            )}
          </div>

          {amenities.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {amenities.map((name) => (
                <span key={name} className="rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-ink-soft">
                  {name}
                </span>
              ))}
            </div>
          )}

          <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
            <div>
              <p className="text-lg font-bold text-primary">
                {formatCurrency(Number(property.price))}
              </p>
              {property.pricePerSqFt ? (
                <p className="text-[11px] text-muted-foreground">₹{Math.round(property.pricePerSqFt)}/sq.ft</p>
              ) : null}
            </div>
            <div className="flex gap-2">
              <Link to={`/properties/${property.slug}`}>
                <Button size="sm" variant="outline" className="gap-1.5 group/btn">
                  <Phone size={14} />
                  Contact
                </Button>
              </Link>
              <Link to={`/properties/${property.slug}`}>
                <Button size="sm" className="gap-1.5 group/btn">
                  View
                  <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-0.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function FeaturedProperties() {
  const { data, isLoading } = useGetPublicPropertiesQuery({ page: "1", limit: "6", isFeatured: "true" });
  const properties = data?.data || [];

  return (
    <section className="section-padding bg-background">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Featured Properties"
          title="Handpicked Properties"
          highlight="For You"
          subtitle="Verified listings with transparent pricing, real photos and direct builder connection."
        />

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-border bg-card">
                <Skeleton className="h-56 rounded-none" />
                <div className="space-y-3 p-5">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-16 w-full rounded-xl" />
                  <Skeleton className="h-9 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        )}

        <Reveal className="mt-12 text-center">
          <Link to="/properties">
            <Button variant="outline" size="lg" className="group gap-2 font-semibold">
              View All Properties
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}