import type { Metadata } from "next";
import Image from "next/image";
import { Box, Eye, Handshake, Ruler, Truck, Users } from "lucide-react";
import { furniture } from "@/lib/data/furniture";
import { projects } from "@/lib/data/projects";
import { team } from "@/lib/data/team";
import { DELIVERY_MINIMUM, DELIVERY_RATE } from "@/lib/calculations/budget";
import { TEMPLATES } from "@/lib/studio/templates";
import { FLOOR_MATERIALS, WALL_MATERIALS } from "@/lib/data/materials";
import { formatPrice } from "@/lib/utils/format";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";

export const metadata: Metadata = {
  title: "About",
  description: "The studio, the people and the philosophy behind DreamRoom.",
};

const principles = [
  {
    Icon: Eye,
    title: "See it before you buy it",
    body: "A room is easier to love — and to fix — before anything is ordered. Every decision happens in 3D first, at true scale and in the light the room actually gets.",
  },
  {
    Icon: Ruler,
    title: "Real pieces, real prices",
    body: "Nothing in the studio is a placeholder. Each piece has real dimensions, real finishes and a real price, so the estimate you watch is the one we quote.",
  },
  {
    Icon: Users,
    title: "Designers, not algorithms",
    body: "The studio is a sketchbook you share with a person. Our designers check circulation, light and lead times, and tell you when something won't work.",
  },
];

const services = [
  {
    Icon: Box,
    title: "3D Studio",
    price: "Free",
    body: "Design any room yourself: furniture, walls, floors, lighting and a live estimate. It saves as you go — come back to it any time, or download it as a file.",
  },
  {
    Icon: Handshake,
    title: "Design consultation",
    price: "Free · 30 min",
    body: "Talk the room through with a designer by video, phone or in the studio. Bring a design or just a photo.",
  },
  {
    Icon: Users,
    title: "Full room design",
    price: "From $900 per room",
    body: "A designer builds the layout with you, specifies every finish and refines it until it's right — all in the studio.",
  },
  {
    Icon: Truck,
    title: "Sourcing & installation",
    price: `${Math.round(DELIVERY_RATE * 100)}% · min ${formatPrice(DELIVERY_MINIMUM)}`,
    body: "We order, deliver, assemble and place every piece, and finish walls and floors with trusted installers.",
  },
];

