import { Star, MapPin, Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const builders = Array.from({ length: 6 }, (_, i) => ({
  id: `${i + 1}`,
  name: `Builder Group ${i + 1}`,
  city: "Bangalore",
  projects: 10 + i * 5,
  rating: 4 + (i % 2 === 0 ? 0.5 : 0),
  isVerified: i < 4,
}));

export default function BuildersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Top Builders & Developers</h1>
        <p className="text-muted-foreground">Verified builders with proven track records</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {builders.map((b) => (
          <Card key={b.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Building2 className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{b.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin size={14} /> {b.city}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{b.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">{b.projects} Projects</span>
                {b.isVerified && <Badge variant="default" className="text-xs">Verified</Badge>}
              </div>
              <Button variant="outline" className="w-full">View Profile</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
