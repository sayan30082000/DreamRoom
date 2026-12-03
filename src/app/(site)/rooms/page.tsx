import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { rooms } from "@/lib/data/rooms";
import { projects } from "@/lib/data/projects";
import { furniture } from "@/lib/data/furniture";
import { computeBudget } from "@/lib/calculations/budget";
import { roomArea } from "@/lib/studio/room";
import { templateImage, templatesFor } from "@/lib/studio/templates";
import { formatPrice } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SoftReveal } from "@/components/rooms/SoftReveal";

export const metadata: Metadata = {
  title: "Explore Rooms",
  description: "Living rooms, bedrooms, kitchens and home offices — furnished starting layouts you can open and customise in 3D.",
};

/**
 * Each room gets its own soft wash of colour, and each section fades in from
 * the one before it, so the page flows without hard edges.
 */
const TINTS: Record<string, string> = {
  living: "#f6f0e8", // warm linen
  bedroom: "#f5edea", // faint blush
  kitchen: "#eff1e9", // sage mist
  office: "#edf0ef", // morning mist
};
const INTRO_BG = "#f3ede4"; // linen

/**
 * The Rooms page, calm on purpose: slow cross-fading photos in the intro, a
 * gentle zigzag of rooms, soft fade-ins, frosted buttons and no tilting.
 * The motion is in `.rooms-*` and `.soft-reveal` in globals.css.
 */
