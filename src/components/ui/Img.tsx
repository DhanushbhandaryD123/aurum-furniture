import { useState } from "react";
import { cn } from "@/lib/utils";

export function Img({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={cn(
        "transition-[opacity,transform] duration-700",
        loaded ? "opacity-100" : "opacity-0",
        className
      )}
    />
  );
}
