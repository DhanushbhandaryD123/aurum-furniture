import type { JournalPost } from "@/types";

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const journal: JournalPost[] = [
  {
    slug: "why-we-air-dry-for-three-years",
    title: "Why we air-dry our slabs for three years",
    excerpt:
      "Kiln-drying takes three weeks. We take three years. Here's what the slow way buys you — and why a table that cracks in year two was always going to.",
    category: "Craft",
    date: "2026-05-18",
    readMinutes: 6,
    image: img("photo-1611021061285-19f9c17f4b0b"),
    body: [
      "Walk through our yard in Udupi and you'll see stacks of acacia and teak slabs separated by stickers — thin battens that let coastal air move between every board. Some of those stacks have been there since 2023. They are not forgotten. They are becoming furniture.",
      "Wood holds water the way a sponge does: fast to take on, slow to release evenly. Kiln-drying forces moisture out in weeks, but it dries the outside faster than the core. The board looks stable. Then it lands in an air-conditioned Bengaluru flat, the core finally catches up, and eighteen months later a hairline check opens down the middle of your dining table.",
      "Air-drying costs us warehouse space, working capital and patience. It gives the wood time to reach equilibrium all the way through — the moisture gradient between core and surface flattens to almost nothing. When we finally mill a three-year slab, it stays where we put it.",
      "This is the least visible thing we do and the most important. You cannot see three years of waiting in a finished table. You can only see its absence, later, in someone else's.",
    ],
  },
  {
    slug: "how-to-place-a-sofa",
    title: "Stop pushing your sofa against the wall",
    excerpt:
      "The single most common layout mistake we see in customer photos — and the 60-centimetre fix that makes a living room feel twice as considered.",
    category: "Rooms",
    date: "2026-04-22",
    readMinutes: 4,
    image: img("photo-1586023492125-27b2c045efd7"),
    body: [
      "When customers send us photos of the Kanmani in their homes, nine out of ten have the sofa pressed flat against the longest wall, facing a TV across an empty sea of floor. The room reads like a waiting area.",
      "Pull the sofa 60 to 80 centimetres off the wall. Put a slim console behind it — a lamp, a plant, a place for a glass. Suddenly the sofa defines a room within the room, the walkway behind it makes the space feel larger, and the lamp gives you an evening light source at exactly the height conversation happens.",
      "Furniture placed with air around it says: this arrangement was chosen. Furniture pushed to the perimeter says: we're still deciding. You already own everything you need to make this change tonight.",
    ],
  },
  {
    slug: "the-case-for-brass",
    title: "The case for brass in a humid climate",
    excerpt:
      "Chrome pits, powder-coat chips, and lacquer clouds. Brass just gets older. A short defence of the only metal we put our name on.",
    category: "Materials",
    date: "2026-03-09",
    readMinutes: 5,
    image: img("photo-1618220179428-22790b461013"),
    body: [
      "Everything we make lives within reach of the Arabian Sea, so we test hardware the honest way: we leave it on the workshop windowsill through a monsoon. Chrome pits by August. Powder coating chips at the screw heads. Lacquered finishes cloud like an old watch crystal.",
      "Unlacquered brass does something different — it darkens. Fingerprints, salt air and time build a patina that deepens from bright gold to a soft, complicated bronze. Nothing is failing; the metal is recording its use. Polish it back to bright in ten minutes with lemon and salt, or let it keep its diary. Both are correct.",
      "That's why every Aurum & Ash pull, leveller and inlay is solid brass, never plated. Plating is a promise the surface makes and the core can't keep. Solid brass is the same metal all the way through — like everything else we build.",
    ],
  },
  {
    slug: "a-home-in-manipal",
    title: "At home: a professor's flat in Manipal",
    excerpt:
      "Fourteen hundred square feet, two thousand books, and a Kundapura chair positioned to catch the 4 p.m. light. A visit to a favourite customer.",
    category: "Homes",
    date: "2026-02-14",
    readMinutes: 7,
    image: img("photo-1522708323590-d24dbb6b0267"),
    body: [
      "Dr. Prabha Nayak has taught literature for thirty-one years, and her flat reads like her syllabus: dense, warm, and organised by a logic that reveals itself slowly. The Manipal bookshelf we delivered in 2024 holds roughly a tenth of her library. 'The rest,' she says, 'are in conversation with the floor.'",
      "Her Kundapura chair sits at a precise angle to the western window. 'I moved it eleven times in the first week. Then the light told me where it goes.' The leather headrest carries a visible darkening where three decades of afternoon reading will eventually be recorded — two years of it already there.",
      "We asked what she'd tell someone furnishing a first home. She didn't hesitate: 'Buy slowly. A room assembled in a weekend looks like it. A room assembled over years looks like you.'",
    ],
  },
];

export const bySlugJournal = (slug: string) => journal.find((p) => p.slug === slug);
