import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { archProjects } from "@/components/homepage/archProjects";
import { ProjectArch } from "@/components/homepage/ProjectArch";
import { ProjectsGallery } from "@/components/projects/ProjectsGallery";
import { StudioTransformations } from "@/components/projects/StudioTransformations";

export const metadata: Metadata = {
  title: "Projects",
  description: "Living rooms, bedrooms, kitchens and offices designed with DreamRoom — and before/after renders from the studio.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Projects"
        title={
          <>
            Rooms we&rsquo;ve brought <em className="text-walnut">to life.</em>
          </>
        }
        description="A portfolio of homes that started as designs in the studio — and a look at how a room changes, rendered by the same engine you design with."
      />

      {/* The same moving ribbon as the homepage; the middle card opens its project further down. */}
      <section aria-labelledby="featured" className="overflow-hidden bg-ivory pt-band md:pt-band-lg">
        <Container>
          <p data-depth="12" className="eyebrow text-oak">
            Featured rooms
          </p>
          <h2 id="featured" data-depth="6" className="mt-4 max-w-2xl font-display text-display-md text-ink">
            Every room started as a design in the studio.
          </h2>
          <Reveal className="mt-14 md:mt-20">
            <ProjectArch projects={archProjects} linkBase="" />
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="portfolio" className="bg-ivory py-band md:py-band-lg">
        <Container>
          <p className="eyebrow text-oak">All projects</p>
          <h2 id="portfolio" className="mt-4 mb-10 font-display text-display-md text-ink">
            The portfolio
          </h2>
          <ProjectsGallery />
          <p className="mt-16 text-note text-stone">Portfolio entries are illustrative demo projects; photography from Unsplash.</p>
        </Container>
      </section>

      <section aria-labelledby="transformations" className="bg-charcoal py-20 text-ivory md:py-28">
        <Container>
          <p className="eyebrow text-oat">Before / After</p>
          <h2 id="transformations" className="mt-4 max-w-3xl font-display text-display-md">
            Same room, same camera. <em className="text-oat">One studio session apart.</em>
          </h2>
          <p className="mt-4 max-w-2xl text-body leading-relaxed text-ivory/70">
            Both images of each pair are rendered by DreamRoom: the room empty, then furnished from the catalogue with its finishes and
            lighting. Drag the handle to compare — every figure comes from live catalogue prices.
          </p>
          <div className="mt-12">
            <StudioTransformations />
          </div>
        </Container>
      </section>

      <section className="bg-linen py-20 md:py-24">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow text-oak">Your room next</p>
            <h2 className="mt-4 font-display text-display-md text-ink">Start in 3D, finish with a designer.</h2>
          </div>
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
