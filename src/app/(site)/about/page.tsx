import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Box, Eye, Handshake, Ruler, Truck, Users } from "lucide-react";
import { furniture } from "@/lib/data/furniture";
import { projects } from "@/lib/data/projects";
import { rooms } from "@/lib/data/rooms";
import { team } from "@/lib/data/team";
import { DELIVERY_MINIMUM, DELIVERY_RATE } from "@/lib/calculations/budget";
import { TEMPLATES } from "@/lib/studio/templates";
import { FLOOR_MATERIALS, WALL_MATERIALS } from "@/lib/data/materials";
import { formatPrice } from "@/lib/utils/format";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SoftReveal } from "@/components/rooms/SoftReveal";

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

/** Soft washes of colour, one per section; each section fades in from the one before. */
const WASH = {
  intro: "#f3ede4", // linen
  story: "#f6f0e8", // warm linen
  philosophy: "#eff1e9", // sage mist
  services: "#f5edea", // faint blush
  team: "#edf0ef", // morning mist
};
const wash = (from: string, to: string): CSSProperties => ({ background: `linear-gradient(180deg, ${from} 0, ${to} 16rem)` });

/** The four finished rooms that cross-fade in the intro's arch. */
const introRooms = projects.slice(0, 4);

/**
 * The About page, calm on purpose (like Rooms and Projects): slow cross-fading
 * rooms in the intro, soft washes between sections, gentle fade-ins and no
 * tilting, spinning or parallax. Styles are `.about-*`, `.rooms-*` and
 * `.soft-reveal` in globals.css.
 */
