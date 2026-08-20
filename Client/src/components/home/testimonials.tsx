import { useEffect, useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star, UserRound, Building2, Handshake } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
}

interface Group {
  id: string;
  label: string;
  icon: LucideIcon;
  items: Testimonial[];
}

const groups: Group[] = [
  {
    id: "BUYERS",
    label: "Buyers",
    icon: UserRound,
    items: [
      {
        quote: "RNI made my home-buying journey completely stress-free. The RERA verification and direct builder contact saved me lakhs — and I closed my dream 3BHK in Whitefield in just 6 weeks.",
        name: "Ananya Sharma",
        role: "Home Buyer",
        company: "Bengaluru",
        rating: 5,
      },
      {
        quote: "I compared 4 projects side by side with real pricing and possession dates. No fake listings, no middlemen calling me every hour. This is how real estate should work.",
        name: "Rahul Mehta",
        role: "First-time Buyer",
        company: "Pune",
        rating: 5,
      },
      {
        quote: "The verified agent I connected with through RNI helped me negotiate a great deal on a resale flat. Everything from documentation to registration was transparent.",
        name: "Sneha Iyer",
        role: "Resale Buyer",
        company: "Chennai",
        rating: 4,
      },
    ],
  },
  {
    id: "BUILDERS",
    label: "Builders",
    icon: Building2,
    items: [
      {
        quote: "We list all our projects on RNI. The quality of leads is outstanding — qualified, serious buyers who already know our RERA details. Our conversion rate doubled in a year.",
        name: "Vikram Singhania",
        role: "Director",
        company: "Skyline Builders",
        rating: 5,
      },
      {
        quote: "The CRM tools are exactly what our sales team needed. Lead tracking, follow-up reminders and analytics all in one place. RNI feels like a partner, not just a listing site.",
        name: "Meera Kulkarni",
        role: "VP Sales",
        company: "Orbit Infrastructure",
        rating: 5,
      },
      {
        quote: "As a promoter with a small team, RNI gives us the visibility of a big builder. Verified profile, honest reviews and steady enquiry flow every single week.",
        name: "Arjun Deshpande",
        role: "Founder",
        company: "Swastik Promoters",
        rating: 4,
      },
    ],
  },
  {
    id: "AGENTS",
    label: "Agents",
    icon: Handshake,
    items: [
      {
        quote: "RNI helped me grow my personal brand. Clients now find me through the platform, my verified profile speaks for itself, and I've closed 30+ deals this year.",
        name: "Farhan Khan",
        role: "Senior Agent",
        company: "Realty Point, Mumbai",
        rating: 5,
      },
      {
        quote: "The lead routing is instant and the buyer profiles are detailed. I spend less time qualifying and more time closing. My earnings are up 40% since joining.",
        name: "Priya Nair",
        role: "Independent Agent",
        company: "Bengaluru",
        rating: 5,
      },
      {
        quote: "Finally a platform that treats agents as professionals. Transparent commissions, real listings and a CRM that actually helps me follow up on time.",
        name: "Karthik Reddy",
        role: "Team Lead",
        company: "PropNest, Hyderabad",
        rating: 4,
      },
    ],
  },
];

export default function Testimonials() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [slide, setSlide] = useState(0);

  const group = groups[groupIndex]!;
  const count = group.items.length;

  const go = (next: number) => setSlide((next + count) % count);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % count);
    }, 7000);
    return () => clearInterval(timer);
  }, [count]);

  const active = group.items[slide]!;

  return (
    <section className="section-padding relative overflow-hidden bg-muted/30">
      <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-primary/10 blur-[110px]" aria-hidden="true" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by Buyers,"
          highlight="Builders & Agents"
          subtitle="Real stories from people who found their next chapter on RNI."
        />

        <Reveal>
          <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Testimonial audience">
            {groups.map((g, i) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={groupIndex === i}
                onClick={() => {
                  setGroupIndex(i);
                  setSlide(0);
                }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200",
                  groupIndex === i
                    ? "bg-primary text-white shadow-soft"
                    : "bg-card text-ink-soft shadow-card hover:bg-muted"
                )}
              >
                <g.icon size={16} />
                {g.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="relative mx-auto max-w-3xl">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-card md:p-12">
              <Quote size={72} className="absolute -top-2 right-6 text-primary/10" aria-hidden="true" />
              <div
                key={`${groupIndex}-${slide}`}
                className="animate-fade-in-up"
              >
                <div className="mb-5 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={17}
                      className={cn(i < active.rating ? "fill-amber-400 text-amber-400" : "text-border")}
                    />
                  ))}
                </div>
                <blockquote className="text-lg leading-relaxed text-ink md:text-xl">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#1F6FEB] to-[#49B51D] text-base font-bold text-white">
                    {active.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{active.name}</p>
                    <p className="text-sm text-muted-foreground">{active.role} · {active.company}</p>
                  </div>
                </figcaption>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => go(slide - 1)}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-ink-soft shadow-card transition-all hover:border-primary/40 hover:text-primary"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {group.items.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to testimonial ${i + 1}`}
                    onClick={() => go(i)}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      i === slide ? "w-7 bg-[#1F6FEB]" : "w-2 bg-border hover:bg-muted-foreground"
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(slide + 1)}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-ink-soft shadow-card transition-all hover:border-primary/40 hover:text-primary"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}