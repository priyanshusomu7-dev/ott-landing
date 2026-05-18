"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";
import { Film } from "lucide-react";

interface SafeImageProps extends Omit<ImageProps, "onError" | "onLoad"> {
  fallbackText?: string;
  containerClassName?: string;
}

export default function SafeImage({ alt, src, className, fallbackText, containerClassName = "", ...props }: SafeImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative w-full h-full bg-[#0a0a0f] overflow-hidden ${containerClassName}`}>
      {/* Skeleton loading animation */}
      {isLoading && !hasError && (
        <div className="absolute inset-0 bg-white/5 animate-pulse z-0" />
      )}

      {/* Fallback error gradient */}
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1a1a24] to-[#0B0B0F] border border-white/5">
          <Film className="w-8 h-8 text-white/10 mb-2" />
          {fallbackText && (
            <span className="text-white/20 text-[10px] md:text-xs font-semibold uppercase tracking-widest px-2 text-center">
              {fallbackText}
            </span>
          )}
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          className={`object-cover transition-opacity duration-[1.5s] ease-out ${
            isLoading ? "opacity-0 scale-105" : "opacity-100 scale-100"
          } ${className || ""}`}
          {...props}
        />
      )}
    </div>
  );
}
