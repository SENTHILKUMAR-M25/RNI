import * as React from "react";
import { cn } from "@/lib/utils";

const Checkbox = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { checked?: boolean; onCheckedChange?: (checked: boolean) => void }
>(({ className, checked = false, onCheckedChange, onClick, ...props }, ref) => {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      ref={ref}
      onClick={(e) => {
        onCheckedChange?.(!checked);
        onClick?.(e);
      }}
      className={cn(
        "flex h-4 w-4 shrink-0 items-center justify-center rounded border border-input bg-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        checked && "border-brand bg-brand",
        className
      )}
      {...props}
    >
      {checked && (
        <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3 text-brand-foreground" aria-hidden="true">
          <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
});
Checkbox.displayName = "Checkbox";

export { Checkbox };