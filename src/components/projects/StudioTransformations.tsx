"use client";

import { useState } from "react";
import { CompareSlider } from "@/components/homepage/CompareSlider";
import { Button } from "@/components/ui/Button";
import { ROOM_LABELS } from "@/lib/data/catalog";
import { getFurniture } from "@/lib/data/furniture";
import { computeBudget } from "@/lib/calculations/budget";
import { getTemplate, templateImage, type DesignTemplate } from "@/lib/studio/templates";
import { formatPrice } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

/** One template per room type, each rendered empty and furnished from the same camera. */
const PAIRS = ["living-library", "bedroom-retreat", "kitchen-island", "office-study"].map((id) => getTemplate(id) as DesignTemplate);

/** Before/after pairs rendered by the studio engine, with what went in and what it costs. */
export function StudioTransformations() {
  const [active, setActive] = useState(PAIRS[0]);
  const budget = computeBudget(active.design);
  const lines = budget.furniture.lines;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-8">
        <div role="tablist" aria-label="Room" className="no-scrollbar -mx-5 mb-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          {PAIRS.map((template) => (
            <button
              key={template.id}
              type="button"
              role="tab"
              aria-selected={template.id === active.id}
              onClick={() => setActive(template)}
              className={cn(
                "h-10 shrink-0 rounded-full px-4 text-ui font-semibold transition-[background-color,color,box-shadow] duration-700 ease-luxe",
                template.id === active.id
                  ? "bg-walnut text-ivory shadow-[0_10px_22px_-14px_rgb(107_78_59/0.8)]"
                  : "bg-ivory/70 text-ink/75 shadow-[0_0_0_1px_rgb(29_25_21/0.1)] hover:bg-ivory hover:text-ink",
              )}
            >
              {ROOM_LABELS[template.room]}
            </button>
          ))}
        </div>
        {/* Keyed so the handle resets for each room. */}
        <CompareSlider
          key={active.id}
          before={{ src: `/images/rooms/${active.id}-before.jpg`, alt: `Before: the empty ${ROOM_LABELS[active.room].toLowerCase()} — bare walls and a concrete floor` }}
          after={{ src: templateImage(active.id), alt: `After: ${active.name} — ${active.summary}` }}
        />
      </div>
      <div className="lg:col-span-4 lg:pt-14">
        <p className="eyebrow text-oak">{ROOM_LABELS[active.room]}</p>
        <h3 className="mt-3 font-display text-4xl leading-tight text-ink">{active.name}</h3>
        <p className="mt-3 text-body leading-relaxed text-stone">{active.summary}</p>
        <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10 text-body-sm text-ink">
          {lines.map((line) => (
            <li key={line.furnitureId} className="flex items-baseline justify-between gap-4 py-2.5">
              <span>
                {getFurniture(line.furnitureId)?.name ?? line.name}
                {line.qty > 1 && <span className="text-stone"> × {line.qty}</span>}
              </span>
              <span className="tabular-nums text-stone">{formatPrice(line.amount)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 flex justify-between text-ui text-stone">
          <span>Floor, walls, delivery</span>
          <span className="tabular-nums">{formatPrice(budget.total - budget.furniture.subtotal)}</span>
        </p>
        <p className="mt-4 flex items-baseline justify-between text-ink">
          <span className="font-semibold">Estimate</span>
          <span className="font-display text-3xl tabular-nums">{formatPrice(budget.total)}</span>
        </p>
        <Button href={`/studio?template=${active.id}`} className="mt-8 w-full" arrow>
          Open this room in 3D
        </Button>
      </div>
    </div>
  );
}
