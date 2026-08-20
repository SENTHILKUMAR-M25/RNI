import * as React from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "./skeleton";

export interface LazyImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src?: string | null;
  alt: string;
  wrapperClassName?: string;
  skeletonClassName?: string;
  fallback?: React.ReactNode;
}

export function LazyImage({
  src,
  alt,
  className,
  wrapperClassName,
  skeletonClassName,
  fallback,
  ...props
}: LazyImageProps) {
  const [loaded, setLoaded] = React.useState(false);
  const [error, setError] = React.useState(false);

  const hasImage = Boolean(src) && !error;

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-primary/10 via-violet-500/10 to-fuchsia-500/10",
        wrapperClassName
      )}
    >
      {hasImage && !loaded && <Skeleton className={cn("absolute inset-0 z-10", skeletonClassName)} />}
      {hasImage ? (
        <img
          src={src as string}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={cn(
            "h-full w-full object-cover transition-all duration-700 ease-out",
            loaded ? "scale-100 opacity-100 blur-0" : "scale-105 opacity-0 blur-sm",
            className
          )}
          {...props}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          {fallback ?? null}
        </div>
      )}
    </div>
  );
}