import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, Building2, Wallet, BedDouble, HardHat, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const tabs = [
  { id: "BUY", label: "Buy", listingType: "SALE" },
  { id: "RENT", label: "Rent", listingType: "RENT" },
  { id: "COMMERCIAL", label: "Commercial", listingType: "SALE" },
  { id: "RESIDENTIAL", label: "Residential", listingType: "SALE" },
];

const propertyTypes = [
  "Apartment",
  "Independent House",
  "Villa",
  "Plot",
  "Office Space",
  "Shop",
  "Warehouse",
  "Farm Land",
];

const budgetRanges = [
  { label: "Under ₹30 Lakh", min: "0", max: "3000000" },
  { label: "₹30 Lakh – ₹50 Lakh", min: "3000000", max: "5000000" },
  { label: "₹50 Lakh – ₹75 Lakh", min: "5000000", max: "7500000" },
  { label: "₹75 Lakh – ₹1 Cr", min: "7500000", max: "10000000" },
  { label: "₹1 Cr – ₹2 Cr", min: "10000000", max: "20000000" },
  { label: "Above ₹2 Cr", min: "20000000", max: "" },
];

const bhkOptions = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "5+ BHK"];

const selectClass =
  "h-12 w-full appearance-none rounded-xl border border-input bg-background pl-10 pr-9 text-sm text-foreground shadow-soft outline-none transition focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60";

function Field({
  icon: Icon,
  label,
  value,
  onChange,
  options,
  placeholder,
  ariaLabel,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options?: string[];
  placeholder: string;
  ariaLabel: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <div className="relative">
        <Icon size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1F6FEB]" />
        {options ? (
          <>
            <select
              className={selectClass}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              aria-label={ariaLabel}
            >
              <option value="">{placeholder}</option>
              {options.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </>
        ) : (
          <input
            type="text"
            className={selectClass}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            aria-label={ariaLabel}
          />
        )}
      </div>
    </label>
  );
}

export default function PropertySearch() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("BUY");
  const [city, setCity] = useState("");
  const [locality, setLocality] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [budget, setBudget] = useState("");
  const [bhk, setBhk] = useState("");
  const [builder, setBuilder] = useState("");

  const activeTab = tabs.find((t) => t.id === tab)!;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("listingType", activeTab.listingType);
    if (tab === "COMMERCIAL") params.set("type", "Commercial");
    if (tab === "RESIDENTIAL") params.set("type", "Residential");
    if (city) params.set("city", city);
    if (locality) params.set("locality", locality);
    if (propertyType) params.set("type", propertyType);
    const range = budgetRanges.find((r) => r.label === budget);
    if (range) {
      if (range.min) params.set("minPrice", range.min);
      if (range.max) params.set("maxPrice", range.max);
    }
    if (bhk) params.set("bedrooms", bhk.replace(" BHK", "").replace("+", ""));
    if (builder) params.set("search", builder);
    navigate(`/properties?${params.toString()}`);
  };

  const reset = () => {
    setCity("");
    setLocality("");
    setPropertyType("");
    setBudget("");
    setBhk("");
    setBuilder("");
  };

  const hasFilters = Boolean(city || locality || propertyType || budget || bhk || builder);

  return (
    <section className="relative z-20 -mt-16 pb-4" aria-label="Property search">
      <div className="section-shell">
        <form
          onSubmit={submit}
          className="rounded-2xl border border-border bg-card/95 p-4 shadow-lift backdrop-blur-xl sm:p-5"
        >
          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                  tab === t.id
                    ? "bg-[#1F6FEB] text-white shadow-soft"
                    : "bg-muted text-muted-foreground hover:bg-secondary"
                )}
                aria-pressed={tab === t.id}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <Field icon={MapPin} label="City" value={city} onChange={setCity} placeholder="Select city" ariaLabel="City" options={[
              "Mumbai", "Delhi NCR", "Bengaluru", "Hyderabad", "Chennai", "Pune", "Kolkata", "Ahmedabad",
            ]} />
            <Field icon={MapPin} label="Locality" value={locality} onChange={setLocality} placeholder="Enter locality" ariaLabel="Locality" />
            <Field icon={Building2} label="Property Type" value={propertyType} onChange={setPropertyType} placeholder="Select type" ariaLabel="Property type" options={propertyTypes} />
            <Field icon={Wallet} label="Budget" value={budget} onChange={setBudget} placeholder="Select budget" ariaLabel="Budget" options={budgetRanges.map((r) => r.label)} />
            <Field icon={BedDouble} label="BHK" value={bhk} onChange={setBhk} placeholder="Select BHK" ariaLabel="BHK" options={bhkOptions} />
            <Field icon={HardHat} label="Builder" value={builder} onChange={setBuilder} placeholder="Search builder" ariaLabel="Builder" />
          </div>

          <div className="mt-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" size="lg" className="gap-2 bg-[#1F6FEB] font-medium shadow-soft hover:bg-[#1F6FEB]/90">
              <Search size={18} />
              Search Properties
            </Button>
            {hasFilters && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-destructive"
              >
                <X size={15} /> Clear filters
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}