export default function RoomsPage() {
  return (
    <>
      <header className="pb-16 pt-36 md:pb-24 md:pt-44" style={{ backgroundColor: INTRO_BG }}>
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6 flex animate-settle items-center gap-3 text-oak">
              <span aria-hidden className="h-px w-8 bg-current opacity-60" />
              Explore rooms
            </p>
            <h1 className="max-w-3xl animate-settle font-display text-display-xl text-ink" style={{ animationDelay: "80ms" }}>
              Find the room you want <em className="text-walnut">to live in.</em>
            </h1>
            <p className="mt-8 max-w-xl animate-settle text-lead leading-relaxed text-stone md:text-lg" style={{ animationDelay: "180ms" }}>
              Four room types, each with furnished starting layouts built from real pieces at real prices. Open one in the 3D studio
              and make it yours.
            </p>
            <nav aria-label="Room types" className="mt-10 flex animate-settle flex-wrap gap-2.5" style={{ animationDelay: "280ms" }}>
              {rooms.map((room) => (
                <a key={room.id} href={`#${room.id}`} className="rooms-chip">
                  <span className="relative size-7 shrink-0 overflow-hidden rounded-full">
                    <Image src={room.image} alt="" fill sizes="28px" className="object-cover" />
                  </span>
                  {room.name}
                </a>
              ))}
            </nav>
          </div>

          {/* The four rooms, one after another, slowly drifting closer as each fades in. */}
          <div aria-hidden className="relative mx-auto w-full max-w-sm animate-settle lg:col-span-5 lg:max-w-none" style={{ animationDelay: "200ms" }}>
            <div className="rooms-arch relative aspect-[4/5] overflow-hidden bg-sand">
              {rooms.map((room, index) => (
                <figure key={room.id} className="rooms-slide absolute inset-0 m-0" style={{ "--i": index } as CSSProperties}>
                  <Image
                    src={room.image}
                    alt=""
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 36vw, 384px"
                    className="rooms-slide-photo object-cover"
                  />
                  <figcaption className="rooms-caption">
                    <span className="text-micro uppercase tracking-[0.18em] text-stone">{String(index + 1).padStart(2, "0")}</span>
                    {room.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Container>
      </header>

      {rooms.map((room, index) => {
        const templates = templatesFor(room.id);
        const pieces = furniture.filter((item) => item.roomTypes.includes(room.id)).length;
        const roomProjects = projects.filter((project) => project.roomType === room.id).length;
        const tint = TINTS[room.id] ?? INTRO_BG;
        const previous = index === 0 ? INTRO_BG : (TINTS[rooms[index - 1].id] ?? INTRO_BG);
        const flip = index % 2 === 1;
        return (
          <section
            key={room.id}
            id={room.id}
            aria-labelledby={`${room.id}-title`}
            className="scroll-mt-20 pb-10 pt-block md:pb-14 md:pt-block-lg"
            style={{ background: `linear-gradient(180deg, ${previous} 0, ${tint} 16rem)` }}
          >
            <Container>
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <SoftReveal className={cn("lg:col-span-5", flip && "lg:order-2")}>
                  <p className="eyebrow text-oak">
                    {String(index + 1).padStart(2, "0")} · {room.tagline}
                  </p>
                  <h2 id={`${room.id}-title`} className="mt-4 font-display text-display-lg text-ink">
                    {room.name}
                  </h2>
                  <p className="mt-5 max-w-md text-lead leading-relaxed text-stone">{room.description}</p>
                  <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-ink/10 pt-6">
                    <div>
                      <dt className="text-caption text-stone">Typical full-room budget</dt>
                      <dd className="mt-1 text-body font-semibold tabular-nums text-ink">
                        {formatPrice(room.typicalBudget[0])}–{formatPrice(room.typicalBudget[1])}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-caption text-stone">Pieces that suit it</dt>
                      <dd className="mt-1 text-body font-semibold tabular-nums text-ink">{pieces} in the collection</dd>
                    </div>
                  </dl>
                  <div className="mt-8 flex flex-wrap gap-2.5">
                    <Link href={`/furniture?room=${room.id}`} className="rooms-soft-btn">
                      Shop pieces for this room
                    </Link>
                    {roomProjects > 0 && (
                      <Link href={`/projects?room=${room.id}`} className="rooms-soft-btn rooms-soft-btn-quiet">
                        See {roomProjects} {roomProjects === 1 ? "project" : "projects"}
                      </Link>
                    )}
                  </div>
                </SoftReveal>

                <SoftReveal order={1} className={cn("lg:col-span-7", flip && "lg:order-1")}>
                  <div className="rooms-photo relative aspect-[16/11] overflow-hidden rounded-[28px] bg-sand">
                    <Image
                      src={room.image}
                      alt={`A ${room.name.toLowerCase()} for inspiration`}
                      fill
                      sizes="(min-width: 1024px) 54vw, 100vw"
                      className="rooms-breathe object-cover"
                    />
                  </div>
                </SoftReveal>
              </div>

              <div className="mt-16 md:mt-20">
                <SoftReveal>
                  <p className="eyebrow flex items-center gap-3 text-stone">
                    <span aria-hidden className="h-px w-8 bg-current opacity-50" />
                    Starting layouts · rendered in the 3D studio
                  </p>
                </SoftReveal>
                <ul className="mt-6 grid gap-x-8 gap-y-12 md:grid-cols-2">
                  {templates.map((template, i) => {
                    const budget = computeBudget(template.design);
                    const { room: size } = template.design;
                    return (
                      <li key={template.id}>
                        <SoftReveal order={i + 1}>
                          <Link href={`/studio?template=${template.id}`} className="rooms-layout group block">
                            <span className="rooms-layout-frame relative block aspect-[4/3] overflow-hidden rounded-[28px] bg-sand">
                              <Image
                                src={templateImage(template.id)}
                                alt={`${template.name}: ${template.summary}`}
                                fill
                                sizes="(min-width: 768px) 46vw, 100vw"
                                className="rooms-layout-photo object-cover"
                              />
                              <span className="rooms-layout-cta">
                                Customize in 3D
                                <ArrowUpRight aria-hidden strokeWidth={1.8} className="size-4" />
                              </span>
                            </span>
                            <span className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                              <span className="font-display text-title-lg leading-tight text-ink">{template.name}</span>
                              <span className="text-body-sm tabular-nums text-stone">
                                Estimate <span className="font-semibold text-ink">{formatPrice(budget.total)}</span>
                              </span>
                            </span>
                            <span className="mt-2 block max-w-xl text-body leading-relaxed text-stone">{template.summary}</span>
                            <span className="mt-3 block text-note tabular-nums text-stone">
                              {size.width.toFixed(1)} × {size.depth.toFixed(1)} m · {roomArea(size).toFixed(1)} m² ·{" "}
                              {budget.furniture.pieces} pieces
                            </span>
                          </Link>
                        </SoftReveal>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Container>
          </section>
        );
      })}

      <section className="bg-charcoal py-20 text-ivory md:py-24">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow text-oat">Something else in mind?</p>
            <h2 className="mt-4 font-display text-display-md">A hallway, a nursery, a whole floor.</h2>
            <p className="mt-4 text-body leading-relaxed text-ivory/70">
              Tell us about the space and a designer will build a first layout for you to open in the studio.
            </p>
          </div>
          <Button href="/contact" variant="light" size="lg" arrow>
            Book a consultation
          </Button>
        </Container>
      </section>
    </>
  );
}
