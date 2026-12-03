"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { GalleryHandle, GalleryPiece } from "@/three/scenes/GalleryScene";
import { furniture } from "@/lib/data/furniture";
import { categoryLabel } from "@/lib/data/catalog";
import { formatPrice } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

const GalleryScene = dynamic(() => import("@/three/scenes/GalleryScene"), { ssr: false });

const reducedQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (callback: () => void) => {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

/**
 * The Furniture page's opening: a round white gallery with the collection
 * hung along both walls, each piece in an arch of light. You stroll slowly past
 * on your own, drag (or use the arrows) to walk round, click a piece to step
 * up close and click it again to open it. The caption says what you are
 * walking past; "List" (or the link under the caption) goes to the full list.
 */
export function GalleryWalk() {
  const router = useRouter();
  const items = useMemo(() => furniture.filter((item) => item.image), []);
  const pieces = useMemo<GalleryPiece[]>(
    () =>
      items.map((item) => ({
        id: item.id,
        name: item.name,
        detail: `${categoryLabel(item.category)} · ${formatPrice(item.price)}`,
        // A smaller copy is plenty for a picture on the wall.
        image: item.image!.replace(/([?&])w=\d+/, "$1w=900"),
      })),
    [items],
  );

  const handle = useRef<GalleryHandle | null>(null);
  const section = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const [past, setPast] = useState(0);
  const [focus, setFocus] = useState<number | null>(null);
  const [hover, setHover] = useState<{ index: number; open: boolean } | null>(null);
  const [visible, setVisible] = useState(false);
  const still = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(reducedQuery).matches,
    () => false,
  );

  // Draw only while the gallery is on screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.02 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Esc steps back from a close look.
  useEffect(() => {
    if (focus === null) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") handle.current?.focus(null);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [focus]);

  const onPast = useCallback((index: number) => setPast(index), []);
  const onHover = useCallback((index: number | null, open: boolean) => setHover(index === null ? null : { index, open }), []);
  const onFocus = useCallback((index: number | null) => setFocus(index), []);
  const onOpen = useCallback((index: number) => router.push(`/furniture/${items[index].id}`), [router, items]);

  const shown = items[focus ?? past];
  const looking = focus !== null;
  const pillText = hover?.open ? "Open this piece" : "Look closer";

  return (
    <section
      ref={section}
      aria-labelledby="collection-title"
      className="gallery-walk relative h-[100svh] max-h-[1040px] min-h-[620px] overflow-hidden"
      onPointerMove={(event) => {
        // The pill follows the pointer.
        const rect = event.currentTarget.getBoundingClientRect();
        pill.current?.style.setProperty("translate", `${event.clientX - rect.left + 16}px ${event.clientY - rect.top + 18}px`);
      }}
    >
      <h1 id="collection-title" className="sr-only">
        The DreamRoom furniture collection
      </h1>

      <div className="absolute inset-0">
        <GalleryScene
          pieces={pieces}
          handle={handle}
          onPast={onPast}
          onHover={onHover}
          onFocus={onFocus}
          onOpen={onOpen}
          paused={!visible}
          still={still}
        />
      </div>

      {/* Gallery or the plain list below. */}
      <div className="gallery-toggle absolute right-4 top-[84px] z-10 md:right-8 md:top-24" role="group" aria-label="View">
        <span aria-current="true" className="gallery-toggle-on">
          Gallery
        </span>
        <a href="#catalog">List</a>
      </div>

      <span
        ref={pill}
        aria-hidden
        className={cn("gallery-pill pointer-events-none absolute left-0 top-0 z-10", hover !== null && (!looking || hover.open) ? "opacity-100" : "opacity-0")}
      >
        {pillText}
      </span>

      {/* A soft clearing on the floor behind the caption. */}
      <div aria-hidden className="gallery-floor-glow pointer-events-none absolute inset-x-0 bottom-0 h-64" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-7 md:pb-10">
        <div className="relative mx-auto flex max-w-[1440px] flex-col items-center text-center md:px-8">
          <div key={`${looking}-${shown?.id}`} className="gallery-caption max-w-[min(92vw,760px)]" aria-live="polite">
            <p className="gallery-mono">{looking ? "You are looking at" : "You are walking past"}</p>
            <p className="gallery-title mt-3">{shown?.name}</p>
            <p className="gallery-mono mt-3">
              {shown && `${categoryLabel(shown.category)} · ${shown.collection} · ${formatPrice(shown.price)}`}
            </p>
          </div>
          <div className="pointer-events-auto mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {looking && shown ? (
              <>
                <Link href={`/furniture/${shown.id}`} className="gallery-link">
                  Open this piece <span aria-hidden>→</span>
                </Link>
                <button type="button" onClick={() => handle.current?.focus(null)} className="gallery-link gallery-link-quiet">
                  Step back
                </button>
              </>
            ) : (
              <a href="#catalog" className="gallery-link">
                Enter the collection <span aria-hidden>→</span>
              </a>
            )}
          </div>

          {/* Walk round: arrows, plus the hints on larger screens. */}
          <div className="pointer-events-auto mt-5 flex items-center gap-2 md:absolute md:bottom-0 md:right-8 md:mt-0 md:flex-col md:items-end md:gap-4">
            <div className="flex gap-3">
              <button type="button" aria-label="Walk back" onClick={() => handle.current?.step(-1)} className="gallery-arrow">
                <ArrowLeft aria-hidden strokeWidth={1.4} className="size-4" />
              </button>
              <button type="button" aria-label="Walk on" onClick={() => handle.current?.step(1)} className="gallery-arrow">
                <ArrowRight aria-hidden strokeWidth={1.4} className="size-4" />
              </button>
            </div>
            <p className="gallery-mono hidden text-right leading-[2] md:block">
              {looking ? (
                <>
                  Click the piece to open it
                  <br />
                  Esc or click away to step back
                </>
              ) : (
                <>
                  Drag to walk round
                  <br />
                  Click a piece to look closer
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
