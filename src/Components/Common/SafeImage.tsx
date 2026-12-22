"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Home } from "lucide-react";
import { cn } from "@/lib/utils";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackLabel?: string;
  fallbackClassName?: string;
}

export function SafeImage({
  fallbackLabel,
  fallbackClassName,
  className,
  alt,
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy-surface to-navy text-navy-muted p-4 text-center",
          props.fill ? "absolute inset-0 h-full w-full" : "w-full h-full",
          fallbackClassName
        )}
      >
        <Home className="h-8 w-8 text-accent-bright" aria-hidden="true" />
        {fallbackLabel ? (
          <span className="text-xs font-medium text-on-navy-surface">{fallbackLabel}</span>
        ) : null}
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
