"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductImage } from "@/types/product";
import { cn } from "@/utils/cn";

export function ProductGallery({ images, productName }: { images: ProductImage[]; productName: string }) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? images[0];
  const go = (delta: number) => setIndex((value) => (value + delta + images.length) % images.length);

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row" aria-roledescription="carousel" aria-label={`${productName} images`}>
      {images.length > 1 && (
        <ul className="flex gap-3 md:w-20 md:flex-col" aria-label="Choose image">
          {images.map((image, imageIndex) => (
            <li key={image.src} className="w-20 md:w-full">
              <button
                type="button"
                onClick={() => setIndex(imageIndex)}
                aria-label={`Show image ${imageIndex + 1} of ${images.length}`}
                aria-current={imageIndex === index}
                className={cn(
                  "relative block aspect-[4/5] w-full overflow-hidden bg-mist transition-opacity",
                  imageIndex === index ? "ring-1 ring-black ring-offset-2" : "opacity-60 hover:opacity-100",
                )}
              >
                <Image src={image.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="group relative aspect-[4/5] flex-1 overflow-hidden bg-mist">
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          preload={index === 0}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="animate-fade-in object-cover"
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 opacity-100 transition-opacity hover:bg-white md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 opacity-100 transition-opacity hover:bg-white md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
            <p className="absolute right-3 bottom-3 bg-white px-2.5 py-1 text-[11px] tabular-nums" aria-live="polite">
              {index + 1} / {images.length}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
