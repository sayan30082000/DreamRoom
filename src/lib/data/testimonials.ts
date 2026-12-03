import type { Testimonial } from "@/types";
import { unsplash } from "@/lib/utils/images";

/**
 * Demo testimonials for the portfolio build — fictional clients, shown with
 * stock photos (Unsplash) of people at home and labelled "Sample" on the site.
 */
export const testimonials: Testimonial[] = [
  {
    id: "amira-jonas",
    quote:
      "We'd been arguing about the sofa for months. Seeing it in our own living room, at the right size and in three fabrics, settled it in ten minutes.",
    name: "Amira & Jonas K.",
    project: "Living room",
    location: "Copenhagen",
    image: unsplash("1655759738595-418970010986", 900),
    tint: "#e9dfd0",
  },
  {
    id: "priya",
    quote:
      "The live budget changed how I shopped. I could swap a marble floor for oak and immediately see what it saved me — no spreadsheets, no surprises.",
    name: "Priya Raman",
    project: "Kitchen renovation",
    location: "Singapore",
    image: unsplash("1556911073-a6e37cb3a1c3", 900),
    tint: "#e3e7dc",
  },
  {
    id: "daniel",
    quote:
      "I sent the design to my contractor and my mother on the same afternoon. Both understood exactly what I wanted, which has never happened before.",
    name: "Daniel Okafor",
    project: "Home office",
    location: "Lagos",
    image: unsplash("1758874573402-d0b928c95dd2", 900),
    tint: "#e2e6e6",
  },
  {
    id: "sofia",
    quote:
      "Our designer took the room I'd built in the studio and refined it rather than starting over. The final quote landed within four percent of my estimate.",
    name: "Sofia Marchetti",
    project: "Bedroom suite",
    location: "Milan",
    image: unsplash("1603480222353-dc7745f58999", 900),
    tint: "#efe2dc",
  },
  {
    id: "the-haddads",
    quote:
      "With a toddler, every corner matters. We tried four layouts on a Sunday night and picked the one that left a clear runway from the sofa to the door.",
    name: "Lina & Omar Haddad",
    project: "Family living room",
    location: "Dubai",
    image: unsplash("1677028096641-95e983394711", 900),
    tint: "#ece3d3",
    rating: 5,
  },
  {
    id: "mei",
    quote:
      "I wanted a reading corner for me and the cat. The studio showed the armchair would block the radiator before I bought it, so we moved it to the window.",
    name: "Mei Tanaka",
    project: "Reading nook",
    location: "Osaka",
    image: unsplash("1668656379942-920e753667b3", 900),
    tint: "#e5e0ea",
    rating: 4,
  },
  {
    id: "lucas",
    quote:
      "Ten people around one table used to mean folding chairs. The plan found room for an extension leaf and a bench, and dinner parties are easy now.",
    name: "Lucas Ferreira",
    project: "Dining room",
    location: "Lisbon",
    image: unsplash("1683537277115-502a6eecb6ef", 900),
    tint: "#efe4d6",
  },
  {
    id: "hannah",
    quote:
      "I'm not good at picturing things. Walking through my own flat in 3D, in evening light, was the first time I felt sure before spending anything.",
    name: "Hannah Weber",
    project: "Living room",
    location: "Vienna",
    image: unsplash("1681395069473-f5bef0262754", 900),
    tint: "#e4e9e3",
    rating: 5,
  },
];
