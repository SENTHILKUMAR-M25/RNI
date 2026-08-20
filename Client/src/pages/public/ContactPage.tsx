import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { PageHeader } from "@/components/page-header";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Let's Talk Real Estate"
        subtitle="Questions about a project, listing or partnership? Our team is ready to help."
      />

      <section className="section-padding bg-background">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-5">
              {[
                { icon: Phone, title: "Phone", details: ["+91 98765 43210", "+91 98765 43211"] },
                { icon: Mail, title: "Email", details: ["info@rniplatform.com", "support@rniplatform.com"] },
                { icon: MapPin, title: "Address", details: ["123 Tech Park", "Bangalore, India 560001"] },
              ].map((item) => (
                <Card key={item.title} className="card-hover rounded-2xl border-border shadow-card">
                  <CardContent className="flex items-start gap-4 p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1F6FEB] to-[#49B51D] text-white shadow-soft">
                      <item.icon size={18} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-ink dark:text-white">{item.title}</h3>
                      {item.details.map((d) => (
                        <p key={d} className="mt-0.5 text-sm text-muted-foreground">{d}</p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="rounded-2xl border-border shadow-card lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-ink dark:text-white">Send us a message</CardTitle>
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
                  <Button type="submit" className="w-full gap-2 bg-[#1F6FEB] font-semibold shadow-soft hover:bg-[#1F6FEB]/90 sm:w-auto">
                    <Send size={16} /> Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}