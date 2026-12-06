import Image from "next/image";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ImageTextVariant = "overlay" | "box" | "blur" | "floorFade" | "scrim";

interface ImageWithTextProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  variant?: ImageTextVariant;
  sizes?: string;
  priority?: boolean;
  aspectClassName?: string;
  className?: string;
  imageClassName?: string;
  children: ReactNode;
}

export function ImageWithText({
  src,
  alt,
  width,
  height,
  variant = "floorFade",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  aspectClassName = "aspect-[16/10]",
  className,
  imageClassName,
  children,
}: ImageWithTextProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-lg border border-border bg-surface shadow-elev-2",
        aspectClassName,
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-transform duration-slow ease-enter group-hover:scale-[1.03]",
          imageClassName
        )}
      />

      {variant === "overlay" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-bg/65"
        />
      )}

      {variant === "floorFade" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-transparent"
        />
      )}

      {variant === "scrim" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 35% 75%, hsla(240, 10%, 4%, 0.9) 0%, hsla(240, 10%, 4%, 0.55) 55%, hsla(240, 10%, 4%, 0.2) 100%)",
          }}
        />
      )}

      <div
        className={cn(
          "relative z-10 flex h-full flex-col justify-end p-5 sm:p-6",
          variant === "overlay" && "justify-center",
          variant === "box" && "justify-end p-4 sm:p-5",
          variant === "blur" && "justify-end p-4 sm:p-5"
        )}
      >
        {variant === "box" ? (
          <div className="rounded-md border border-border-strong bg-bg/90 p-4 shadow-elev-2">
            {children}
          </div>
        ) : variant === "blur" ? (
          <div className="rounded-md border border-border-strong bg-bg/75 p-4 shadow-elev-2 backdrop-blur-md">
            {children}
          </div>
        ) : (
          <div className="[text-shadow:0_2px_10px_rgba(0,0,0,0.75)]">{children}</div>
        )}
      </div>
    </div>
  );
}
