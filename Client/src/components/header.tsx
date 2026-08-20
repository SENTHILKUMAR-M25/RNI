import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, Search, Phone, Mail, Plus, ArrowUpRight, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { useTheme } from "@/components/theme-provider";

const navItems = [
  { href: "/properties", label: "Buy", match: (path: string, search: string) => path === "/properties" && search === "?listingType=SALE" },
  { href: "/properties?listingType=RENT", label: "Rent", match: (path: string, search: string) => path === "/properties" && search === "?listingType=RENT" },
  { href: "/projects", label: "Projects", match: (path: string) => path.startsWith("/projects") },
  { href: "/builders", label: "Builders", match: (path: string) => path.startsWith("/builders") },
  { href: "/developers", label: "Developers", match: (path: string) => path.startsWith("/developers") },
  { href: "/agents", label: "Agents", match: (path: string) => path.startsWith("/agents") },
  { href: "/blogs", label: "Blogs", match: (path: string) => path.startsWith("/blogs") },
  { href: "/about", label: "About", match: (path: string) => path.startsWith("/about") },
  { href: "/contact", label: "Contact", match: (path: string) => path.startsWith("/contact") },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { resolvedTheme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  const activeItem = navItems.find((item) => item.match(location.pathname, location.search));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/85 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-background/60 backdrop-blur-md"
      )}
    >
      <div className="hidden border-b border-border bg-background/70 lg:block">
        <div className="section-shell flex h-9 items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-5">
            <a href="tel:+919876543210" className="flex items-center gap-1.5 transition-colors hover:text-primary">
              <Phone size={12} /> +91 98765 43210
            </a>
            <a href="mailto:info@rniplatform.com" className="flex items-center gap-1.5 transition-colors hover:text-primary">
              <Mail size={12} /> info@rniplatform.com
            </a>
          </div>
          <p className="flex items-center gap-1.5 font-medium text-[#49B51D]">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#49B51D]" />
            India&apos;s Trusted Real Estate Network
          </p>
        </div>
      </div>

      <div className="section-shell">
        <div className="flex h-16 w-10 items-center justify-between gap-4 md:h-[72px]">
          <Logo />

          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary">
            {navItems.map((item) => {
              const isActive = activeItem?.label === item.label;
              return (
                <NavLink
                  key={item.label}
                  to={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground hover:text-primary"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#1F6FEB] to-[#49B51D] transition-all duration-300",
                      isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                    )}
                    aria-hidden="true"
                  />
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-primary"
              aria-label={resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              onClick={toggleTheme}
            >
              {resolvedTheme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-primary"
              aria-label="Search properties"
              onClick={() => setSearchOpen((v) => !v)}
            >
              <Search size={19} />
            </Button>

            <div className="hidden items-center gap-2 md:flex">
              <Link to="/login">
                <Button variant="ghost" size="sm" className="font-medium">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="sm" className="font-medium">
                  Register
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm" className="gap-1.5 bg-[#1F6FEB] font-medium shadow-soft hover:bg-[#1F6FEB]/90">
                  <Plus size={15} strokeWidth={3} />
                  Post Property
                </Button>
              </Link>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="xl:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </Button>
          </div>
        </div>
      </div>

      {searchOpen && (
        <div className="section-shell border-t border-border bg-background/95 pb-4 pt-3 backdrop-blur-xl">
          <form
            role="search"
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const q = (new FormData(form).get("q") as string) || "";
              window.location.href = `/properties?search=${encodeURIComponent(q)}`;
            }}
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={17} />
              <input
                name="q"
                type="search"
                placeholder="Search by city, locality, project or property…"
                className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-4 text-sm shadow-soft outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                autoFocus
              />
            </div>
            <Button type="submit" className="h-11 px-6">Search</Button>
          </form>
        </div>
      )}

      {mobileOpen && (
        <div className="xl:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <nav className="section-shell max-h-[70vh] overflow-y-auto py-4" aria-label="Mobile">
            <ul className="space-y-1">
              {navItems.map((item) => {
                const isActive = activeItem?.label === item.label;
                return (
                  <li key={item.label}>
                    <NavLink
                      to={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                        isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
                      )}
                    >
                      {item.label}
                      {isActive && <ArrowUpRight size={16} className="text-primary" />}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 grid gap-2 border-t border-border pt-4">
              <Link to="/login">
                <Button variant="outline" className="w-full font-medium">Login</Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" className="w-full font-medium">Register</Button>
              </Link>
              <Link to="/register">
                <Button className="w-full gap-1.5 bg-[#1F6FEB] font-medium">
                  <Plus size={15} strokeWidth={3} /> Post Property
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}