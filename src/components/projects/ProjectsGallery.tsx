"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Project, RoomType } from "@/types";
import { projects } from "@/lib/data/projects";
import { ROOM_LABELS } from "@/lib/data/catalog";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { SoftReveal } from "@/components/rooms/SoftReveal";

const ROOMS = Object.keys(ROOM_LABELS) as RoomType[];
const roomFrom = (value: string | null) => ((ROOMS as string[]).includes(value ?? "") ? (value as RoomType) : null);

/**
 * One project, shown calmly: it fades in, and on hover the photo drifts a
 * little closer and a frosted "Start one like this" button rises (the whole
 * photo links to the studio). `eager`: the first cards are above the fold on
 * phones (often the largest paint), so they load first.
 */
function ProjectCard({ project, eager = false }: { project: Project; eager?: boolean }) {
  const room = ROOM_LABELS[project.roomType].toLowerCase();
  return (
    <article id={project.id} className="scroll-mt-28">
      <Link href={`/studio?room=${project.roomType}`} className="rooms-layout group block" aria-label={`Start a ${room} like ${project.title} in 3D`}>
        <span className="rooms-layout-frame relative block aspect-[4/5] overflow-hidden rounded-[28px] bg-sand">
          <Image
            src={project.image}
            alt={project.title}
            fill
            preload={eager}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
            className="rooms-layout-photo object-cover"
          />
          <span className="absolute left-4 top-4 z-[2] rounded-full bg-ivory/85 px-3 py-1.5 text-caption font-semibold text-ink backdrop-blur-sm">
            {ROOM_LABELS[project.roomType]}
          </span>
          <span aria-hidden className="rooms-layout-cta">
            Start one like this
            <ArrowUpRight strokeWidth={1.8} className="size-4" />
          </span>
        </span>
      </Link>
      <h3 className="mt-5 font-display text-title-lg leading-tight text-ink">{project.title}</h3>
      <p className="mt-1 text-ui text-stone">
        {project.location} · {project.year}
      </p>
      <p className="mt-3 text-body leading-relaxed text-stone">{project.summary}</p>
      <dl className="mt-4 flex gap-8 border-t border-ink/10 pt-4 text-ui">
        <div>
          <dt className="text-stone">Style</dt>
          <dd className="font-semibold text-ink">{project.style}</dd>
        </div>
        <div>
          <dt className="text-stone">Area</dt>
          <dd className="font-semibold tabular-nums text-ink">{project.areaSqm} m²</dd>
        </div>
      </dl>
    </article>
  );
}

/** Portfolio with a room filter mirrored to the URL (`/projects?room=kitchen`). */
export function ProjectsGallery() {
  // A fresh link to this (kept-alive) page restarts from its URL; see FurnitureCatalog.
  const { bfcacheId } = useRouter();
  return <Gallery key={bfcacheId} />;
}

function Gallery() {
  // Prerendered with every project and hydrated as is; a ?room= filter applies right after.
  const [room, setRoom] = useState<RoomType | null>(null);
  useEffect(() => {
    const fromUrl = roomFrom(new URLSearchParams(window.location.search).get("room"));
    // Syncing from an external source (the URL) once, after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (fromUrl) setRoom(fromUrl);
  }, []);
  const shown = room ? projects.filter((p) => p.roomType === room) : projects;

  const choose = (next: RoomType | null) => {
    setRoom(next);
    const path = window.location.pathname;
    window.history.replaceState(null, "", next ? `${path}?room=${next}` : path);
  };

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter projects by room"
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0"
      >
        {[null, ...ROOMS].map((id) => {
          const count = id ? projects.filter((p) => p.roomType === id).length : projects.length;
          const selected = room === id;
          return (
            <button
              key={id ?? "all"}
              type="button"
              role="tab"
              aria-selected={selected}
              disabled={count === 0}
              onClick={() => choose(id)}
              className={cn(
                "flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-ui font-semibold transition-[background-color,color,box-shadow] duration-700 ease-luxe disabled:opacity-35",
                selected
                  ? "bg-walnut text-ivory shadow-[0_10px_22px_-14px_rgb(107_78_59/0.8)]"
                  : "bg-ivory/70 text-ink/75 shadow-[0_0_0_1px_rgb(29_25_21/0.1)] hover:bg-ivory hover:text-ink",
              )}
            >
              {id ? ROOM_LABELS[id] : "All projects"}
              <span className={cn("text-caption tabular-nums", selected ? "text-ivory/70" : "text-stone")}>{count}</span>
            </button>
          );
        })}
      </div>
      <ul className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, index) => (
          <li key={project.id}>
            <SoftReveal order={index % 3}>
              <ProjectCard project={project} eager={index < 2} />
            </SoftReveal>
          </li>
        ))}
      </ul>
    </>
  );
}
