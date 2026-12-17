"use client";

import { useState } from "react";
import { PieceImageTransition } from "./PieceImageTransition";

interface ProductGalleryProps {
  slug: string;
  title: string;
  images: string[];
  closeCrop?: boolean;
}

export function ProductGallery({ slug, title, images, closeCrop = false }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const frames = images.slice(0, 4);
  const thumbnails = frames.slice(1);

  return (
    <div className="w-full">
      <PieceImageTransition slug={slug}>
        <div className="product-hero-media" id="product-hero-image">
          {frames.map((src, index) => (
            <img
              key={src + index}
              src={src}
              alt={index === 0 ? title : `${title}, detail ${index}`}
              aria-hidden={activeIndex !== index}
              data-active={activeIndex === index}
              className={closeCrop && index === 0 ? "product-hero-media__close-crop" : undefined}
              fetchPriority={index === 0 ? "high" : undefined}
            />
          ))}
        </div>
      </PieceImageTransition>

      {thumbnails.length > 0 && (
        <div className="mt-2.5 grid max-w-[192px] grid-cols-3 gap-2.5 sm:max-w-none sm:gap-3">
          {thumbnails.map((src, idx) => {
            const actualIndex = idx + 1;
            const isSelected = activeIndex === actualIndex;
            return (
              <button
                key={src + idx}
                type="button"
                onClick={() => setActiveIndex(isSelected ? 0 : actualIndex)}
                aria-controls="product-hero-image"
                aria-pressed={isSelected}
                aria-label={`View ${title} detail ${actualIndex}`}
                className="product-hero-thumb"
              >
                <img
                  src={src}
                  alt=""
                  className="aspect-square w-full object-cover sm:aspect-[3/2]"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
