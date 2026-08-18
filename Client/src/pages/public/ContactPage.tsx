import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Contact Us</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          {[
            { icon: Phone, title: "Phone", details: ["+91 98765 43210", "+91 98765 43211"] },
            { icon: Mail, title: "Email", details: ["info@rniplatform.com", "support@rniplatform.com"] },
            { icon: MapPin, title: "Address", details: ["123 Tech Park", "Bangalore, India 560001"] },
          ].map((item) => (
            <Card key={item.title}>
              <CardContent className="p-5 flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <item.icon className="text-primary" size={18} />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  {item.details.map((d) => (
                    <p key={d} className="text-sm text-muted-foreground">{d}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Send us a message</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="Your email" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input type="tel" placeholder="Your phone" />
              </div>
              <div className="space-y-2">
                <Label>Subject</Label>
                <Input placeholder="Subject" />
              </div>
              <div className="space-y-2">
                <Label>Message</Label>
                <Textarea placeholder="Your message" rows={5} />
              </div>
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
