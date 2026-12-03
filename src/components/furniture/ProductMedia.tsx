"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { FurnitureItem } from "@/types";
import { productRender } from "@/lib/data/catalog";
import { formatPrice } from "@/lib/utils/format";
import { MeasureLines } from "./MeasureLines";

/**
 * A product card's picture, shown calmly like a piece in a showroom (`.showroom*`
 * in globals.css): a real photograph in soft warm light. The first time the card
 * comes into view, the photo comes into focus as a wash of light fades away, then
 * the price appears; on hover the light warms, the photo drifts a little closer
 * and a "View details" pill rises. The dimension lines draw in as before.
 * Pieces without a photograph fall back to their studio render.
 */
export function ProductMedia({ item, sizes }: { item: FurnitureItem; sizes: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // Bring the photo in, once, when the card is mostly in view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.lit = "";
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="showroom tilt-frame relative aspect-[4/5] overflow-hidden rounded-card bg-charcoal">
      <Image
        src={item.image ?? productRender(item.modelId)}
        alt=""
        fill
        sizes={sizes}
        className="showroom-photo tilt-media object-cover"
      />
      {/* Soft warm light over the piece, and the wash of light it first appears from. */}
      <span aria-hidden className="showroom-light" />
      <MeasureLines width={item.dimensions.w} height={item.dimensions.h} tone="photo" />
      <span aria-hidden className="showroom-price">
        {formatPrice(item.price)}
      </span>
      <span aria-hidden className="showroom-cta">
        View details
        <ArrowRight className="size-3.5" strokeWidth={2} />
      </span>
      <span aria-hidden className="glare" />
      <span aria-hidden className="showroom-wash" />
    </div>
  );
}
