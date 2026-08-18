import { MapPin, Calendar, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ProjectDetailPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="h-96 bg-gray-200 rounded-xl" />

          <div>
            <Badge className="mb-2">UNDER CONSTRUCTION</Badge>
            <h1 className="text-3xl font-bold mb-2">Skyline Residences</h1>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={16} />
              Whitefield, Bangalore, Karnataka
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Total Units", value: "150" },
              { label: "Available", value: "45" },
              { label: "RERA", value: "KA-RERA-123" },
            ].map((item) => (
              <Card key={item.label} className="text-center p-3">
                <p className="text-xl font-bold text-primary">{item.value}</p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader><CardTitle>About Project</CardTitle></CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Project description with complete details about the project, amenities, specifications, and floor plans.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Location & Connectivity</CardTitle></CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center text-muted-foreground">
                Map placeholder
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24">
            <CardContent className="p-6 space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Price Range</p>
                <p className="text-2xl font-bold text-primary">₹50 L - ₹1.2 Cr</p>
              </div>
              <Button className="w-full"><Phone size={16} className="mr-2" /> Enquire Now</Button>
              <Button variant="outline" className="w-full"><MessageCircle size={16} className="mr-2" /> WhatsApp</Button>
              <div className="border-t pt-4">
                <p className="text-sm font-medium mb-2">Possession</p>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calendar size={14} /> December 2026
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
