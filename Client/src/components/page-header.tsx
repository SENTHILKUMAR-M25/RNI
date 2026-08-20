import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#49B51D]/25 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#1F6FEB]/25 blur-[120px]" aria-hidden="true" />

      <div className="section-shell relative">
        <div className={cn("max-w-2xl", children && "flex flex-col gap-8 md:flex-row md:items-end md:justify-between")}>
          <div>
            {eyebrow && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#7ED957] backdrop-blur">
                {eyebrow}
              </span>
            )}
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300/90 md:text-lg">{subtitle}</p>
            )}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}