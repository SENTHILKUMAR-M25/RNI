import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <Link to="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="RNI Home">
      <span
        className={cn(
          "relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-brand transition-transform duration-300 group-hover:scale-105",
          dark ? "border border-white/20" : "border border-slate-100"
        )}
      >
        <img src={logo} alt="RNI logo" className="h-8 w-8 object-contain" loading="eager" />
      </span>
    </Link>
  );
}