export default function AboutPage() {
  return (
    <>
      <header className="pb-16 pt-36 md:pb-24 md:pt-44" style={{ backgroundColor: WASH.intro }}>
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6 flex animate-settle items-center gap-3 text-oak">
              <span aria-hidden className="h-px w-8 bg-current opacity-60" />
              About DreamRoom
            </p>
            <h1 className="max-w-3xl animate-settle font-display text-display-xl text-ink" style={{ animationDelay: "80ms" }}>
              Design you can <em className="text-walnut">walk into.</em>
            </h1>
            <p className="mt-8 max-w-xl animate-settle text-lead leading-relaxed text-stone md:text-lg" style={{ animationDelay: "180ms" }}>
              We believe people should see their room before they buy it — at true scale, in real light, at a price they understand.
            </p>
            <div className="mt-10 flex animate-settle flex-wrap gap-3" style={{ animationDelay: "280ms" }}>
              <Link href="/studio" className="rooms-soft-btn">
                Open the 3D studio
              </Link>
              <Link href="/contact" className="rooms-soft-btn rooms-soft-btn-quiet">
                Meet a designer
              </Link>
            </div>
          </div>

          {/* Finished rooms, one after another, slowly drifting closer as each fades in. */}
          <div aria-hidden className="relative mx-auto w-full max-w-sm animate-settle lg:col-span-5 lg:max-w-none" style={{ animationDelay: "200ms" }}>
            <div className="rooms-arch relative aspect-[4/5] overflow-hidden bg-sand">
              {introRooms.map((project, index) => (
                <figure key={project.id} className="rooms-slide absolute inset-0 m-0" style={{ "--i": index } as CSSProperties}>
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 36vw, 384px"
                    className="rooms-slide-photo object-cover"
                  />
                  <figcaption className="rooms-caption">
                    {project.title}
                    <span className="font-sans text-micro uppercase tracking-[0.14em] text-stone">{project.location.split(",")[0]}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Container>
      </header>

      {/* Story */}
      <section aria-labelledby="story" className="py-block md:py-block-lg" style={wash(WASH.intro, WASH.story)}>
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <SoftReveal className="lg:col-span-6">
            <div className="relative pb-10 pr-6 sm:pr-10">
              <div className="rooms-photo relative aspect-[5/6] overflow-hidden rounded-[28px] bg-sand">
                <Image
                  src={rooms[0].image}
                  alt="A calm living room with oak floors and a low linen sofa"
                  fill
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="rooms-breathe object-cover"
                />
              </div>
              <div className="about-portrait absolute -bottom-2 right-0 w-[38%] overflow-hidden ring-6 ring-ivory">
                <div className="relative aspect-[3/4] bg-sand">
                  <Image src={projects[4].image} alt="" fill sizes="(min-width: 1024px) 15vw, 36vw" className="object-cover" />
                </div>
              </div>
              <div className="about-note about-float absolute left-4 top-4 px-5 py-4 sm:left-6 sm:top-6">
                <p className="font-display text-title leading-none tabular-nums text-ink sm:text-display-md">{furniture.length}</p>
                <p className="mt-1.5 max-w-[9rem] text-note leading-snug text-stone">pieces modelled in 3D at true size</p>
              </div>
            </div>
          </SoftReveal>

          <div className="lg:col-span-6">
            <SoftReveal>
              <p className="eyebrow text-oak">Our story</p>
              <h2 id="story" className="mt-4 font-display text-display-md text-ink">
                It started with a sofa that didn&rsquo;t fit.
              </h2>
            </SoftReveal>
            <SoftReveal order={1} className="mt-6 space-y-4 text-lead leading-relaxed text-stone">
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
            </SoftReveal>
          </div>
        </Container>
      </section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy" className="py-block md:py-block-lg" style={wash(WASH.story, WASH.philosophy)}>
        <Container>
          <SoftReveal>
            <p className="eyebrow text-oak">Philosophy</p>
            <h2 id="philosophy" className="mt-4 max-w-2xl font-display text-display-md text-ink">
              Three things we won&rsquo;t compromise on.
            </h2>
          </SoftReveal>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {principles.map(({ Icon, title, body }, index) => (
              <li key={title}>
                <SoftReveal order={index} className="h-full">
                  <div className="about-card h-full p-8">
                    <span aria-hidden className="about-icon size-14">
                      <Icon strokeWidth={1.3} className="size-6 text-oak" />
                    </span>
                    <h3 className="mt-6 font-display text-title-lg leading-tight text-ink">{title}</h3>
                    <p className="mt-3 text-body-sm leading-relaxed text-stone">{body}</p>
                  </div>
                </SoftReveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services */}
      <section aria-labelledby="services" className="py-block md:py-block-lg" style={wash(WASH.philosophy, WASH.services)}>
        <Container>
          <SoftReveal>
            <p className="eyebrow text-oak">Services</p>
            <h2 id="services" className="mt-4 max-w-2xl font-display text-display-md text-ink">
              As much or as little help as you want.
            </h2>
          </SoftReveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ Icon, title, price, body }, index) => (
              <li key={title}>
                <SoftReveal order={index} className="h-full">
                  <div className="about-card flex h-full flex-col p-7">
                    <span aria-hidden className="about-icon size-12">
                      <Icon strokeWidth={1.4} className="size-5 text-oak" />
                    </span>
                    <h3 className="mt-6 text-lead font-semibold text-ink">{title}</h3>
                    <p className="mt-2">
                      <span className="about-price tabular-nums">{price}</span>
                    </p>
                    <p className="mt-4 text-body-sm leading-relaxed text-stone">{body}</p>
                  </div>
                </SoftReveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Team */}
      <section aria-labelledby="team" className="py-block md:py-block-lg" style={wash(WASH.services, WASH.team)}>
        <Container>
          <SoftReveal>
            <p className="eyebrow text-oak">The team</p>
            <h2 id="team" className="mt-4 max-w-2xl font-display text-display-md text-ink">
              Architects, designers and one very particular 3D engineer.
            </h2>
          </SoftReveal>
          {/* Arch-topped portraits on a gentle wave (every second one sits a little lower). */}
          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
            {team.map((person, index) => (
              <li key={person.name} className="about-person sm:even:mt-10 lg:even:mt-14">
                <SoftReveal order={index}>
                  <div className="relative">
                    <div className="about-portrait relative aspect-[4/5] overflow-hidden bg-sand">
                      <Image
                        src={person.image}
                        alt={`Portrait of ${person.name}`}
                        fill
                        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
                        className="about-portrait-photo object-cover"
                      />
                    </div>
                    <span
                      aria-hidden
                      className="about-note absolute -bottom-5 left-5 grid size-11 place-items-center rounded-full font-display text-lead tabular-nums text-walnut"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-9 font-display text-title leading-tight text-ink">{person.name}</h3>
                  <p className="mt-1 text-ui font-semibold text-walnut">{person.role}</p>
                  <p className="mt-3 text-body-sm leading-relaxed text-stone">{person.bio}</p>
                </SoftReveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Why DreamRoom */}
      <section aria-labelledby="why" className="bg-charcoal py-20 text-ivory md:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <SoftReveal className="lg:col-span-5">
            <p className="eyebrow text-oat">Why DreamRoom</p>
            <h2 id="why" className="mt-4 font-display text-display-md">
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
          </SoftReveal>
          <dl className="grid grid-cols-2 gap-3 self-end lg:col-span-6 lg:col-start-7">
            {facts.map((fact, index) => (
              // SoftReveal renders one div, which is how a <dl> groups each term with its values.
              <SoftReveal key={fact.label} order={index} className="rounded-[24px] bg-ivory/[0.06] p-6 ring-1 ring-ivory/10 md:p-8">
                <dt className="sr-only">{fact.label}</dt>
                <dd className="font-display text-6xl leading-none tabular-nums">{fact.value}</dd>
                <dd className="mt-3 text-ui leading-snug text-ivory/65">{fact.label}</dd>
              </SoftReveal>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}
