import Image from "next/image";
import Link from "next/link";
import { Rotate3d } from "lucide-react";
import { featuredFurniture } from "@/lib/data/furniture";
import { categoryLabel, productHref } from "@/lib/data/catalog";
import { formatPrice } from "@/lib/utils/format";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tilt } from "@/components/ui/Tilt";
import { MeasureLines } from "@/components/furniture/MeasureLines";
import { Carousel } from "./Carousel";

/** Materials that run through the catalogue, for the ribbon under the heading. */
const MATERIALS = [
  "Wool bouclé",
  "Solid white oak",
  "Honed travertine",
  "Belgian linen",
  "Aniline leather",
  "Brushed brass",
  "Carrara marble",
  "Hand-thrown stoneware",
];

export function FeaturedFurniture() {
  return (
    <section aria-labelledby="collection-title" className="collection-scope overflow-hidden bg-ivory py-section md:py-section-lg">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="The collection"
            title={<span id="collection-title">Pieces made to live with.</span>}
            description="Every piece in the studio is a real product with real dimensions, real finishes and a real price."
          />
        </Reveal>
      </Container>

      {/* A slow ribbon of the materials the pieces are made from. Decorative; the list is written twice so it loops. */}
      <div aria-hidden className="mt-12 select-none border-y border-line py-4 md:mt-14 md:py-5">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <p key={copy} className="flex shrink-0 items-center">
              {MATERIALS.map((material) => (
                <span key={material} className="flex items-center whitespace-nowrap font-display text-display-sm italic text-walnut/70">
                  {material}
                  <span className="mx-7 size-1.5 rotate-45 bg-oak/50 md:mx-10" />
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>

      <Reveal stagger={0.08}>
        <Carousel
          label="Featured furniture"
          className="mt-12 md:mt-14"
          footer={
            <Button href="/furniture" variant="ghost" arrow>
              Browse all furniture
            </Button>
          }
        >
          {featuredFurniture.map((item) => (
            // Whole cards fill the row: 1 per view on phones, 2 on tablets, 3 on laptops, 4 on wide screens (gap-6 = 1.5rem).
            <article
              key={item.id}
              data-reveal
              className="collection-card group shrink-0 grow-0 basis-full snap-start sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)] xl:basis-[calc((100%-4.5rem)/4)]"
            >
              <Tilt>
                <Link
                  href={productHref(item.id)}
                  className="tilt-frame relative block overflow-hidden rounded-card bg-sand"
                  aria-label={item.name}
                >
                  <div className="drift-media relative aspect-[4/5]">
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(min-width: 1280px) 320px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="tilt-media object-cover"
                      />
                    )}
                  </div>
                  <MeasureLines width={item.dimensions.w} height={item.dimensions.h} tone="photo" />
                  <span aria-hidden className="glare" />
                  <span className="chip-3d eyebrow absolute left-4 top-4 z-[3] rounded-full bg-ivory/85 px-3 py-1.5 text-tiny text-ink backdrop-blur-sm">
                    {categoryLabel(item.category)}
                  </span>
                  {/* With a mouse: a hint that the piece opens in 3D rises in on hover. */}
                  <span className="pointer-events-none absolute bottom-4 left-4 z-[3] hidden translate-y-2 items-center gap-2 rounded-full bg-ink/80 px-3.5 py-2 text-caption font-semibold text-ivory opacity-0 backdrop-blur-sm transition-[opacity,translate] duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 pointer-fine:flex">
                    <Rotate3d aria-hidden strokeWidth={1.6} className="size-3.5" />
                    Explore in 3D
                  </span>
                </Link>
                <div className="lift mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow text-stone">{item.collection} collection</p>
                    <h3 className="mt-2 font-display text-title leading-none text-ink">{item.name}</h3>
                  </div>
                  <p className="pt-5 text-body font-semibold tabular-nums text-ink">{formatPrice(item.price)}</p>
                </div>
                <p className="mt-2 text-sm text-stone">{item.materials[0]}</p>
                <div className="mt-4 flex items-center gap-1.5">
                  {item.colors.map((color) => (
                    <span
                      key={color.name}
                      title={color.name}
                      className="size-3.5 rounded-full ring-1 ring-ink/10"
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                  <span className="ml-2 text-xs text-stone">
                    {item.colors.length} {item.colors.length === 1 ? "finish" : "finishes"}
                  </span>
                </div>
              </Tilt>
            </article>
          ))}
        </Carousel>
      </Reveal>
    </section>
  );
}
