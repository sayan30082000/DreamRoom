import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { archProjects } from "@/components/homepage/archProjects";
import { ProjectArch } from "@/components/homepage/ProjectArch";
import { ProjectsGallery } from "@/components/projects/ProjectsGallery";
import { StudioTransformations } from "@/components/projects/StudioTransformations";
import { SoftReveal } from "@/components/rooms/SoftReveal";
import { projects } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Living rooms, bedrooms, kitchens and offices designed with DreamRoom — and before/after renders from the studio.",
};

/** Soft washes of colour, one per section; each section fades in from the one before it. */
const WASH = {
  intro: "#f3ede4", // linen
  featured: "#f7f2eb", // warm ivory
  portfolio: "#faf7f2", // ivory
  compare: "#eef0ea", // sage mist
  next: "#f3ede4", // linen
};
const fade = (from: string, to: string) => ({ background: `linear-gradient(180deg, ${from} 0, ${to} 16rem)` });

/**
 * The Projects page, calm on purpose (like Rooms): two columns of project
 * photos drift slowly past in the intro, sections flow into one another on
 * soft colour, content fades in gently and nothing tilts.
 */
export default function ProjectsPage() {
  // The intro's photo columns: the six projects split in two, each list doubled for a seamless loop.
  const columns = [projects.filter((_, i) => i % 2 === 0), projects.filter((_, i) => i % 2 === 1)];

  return (
    <>
      <header className="overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44" style={{ backgroundColor: WASH.intro }}>
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-6 flex animate-settle items-center gap-3 text-oak">
              <span aria-hidden className="h-px w-8 bg-current opacity-60" />
              Projects
            </p>
            <h1 className="max-w-3xl animate-settle font-display text-display-xl text-ink" style={{ animationDelay: "80ms" }}>
              Rooms we&rsquo;ve brought <em className="text-walnut">to life.</em>
            </h1>
            <p className="mt-8 max-w-xl animate-settle text-lead leading-relaxed text-stone md:text-lg" style={{ animationDelay: "180ms" }}>
              A portfolio of homes that started as designs in the studio — and a look at how a room changes, rendered by the same engine
              you design with.
            </p>
            <div className="mt-10 flex animate-settle flex-wrap gap-2.5" style={{ animationDelay: "280ms" }}>
              <a href="#portfolio" className="rooms-soft-btn">
                See the portfolio
              </a>
              <a href="#transformations" className="rooms-soft-btn rooms-soft-btn-quiet">
                Before &amp; after
              </a>
            </div>
          </div>

          {/* Two columns of finished rooms drifting slowly past, in opposite directions. */}
          <div aria-hidden className="projects-drift relative hidden h-[560px] animate-settle lg:col-span-6 lg:grid" style={{ animationDelay: "200ms" }}>
            {columns.map((column, c) => (
              <div key={c} className="overflow-hidden">
                <div className={c === 0 ? "projects-drift-up" : "projects-drift-down"}>
                  {[...column, ...column].map((project, i) => (
                    <figure key={`${project.id}-${i}`} className="relative m-0 mb-5 aspect-[4/5] overflow-hidden rounded-[24px] bg-sand">
                      <Image src={project.image} alt="" fill sizes="22vw" className="object-cover" />
                      <figcaption className="projects-drift-caption">{project.title}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </header>

      {/* The same moving ribbon as the homepage; the middle card opens its project further down. */}
      <section aria-labelledby="featured" className="overflow-hidden pt-band md:pt-band-lg" style={fade(WASH.intro, WASH.featured)}>
        <Container>
          <SoftReveal>
            <p className="eyebrow flex items-center gap-3 text-oak">
              <span aria-hidden className="h-px w-8 bg-current opacity-60" />
              Featured rooms
            </p>
            <h2 id="featured" className="mt-4 max-w-2xl font-display text-display-md text-ink">
              Every room started as a design in the studio.
            </h2>
          </SoftReveal>
          <SoftReveal order={1} className="mt-14 md:mt-20">
            <ProjectArch projects={archProjects} linkBase="" />
          </SoftReveal>
        </Container>
      </section>

      <section aria-labelledby="portfolio" className="scroll-mt-20 py-band md:py-band-lg" style={fade(WASH.featured, WASH.portfolio)}>
        <Container>
          <SoftReveal>
            <p className="eyebrow flex items-center gap-3 text-oak">
              <span aria-hidden className="h-px w-8 bg-current opacity-60" />
              All projects
            </p>
            <h2 id="portfolio" className="mb-10 mt-4 font-display text-display-md text-ink">
              The portfolio
            </h2>
          </SoftReveal>
          <ProjectsGallery />
          <p className="mt-16 text-note text-stone">Portfolio entries are illustrative demo projects; photography from Unsplash.</p>
        </Container>
      </section>

      <section
        aria-labelledby="transformations-title"
        id="transformations"
        className="scroll-mt-20 py-band md:py-band-lg"
        style={fade(WASH.portfolio, WASH.compare)}
      >
        <Container>
          <SoftReveal>
            <p className="eyebrow flex items-center gap-3 text-oak">
              <span aria-hidden className="h-px w-8 bg-current opacity-60" />
              Before / After
            </p>
            <h2 id="transformations-title" className="mt-4 max-w-3xl font-display text-display-md text-ink">
              Same room, same camera. <em className="text-walnut">One studio session apart.</em>
            </h2>
            <p className="mt-4 max-w-2xl text-body leading-relaxed text-stone">
              Both images of each pair are rendered by DreamRoom: the room empty, then furnished from the catalogue with its finishes and
              lighting. Drag the handle to compare — every figure comes from live catalogue prices.
            </p>
          </SoftReveal>
          <SoftReveal order={1} className="mt-12">
            <StudioTransformations />
          </SoftReveal>
        </Container>
      </section>

      <section className="py-20 md:py-24" style={fade(WASH.compare, WASH.next)}>
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SoftReveal className="max-w-xl">
            <p className="eyebrow text-oak">Your room next</p>
            <h2 className="mt-4 font-display text-display-md text-ink">Start in 3D, finish with a designer.</h2>
          </SoftReveal>
          <div className="flex flex-wrap gap-3">
            <Button href="/studio" size="lg" arrow>
              Open the 3D studio
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Book a consultation
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