// Counted from the live data, not marketing copy.
const facts = [
  { value: furniture.length, label: "pieces modelled in 3D at true size" },
  { value: TEMPLATES.length, label: "furnished starting layouts" },
  { value: FLOOR_MATERIALS.length + WALL_MATERIALS.length, label: "floor and wall finishes" },
  { value: 1, label: "working day to reply to every request" },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About DreamRoom"
        title={
          <>
            Design you can <em className="text-walnut">walk into.</em>
          </>
        }
        description="We believe people should see their room before they buy it — at true scale, in real light, at a price they understand."
      />

      {/* Story */}
      <section aria-labelledby="story" className="bg-ivory py-block md:py-block-lg">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          {/* Editorial collage: the main room, an arch-topped detail above it and a second room
              overlapping its corner, each on its own parallax depth. */}
          <Reveal className="lg:col-span-6">
            <div className="story-collage relative pb-[14%]">
              <span aria-hidden className="story-outline" />
              <div data-depth="-16" className="float relative w-[72%]">
                <Tilt>
                  <div className="tilt-frame relative aspect-[4/5] overflow-hidden rounded-card bg-sand">
                    <Image
                      src={projects[0].image}
                      alt="A finished living room with oak floors and a low linen sofa"
                      fill
                      preload
                      fetchPriority="high"
                      sizes="(min-width: 1024px) 33vw, 72vw"
                      className="tilt-media object-cover"
                    />
                    <span aria-hidden className="glare" />
                  </div>
                </Tilt>
              </div>

              <figure data-depth="14" className="absolute top-0 right-[1%] w-[25%]">
                <div className="arch-frame relative aspect-[3/4] overflow-hidden bg-sand ring-6 ring-ivory shadow-xl shadow-ink/15">
                  <Image src={projects[2].image} alt="" fill sizes="(min-width: 1024px) 12vw, 25vw" className="object-cover" />
                </div>
              </figure>

              <figure data-depth="10" className="absolute right-0 bottom-0 w-[50%]">
                <Tilt max={5}>
                  <div className="tilt-frame relative aspect-[4/5] overflow-hidden rounded-card border-8 border-ivory bg-sand">
                    <Image
                      src={projects[1].image}
                      alt={`${projects[1].title}, a bedroom in ${projects[1].location}`}
                      fill
                      sizes="(min-width: 1024px) 23vw, 50vw"
                      className="tilt-media object-cover"
                    />
                    <span aria-hidden className="glare" />
                  </div>
                </Tilt>
                <figcaption className="mt-3 hidden text-note text-stone sm:block">
                  <span className="font-semibold text-ink">{projects[1].title}</span> · {projects[1].location}
                </figcaption>
              </figure>

              <div data-depth="8" className="raised absolute bottom-[3%] left-[3%] rounded-card px-4 py-3 sm:px-6 sm:py-5">
                <p className="font-display text-display-sm leading-none tabular-nums text-ink sm:text-display-md">{furniture.length}</p>
                <p className="mt-1.5 max-w-[8.5rem] text-note leading-snug text-stone sm:max-w-[11rem]">pieces modelled in 3D at true size</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6">
            <p data-depth="12" className="eyebrow text-oak">
              Our story
            </p>
            <h2 id="story" data-depth="6" className="mt-4 font-display text-display-md text-ink">
              It started with a sofa that didn&rsquo;t fit.
            </h2>
            <div className="mt-6 space-y-4 text-lead leading-relaxed text-stone">
              <p>
                Every designer knows the moment: the client loved the drawing, approved the swatches — and the room still surprised them on
                delivery day. Too big, too dark, not quite the colour they imagined.
              </p>
              <p>
                DreamRoom began in a small Copenhagen studio as a way to close that gap. Instead of mood boards and floor plans, clients
                walk around their actual room in 3D, try the actual pieces in the actual finishes, and watch the budget move with every
                change.
              </p>
              <p>
                The studio does the visualising. Our designers do what software can&rsquo;t: listen, edit, and make the room work for the
                way you live.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy" className="bg-linen py-block md:py-block-lg">
        <Container>
          <p data-depth="12" className="eyebrow text-oak">
            Philosophy
          </p>
          <h2 id="philosophy" data-depth="6" className="mt-4 max-w-2xl font-display text-display-md text-ink">
            Three things we won&rsquo;t compromise on.
          </h2>
          <Reveal stagger={0.12} className="mt-12 grid gap-10 md:grid-cols-3">
            {principles.map(({ Icon, title, body }) => (
              <div key={title} data-reveal>
                <span aria-hidden className="icon-tile size-14">
                  <Icon strokeWidth={1.3} className="size-7 text-oak" />
                </span>
                <h3 className="mt-5 font-display text-title-lg leading-tight text-ink">{title}</h3>
                <p className="mt-3 text-body leading-relaxed text-stone">{body}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Services */}
      <section aria-labelledby="services" className="bg-ivory py-block md:py-block-lg">
        <Container>
          <p data-depth="12" className="eyebrow text-oak">
            Services
          </p>
          <h2 id="services" data-depth="6" className="mt-4 max-w-2xl font-display text-display-md text-ink">
            As much or as little help as you want.
          </h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ Icon, title, price, body }) => (
              <li key={title}>
                <Tilt max={5} className="group h-full">
                  <div className="raised flex h-full flex-col rounded-card p-7">
                    <span aria-hidden className="icon-tile size-11">
                      <Icon strokeWidth={1.4} className="size-5 text-oak" />
                    </span>
                    <h3 className="mt-5 text-lead font-semibold text-ink">{title}</h3>
                    <p className="mt-1 text-ui font-semibold tabular-nums text-walnut">{price}</p>
                    <p className="mt-3 text-body-sm leading-relaxed text-stone">{body}</p>
                  </div>
                </Tilt>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Team */}
      <section aria-labelledby="team" className="bg-linen py-block md:py-block-lg">
        <Container>
          <p data-depth="12" className="eyebrow text-oak">
            The team
          </p>
          <h2 id="team" data-depth="6" className="mt-4 max-w-2xl font-display text-display-md text-ink">
            Architects, designers and one very particular 3D engineer.
          </h2>
          {/* Arch-topped portraits on a staggered line (every second one drops), echoing the
              arched doorways in the projects. */}
          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
            {team.map((person, index) => (
              <li key={person.name} className="sm:even:mt-16 lg:even:mt-24">
                <Tilt>
                  <div className="team-portrait relative">
                    <div className="arch-frame tilt-frame relative aspect-[4/5] overflow-hidden bg-sand">
                      <Image
                        src={person.image}
                        alt={`Portrait of ${person.name}`}
                        fill
                        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
                        className="tilt-media object-cover"
                      />
                      <span aria-hidden className="glare" />
                    </div>
                    <span
                      aria-hidden
                      className="absolute -bottom-5 left-5 grid size-11 place-items-center rounded-full bg-ivory font-display text-lead tabular-nums text-walnut shadow-lg shadow-ink/15"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="lift mt-9 font-display text-title leading-tight text-ink">{person.name}</h3>
                  <p className="mt-1 text-ui font-semibold text-walnut">{person.role}</p>
                  <p className="mt-3 text-body-sm leading-relaxed text-stone">{person.bio}</p>
                </Tilt>
              </li>
            ))}
          </ul>
          <p className="mt-16 text-note text-stone">Team members are illustrative for this demo build; portraits from Unsplash.</p>
          <p className="mt-2 text-note text-stone">
            Homepage 3D furniture: &ldquo;Glam Velvet Sofa&rdquo; &copy; 2021 Wayfair, LLC, licensed{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" className="underline underline-offset-2 hover:text-ink">
              CC BY 4.0
            </a>{" "}
            (via the Khronos glTF sample models); armchair, coffee table and side table from{" "}
            <a href="https://polyhaven.com" className="underline underline-offset-2 hover:text-ink">
              Poly Haven
            </a>{" "}
            (CC0).
          </p>
        </Container>
      </section>

      {/* Why DreamRoom */}
      <section aria-labelledby="why" className="bg-charcoal py-20 text-ivory md:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p data-depth="12" className="eyebrow text-oat">
              Why DreamRoom
            </p>
            <h2 id="why" data-depth="6" className="mt-4 font-display text-display-md">
              Fewer surprises on delivery day.
            </h2>
            <p className="mt-5 text-body leading-relaxed text-ivory/70">
              You see the room before it exists, the estimate before you commit, and a designer before anything is ordered.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/studio" variant="light" arrow>
                Open the 3D studio
              </Button>
              <Button href="/contact" variant="outline-light">
                Book a consultation
              </Button>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-3 self-end lg:col-span-6 lg:col-start-7">
            {facts.map((fact) => (
              <div key={fact.label} className="raised-dark rounded-card p-6 md:p-8">
                <dt className="sr-only">{fact.label}</dt>
                <dd data-depth="8" className="font-display text-6xl leading-none tabular-nums">
                  {fact.value}
                </dd>
                <dd className="mt-3 text-ui leading-snug text-ivory/65">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}
