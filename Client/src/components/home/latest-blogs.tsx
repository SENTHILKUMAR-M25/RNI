import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, Clock, Newspaper } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface Blog {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  gradient: string;
}

const blogs: Blog[] = [
  {
    title: "RERA 2026: What Buyers Must Check Before Signing",
    excerpt: "A practical checklist to verify RERA registration numbers and protect your investment from day one.",
    category: "RERA Guide",
    date: "Aug 12, 2026",
    readTime: "6 min read",
    gradient: "from-[#1F6FEB] to-[#49B51D]",
  },
  {
    title: "10 Smart Questions to Ask a Builder Before Buying",
    excerpt: "From possession timelines to hidden costs — the questions that separate confident buyers from regretful ones.",
    category: "Buying Guide",
    date: "Aug 5, 2026",
    readTime: "8 min read",
    gradient: "from-[#1F6FEB] to-[#49B51D]",
  },
  {
    title: "Rent vs Buy in 2026: The Numbers Say This",
    excerpt: "We crunched rental yields, EMIs and appreciation across 12 Indian cities to help you decide.",
    category: "Market Insights",
    date: "Jul 28, 2026",
    readTime: "7 min read",
    gradient: "from-[#1F6FEB] to-[#49B51D]",
  },
];

export default function LatestBlogs() {
  return (
    <section className="section-padding bg-card">
      <div className="section-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            className="mb-0 md:mb-0"
            eyebrow="Latest Blogs"
            title="Guides & Insights for"
            highlight="Smart Decisions"
            subtitle="Market reports, RERA updates and practical advice from our editorial desk."
          />
          <Reveal className="mb-12 md:mb-0">
            <Link to="/blogs">
              <Button variant="outline" className="group gap-2 font-semibold">
                View All Blogs
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {blogs.map((blog, i) => (
            <Reveal key={blog.title} delay={(i % 3) * 90}>
              <Link to="/blogs" className="group card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card">
                <div className={cn("relative h-48 overflow-hidden bg-gradient-to-br", blog.gradient)}>
                  <span className="absolute inset-0 bg-grid-slate opacity-20" aria-hidden="true" />
                  <Newspaper size={46} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/40 transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
                  <div className="absolute left-4 top-4">
                    <Badge className="bg-white/90 text-ink backdrop-blur">{blog.category}</Badge>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
                    {blog.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{blog.excerpt}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar size={13} /> {blog.date}</span>
                      <span className="flex items-center gap-1"><Clock size={13} /> {blog.readTime}</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Read More
                      <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}