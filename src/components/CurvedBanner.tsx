import React from "react";

interface CurvedBannerProps {
  imageSrc: string;
  imageAlt: string;
  heightClassName?: string;
  children?: React.ReactNode;
}

export function CurvedBanner({
  imageSrc,
  imageAlt,
  heightClassName = "h-[240px] sm:h-[300px] md:h-[360px]",
  children,
}: CurvedBannerProps) {
  return (
    <section className={`relative w-full overflow-hidden bg-[#070707] ${heightClassName}`}>
      <img
        src={imageSrc}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070707]/40 via-transparent to-[#070707]/55" />

      {/* Top concave/arch mask */}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 h-8 w-full md:h-14"
      >
        <path d="M0,0 L1440,0 L1440,18 Q720,72 0,18 Z" fill="#070707" />
      </svg>

      {/* Bottom sweeping arch mask */}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-10 w-full md:h-16"
      >
        <path d="M0,90 L0,72 Q720,-20 1440,72 L1440,90 Z" fill="#070707" />
      </svg>

      {children && (
        <div className="absolute inset-0 z-20 flex items-center justify-center px-6 text-center">
          {children}
        </div>
      )}
    </section>
  );
}
