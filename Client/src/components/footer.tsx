import { Link } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin,
  ArrowUpRight, ShieldCheck, Heart, Send,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Builders", href: "/builders" },
      { label: "Developers", href: "/developers" },
      { label: "Agents", href: "/agents" },
      { label: "Careers", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Buy Properties", href: "/properties?listingType=SALE" },
      { label: "Rent Properties", href: "/properties?listingType=RENT" },
      { label: "Explore Projects", href: "/projects" },
      { label: "Post Property", href: "/register" },
      { label: "Lead Management", href: "/register" },
      { label: "CRM Integration", href: "/register" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blogs", href: "/blogs" },
      { label: "Property Guides", href: "/blogs" },
      { label: "RERA Info", href: "/blogs" },
      { label: "Market Reports", href: "/blogs" },
      { label: "Help Center", href: "/contact" },
      { label: "FAQs", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/about" },
      { label: "Terms of Service", href: "/about" },
      { label: "Refund Policy", href: "/about" },
      { label: "RERA Compliance", href: "/about" },
      { label: "Cookies", href: "/about" },
    ],
  },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }
    toast.success("Subscribed! Stay tuned for updates.");
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full bg-[#49B51D]/20 blur-[120px]" aria-hidden="true" />

      <div className="section-shell relative pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-6 lg:gap-8">
          <div className="lg:col-span-2">
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              India&apos;s trusted platform connecting verified builders, developers, promoters
              and real estate agents with serious buyers — powered by RERA-focused, secure
              and CRM-enabled tools.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a href="tel:+919876543210" className="flex items-center gap-2.5 transition-colors hover:text-white">
                <Phone size={15} className="text-[#49B51D]" /> +91 98765 43210
              </a>
              <a href="mailto:info@rniplatform.com" className="flex items-center gap-2.5 transition-colors hover:text-white">
                <Mail size={15} className="text-[#49B51D]" /> info@rniplatform.com
              </a>
              <p className="flex items-center gap-2.5">
                <MapPin size={15} className="text-[#49B51D]" /> Bengaluru, Karnataka, India
              </p>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">{col.title}</h4>
              <ul className="mt-5 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight size={13} className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur md:grid-cols-2 md:items-center md:p-8">
          <div>
            <h4 className="flex items-center gap-2 text-base font-semibold text-white">
              <Mail size={17} className="text-[#49B51D]" /> Subscribe to our newsletter
            </h4>
            <p className="mt-1.5 text-sm text-slate-400">
              Get the latest listings, market insights and RERA updates in your inbox.
            </p>
          </div>
          <form onSubmit={subscribe} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              aria-label="Email address"
              className="h-11 w-full rounded-xl border border-white/15 bg-slate-900/70 px-4 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-[#49B51D]/60 focus:ring-2 focus:ring-[#49B51D]/30"
            />
            <Button type="submit" size="lg" className="shrink-0 gap-1.5 bg-[#1F6FEB] font-medium hover:bg-[#1F6FEB]/90">
              <Send size={15} /> Subscribe
            </Button>
          </form>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 py-8 md:flex-row">
          <p className="flex items-center gap-1.5 text-center text-xs text-slate-400">
            Made with <Heart size={13} className="fill-rose-500 text-rose-500" /> for India&apos;s real estate community.
            &copy; {new Date().getFullYear()} RNI Platform. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
              <ShieldCheck size={14} /> RERA Focused
            </span>
            <div className="flex items-center gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#49B51D]/60 hover:bg-[#49B51D] hover:text-white"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}