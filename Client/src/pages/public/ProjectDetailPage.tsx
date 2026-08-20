import { MapPin, Calendar, Phone, MessageCircle, Building2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ProjectDetailPage() {
  return (
    <div className="section-shell py-10 md:py-14">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="relative h-96 overflow-hidden rounded-2xl bg-gradient-to-br from-[#1F6FEB] via-[#1F6FEB]/90 to-[#49B51D] shadow-card">
            <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-20" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-[80px]" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[#49B51D]/40 blur-[80px]" aria-hidden="true" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Building2 size={72} className="text-white/40" />
            </div>
            <div className="absolute left-5 top-5">
              <Badge variant="warning">UNDER CONSTRUCTION</Badge>
            </div>
          </div>

          <div>
            <h1 className="heading-lg mb-2 text-ink dark:text-white">Skyline Residences</h1>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={16} className="text-[#49B51D]" />
              Whitefield, Bangalore, Karnataka
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Total Units", value: "150" },
              { label: "Available", value: "45" },
              { label: "RERA", value: "KA-RERA-123" },
            ].map((item) => (
              <Card key={item.label} className="rounded-2xl border-border p-3 text-center shadow-card">
                <p className="flex items-center justify-center gap-1.5 text-xl font-bold text-[#1F6FEB]">
                  <CheckCircle2 size={16} className="text-[#49B51D]" />
                  {item.value}
                </p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </Card>
            ))}
          </div>

          <Card className="rounded-2xl border-border shadow-card">
            <CardHeader><CardTitle className="text-ink dark:text-white">About Project</CardTitle></CardHeader>
            <CardContent>
              <p className="leading-relaxed text-muted-foreground">
                Project description with complete details about the project, amenities, specifications, and floor plans.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border shadow-card">
            <CardHeader><CardTitle className="text-ink dark:text-white">Location &amp; Connectivity</CardTitle></CardHeader>
            <CardContent>
              <div className="flex h-64 items-center justify-center rounded-xl bg-gradient-to-br from-[#1F6FEB]/10 to-[#49B51D]/10 text-muted-foreground">
                <div className="text-center">
                  <MapPin size={32} className="mx-auto mb-2 text-[#1F6FEB]/60" />
                  Map placeholder
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24 rounded-2xl border-border shadow-card">
            <CardContent className="space-y-4 p-6">
              <div>
                <p className="text-sm text-muted-foreground">Price Range</p>
                <p className="mt-1 text-2xl font-bold text-[#1F6FEB]">₹50 L - ₹1.2 Cr</p>
              </div>
              <Button className="w-full gap-2 bg-[#1F6FEB] font-semibold shadow-soft hover:bg-[#1F6FEB]/90"><Phone size={16} /> Enquire Now</Button>
              <Button variant="outline" className="w-full gap-2 border-[#49B51D]/40 font-semibold text-[#49B51D] hover:bg-brand-soft"><MessageCircle size={16} /> WhatsApp</Button>
              <div className="border-t border-border pt-4">
                <p className="mb-2 text-sm font-medium text-ink dark:text-white">Possession</p>
                <p className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar size={14} className="text-[#1F6FEB]" /> December 2026
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}