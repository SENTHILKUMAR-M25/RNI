import * as React from "react";
import { cn } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback: string;
  size?: "xs" | "sm" | "md" | "lg";
}

const sizeMap = { xs: "h-6 w-6 text-[10px]", sm: "h-8 w-8 text-xs", md: "h-10 w-10 text-sm", lg: "h-14 w-14 text-lg" };

export function Avatar({ src, alt, fallback, size = "md", className, ...props }: AvatarProps) {
  const [error, setError] = React.useState(false);
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#1F6FEB] to-[#49B51D] font-semibold text-white",
        sizeMap[size],
        className
      )}
      {...props}
    >
      {src && !error ? (
        <img src={src} alt={alt || ""} className="h-full w-full object-cover" onError={() => setError(true)} loading="lazy" />
      ) : (
        <span aria-hidden="true">{fallback}</span>
      )}
    </div>
  );
}