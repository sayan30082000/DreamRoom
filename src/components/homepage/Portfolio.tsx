import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { archProjects } from "./archProjects";
import { ProjectArch } from "./ProjectArch";

export function Portfolio() {
  return (
    <section aria-labelledby="portfolio-title" className="overflow-hidden border-t border-line bg-ivory py-section md:py-section-lg">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Selected projects"
            title={
              <span id="portfolio-title">
                Rooms we&rsquo;ve brought <em className="text-walnut">to life.</em>
              </span>
            }
            description="Every project starts as a design in the studio. These are a few that made it from the screen to the street."
            action={
              <Button href="/projects" variant="ghost" arrow>
                View all projects
              </Button>
            }
          />
        </Reveal>

        <Reveal className="mt-14 md:mt-20">
          <ProjectArch projects={archProjects} />
        </Reveal>
      </Container>
    </section>
  );
}
