import { Link } from "react-router-dom";
import {
  Building2, Home, Landmark, Briefcase, Building, Warehouse, TreePine, ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface Category {
  icon: LucideIcon;
  title: string;
  desc: string;
  count: string;
  type: string;
  gradient: string;
  iconBg: string;
}

const categories: Category[] = [
  {
    icon: Building2,
    title: "Apartments",
    desc: "Ready & under-construction flats",
    count: "8K+ listings",
    type: "Apartment",
    gradient: "bg-[#49B51D]",
    iconBg: "bg-[#49B51D]/10 text-[#49B51D]",
  },
  {
    icon: Home,
    title: "Villas",
    desc: "Premium independent homes",
    count: "1.2K+ listings",
    type: "Villa",
    gradient: "bg-[#1F6FEB]",
    iconBg: "bg-[#1F6FEB]/10 text-[#1F6FEB]",
  },
  {
    icon: Landmark,
    title: "Residential Plots",
    desc: "Gated community & open plots",
    count: "2.4K+ listings",
    type: "Plot",
    gradient: "bg-[#F36B21]",
    iconBg: "bg-[#F36B21]/10 text-[#F36B21]",
  },
  {
    icon: Briefcase,
    title: "Commercial",
    desc: "Shops & showrooms for business",
    count: "3K+ listings",
    type: "Commercial",
    gradient: "bg-[#49B51D]",
    iconBg: "bg-[#49B51D]/10 text-[#49B51D]",
  },
  {
    icon: Building,
    title: "Office Space",
    desc: "Managed & leased offices",
    count: "1.8K+ listings",
    type: "Office",
    gradient: "bg-[#1F6FEB]",
    iconBg: "bg-[#1F6FEB]/10 text-[#1F6FEB]",
  },
  {
    icon: Warehouse,
    title: "Warehouses",
    desc: "Industrial & logistics spaces",
    count: "900+ listings",
    type: "Warehouse",
    gradient: "bg-[#F36B21]",
    iconBg: "bg-[#F36B21]/10 text-[#F36B21]",
  },
  {
    icon: TreePine,
    title: "Farm Land",
    desc: "Agri land & farmhouses",
    count: "600+ listings",
    type: "Farm",
    gradient: "bg-[#49B51D]",
    iconBg: "bg-[#49B51D]/10 text-[#49B51D]",
  },
];

export default function PropertyCategories() {
  return (
    <section className="section-padding bg-card">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Property Categories"
          title="Find by"
          highlight="Property Type"
          subtitle="Whether you're investing, buying your dream home or leasing office space — start with the right category."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <Reveal key={cat.title} delay={(i % 4) * 80}>
              <Link
                to={`/properties?type=${encodeURIComponent(cat.type)}`}
                className="group card-hover flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card"
              >
                <div className="mb-5 flex items-start justify-between">
                  <span className={cn("flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3", cat.iconBg)}>
                    <cat.icon size={26} />
                  </span>
                  <ArrowRight
                    size={18}
                    className="text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </div>
                <h3 className="text-lg font-semibold">{cat.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{cat.desc}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-primary">{cat.count}</p>
                <span
                  className={cn(
                    "mt-5 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-full",
                    cat.gradient
                  )}
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          ))}

          <Reveal delay={(categories.length % 4) * 80}>
            <Link
              to="/properties"
              className="group card-hover flex min-h-[200px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand/30 bg-brand-soft p-6 text-center"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1F6FEB] text-white shadow-soft transition-transform duration-300 group-hover:scale-110">
                <ArrowRight size={26} />
              </span>
              <h3 className="mt-4 text-lg font-semibold">Browse Everything</h3>
              <p className="mt-1 text-sm text-muted-foreground">Explore all 20K+ verified listings</p>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}