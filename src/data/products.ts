import type { Product, ProductImage, ProductReview, ProductVariantGroup } from "@/types/product";

/**
 * Product catalogue — one product per sub-category from the brand's category sheet.
 * Replace names, prices, descriptions and images with the real catalogue — or swap the
 * data-access layer in `src/lib/products.ts` to read from an API/CMS; the rest of the app
 * only consumes the `Product` type.
 *
 * Images live at /public/images/products/<slug>-1|2|3.svg (generated placeholders —
 * see scripts/generate-images.mjs). Drop real photos in and update `gallery()` to switch.
 */

function gallery(slug: string, name: string): ProductImage[] {
  return [
    { src: `/images/products/${slug}-1.svg`, alt: `${name} — front view` },
    { src: `/images/products/${slug}-2.svg`, alt: `${name} — close-up of handmade detail` },
    { src: `/images/products/${slug}-3.svg`, alt: `${name} — styled at home` },
  ];
}

const sampleReviews: ProductReview[] = [
  {
    id: "r1",
    author: "Ananya S.",
    location: "Ahmedabad",
    rating: 5,
    title: "Even more beautiful in person",
    body: "The finish and detailing are lovely — you can tell it was made by hand with a lot of care. Packed beautifully too.",
    date: "2026-10-12",
  },
  {
    id: "r2",
    author: "Rohan M.",
    location: "Pune",
    rating: 4,
    title: "Perfect gift",
    body: "Ordered it as a surprise and it was a big hit. Took a few extra days since it's made to order, but worth the wait.",
    date: "2026-09-03",
  },
  {
    id: "r3",
    author: "Priya K.",
    location: "Mumbai",
    rating: 5,
    title: "Will order again",
    body: "Exactly as shown, and the maker was happy to adjust the colours for me. Highly recommend.",
    date: "2026-08-21",
  },
];

/* ---------- per-category defaults ---------- */
const categoryDefaults: Record<string, Pick<Product, "artisan" | "handmadeDetails" | "materials"> & { care: string }> = {
  resin: {
    artisan: { name: "Crafty World Resin Studio", location: "Ahmedabad, India" },
    materials: ["epoxy resin"],
    care: "Wipe with a soft dry cloth. Keep away from direct sunlight and heat.",
    handmadeDetails: ["Poured and cured by hand over 48–72 hours", "Real dried flowers, flakes and pigments", "Each piece has its own unique pattern"],
  },
  candles: {
    artisan: { name: "Crafty World Candle Studio", location: "Ahmedabad, India" },
    materials: ["soy wax"],
    care: "Trim the wick to 5 mm before each burn. Never leave a burning candle unattended.",
    handmadeDetails: ["Hand-poured in small batches", "Lead-free cotton wick", "Lightly fragranced with skin-safe oils"],
  },
  sketches: {
    artisan: { name: "Crafty World Art Desk", location: "Ahmedabad, India" },
    materials: ["graphite", "cartridge paper"],
    care: "Keep away from moisture. Framed sketches can be wiped with a dry cloth.",
    handmadeDetails: ["Drawn entirely by hand from your photo", "Digital preview shared for approval before dispatch", "Signed by the artist"],
  },
  paintings: {
    artisan: { name: "Crafty World Art Desk", location: "Ahmedabad, India" },
    materials: ["acrylic", "canvas"],
    care: "Dust gently with a soft brush. Avoid direct sunlight.",
    handmadeDetails: ["Original, one-of-a-kind painting", "Varnished for protection", "Ready to hang"],
  },
  bouquets: {
    artisan: { name: "Crafty World Bouquet Studio", location: "Ahmedabad, India" },
    materials: ["wrapping paper", "satin ribbon"],
    care: "Keep in a cool, dry place away from direct sunlight.",
    handmadeDetails: ["Arranged and wrapped by hand", "Personal message card included", "Packed in a protective box"],
  },
  "velvet-pipes": {
    artisan: { name: "Crafty World Velvet Studio", location: "Ahmedabad, India" },
    materials: ["velvet pipe cleaner"],
    care: "Dust lightly. Reshape petals gently with your fingers if they bend.",
    handmadeDetails: ["Twisted and shaped by hand", "Everlasting — never wilts", "Colours can be customised on request"],
  },
  hampers: {
    artisan: { name: "Crafty World Gifting", location: "Ahmedabad, India" },
    materials: ["wicker basket"],
    care: "Consume edible items before the date printed on each pack.",
    handmadeDetails: ["Curated and packed by hand", "Handmade rakhi included", "Personal note card included"],
  },
  festive: {
    artisan: { name: "Crafty World Festive Studio", location: "Ahmedabad, India" },
    materials: ["mixed media"],
    care: "Store in the box provided to reuse year after year.",
    handmadeDetails: ["Hand-painted and decorated", "Made in small festive batches", "Gift-ready packaging"],
  },
  "other-products": {
    artisan: { name: "Crafty World Studio", location: "Ahmedabad, India" },
    materials: ["pearls", "metal"],
    care: "Wipe with a dry cloth. Store in the box provided.",
    handmadeDetails: ["Strung and assembled by hand", "Every pearl hand-placed", "Gift-ready packaging"],
  },
  customised: {
    artisan: { name: "Crafty World Studio", location: "Ahmedabad, India" },
    materials: ["as per design"],
    care: "Care instructions are shared with your finished piece.",
    handmadeDetails: ["Designed around your photo and idea", "Preview shared before we make it", "Made to order by hand"],
  },
};

/* ---------- builder ---------- */
interface ProductSeed {
  id: number;
  slug: string;
  name: string;
  category: string;
  productType: string;
  price: number;
  compareAtPrice?: number;
  shortDescription: string;
  description: string;
  size: string;
  materials?: string[];
  variants?: ProductVariantGroup[];
  stock?: number;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  popularity: number;
  rating?: number;
  reviewCount?: number;
  createdAt: string;
  reviews?: boolean;
}

function product(seed: ProductSeed): Product {
  const defaults = categoryDefaults[seed.category];
  const materials = seed.materials ?? defaults.materials;
  return {
    id: `p-${String(seed.id).padStart(3, "0")}`,
    slug: seed.slug,
    name: seed.name,
    shortDescription: seed.shortDescription,
    description: seed.description,
    price: seed.price,
    compareAtPrice: seed.compareAtPrice,
    category: seed.category,
    productType: seed.productType,
    materials,
    images: gallery(seed.slug, seed.name),
    variants: seed.variants,
    stock: seed.stock ?? 20,
    isBestSeller: seed.isBestSeller,
    isTrending: seed.isTrending,
    isNew: seed.isNew,
    popularity: seed.popularity,
    rating: seed.rating ?? 4.7,
    reviewCount: seed.reviewCount ?? 24,
    createdAt: seed.createdAt,
    specifications: [
      { label: "Size", value: seed.size },
      { label: "Material", value: materials.map((item) => item[0].toUpperCase() + item.slice(1)).join(", ") },
      { label: "Care", value: defaults.care },
    ],
    artisan: defaults.artisan,
    handmadeDetails: defaults.handmadeDetails,
    reviews: seed.reviews ? sampleReviews : undefined,
  };
}

const colour = (...options: string[]): ProductVariantGroup => ({ name: "Colour", options });
const frame: ProductVariantGroup = { name: "Frame", options: ["Without Frame", "With Frame"] };

export const products: Product[] = [
  /* ----- Resin ----- */
  product({
    id: 1, slug: "ocean-resin-wall-clock", name: "Ocean Resin Wall Clock", category: "resin", productType: "wall-clock",
    price: 1899, compareAtPrice: 2299, size: "Ø 30 cm",
    shortDescription: "Ocean-wave resin clock with gold flakes and a silent movement.",
    description: "Layers of teal and white resin are poured and pulled by hand to recreate breaking waves, then finished with gold flakes and a silent sweep movement. A statement piece for the living room.",
    materials: ["epoxy resin", "MDF base"], variants: [{ name: "Size", options: ["30 cm", "40 cm"] }, colour("Ocean Teal", "Lavender", "Rose Pink")],
    isBestSeller: true, isTrending: true, popularity: 98, rating: 4.9, reviewCount: 142, createdAt: "2026-06-10", reviews: true,
  }),
  product({
    id: 2, slug: "pressed-flower-photo-frame", name: "Pressed Flower Photo Frame", category: "resin", productType: "photo-frame",
    price: 899, size: "20 × 25 cm (fits 4 × 6 in photo)",
    shortDescription: "Resin frame with real pressed flowers — we print and set your photo.",
    description: "Real dried flowers and gold flakes are set into a glossy resin border. Share your favourite photo with us after ordering and we'll print it and seal it into the frame for you.",
    isBestSeller: true, popularity: 93, rating: 4.8, reviewCount: 88, createdAt: "2026-05-02", reviews: true,
  }),
  product({
    id: 3, slug: "lavender-resin-mobile-stand", name: "Lavender Resin Mobile Stand", category: "resin", productType: "stands",
    price: 549, size: "10 × 8 × 12 cm",
    shortDescription: "Sturdy mobile stand with florals and gold flakes.",
    description: "A sturdy resin stand that holds your phone at the perfect viewing angle, decorated with dried flowers and shimmering flakes.",
    variants: [colour("Lavender", "Pink", "Clear")], popularity: 70, createdAt: "2026-04-18",
  }),
  product({
    id: 4, slug: "varmala-preservation-block", name: "Varmala Preservation Block", category: "resin", productType: "varmala-preservation",
    price: 3499, size: "Ø 30 cm round (other shapes on request)",
    shortDescription: "Preserve your wedding varmala forever in crystal-clear resin.",
    description: "Send us your wedding varmala and we'll dry, arrange and preserve the flowers in a crystal-clear resin block — a keepsake of your special day that lasts a lifetime. Add your names and wedding date.",
    variants: [{ name: "Shape", options: ["Round", "Heart", "Square"] }],
    isBestSeller: true, popularity: 96, rating: 5, reviewCount: 64, createdAt: "2026-03-01", reviews: true,
  }),
  product({
    id: 5, slug: "alphabet-initial-keychain", name: "Alphabet Initial Keychain", category: "resin", productType: "alphabet-keychains",
    price: 199, size: "5 × 4 cm",
    shortDescription: "Your initial in glossy resin with flakes.",
    description: "A glossy resin keychain shaped around the initial of your choice, finished with gold flakes and a gold-tone ring.",
    variants: [colour("Lavender", "Pink", "Blue", "Clear")],
    isTrending: true, popularity: 90, reviewCount: 210, createdAt: "2026-02-14",
  }),
  product({
    id: 6, slug: "coffee-beans-keychain", name: "Coffee Beans Keychain", category: "resin", productType: "coffee-beans-keychains",
    price: 249, size: "5 × 4 cm",
    shortDescription: "Real roasted coffee beans set in resin.",
    description: "For the coffee lover — real roasted coffee beans set in a clear resin tile with a gold-tone ring.",
    popularity: 74, createdAt: "2026-07-05",
  }),
  product({
    id: 7, slug: "name-and-god-keychain", name: "Name & God Keychain", category: "resin", productType: "name-god-keychains",
    price: 299, size: "6 × 5 cm",
    shortDescription: "Personalised keychain with a name or God's name.",
    description: "Choose a name, a God's name or a short word and we'll set it into a resin keychain with flowers and flakes.",
    popularity: 80, createdAt: "2026-08-08",
  }),
  product({
    id: 8, slug: "teddy-keychain", name: "Teddy Keychain", category: "resin", productType: "teddy-keychains",
    price: 249, size: "5 × 4 cm",
    shortDescription: "Cute teddy face keychain in pastel resin.",
    description: "A sweet teddy face keychain in pastel resin — the perfect little gift or bag charm.",
    variants: [colour("Pink", "Lavender", "Peach")], isNew: true, popularity: 76, createdAt: "2026-10-28",
  }),
  product({
    id: 9, slug: "personalised-pet-dog-tag", name: "Personalised Pet Dog Tag", category: "resin", productType: "dog-tag",
    price: 399, size: "4 × 3.5 cm",
    shortDescription: "Resin pet tag with your pet's name.",
    description: "A lightweight, durable resin tag with a paw print and your pet's name. Add your phone number on the back.",
    popularity: 68, createdAt: "2026-05-20",
  }),
  product({
    id: 10, slug: "floral-resin-tissue-holder", name: "Floral Resin Tissue Holder", category: "resin", productType: "tissue-holder",
    price: 799, size: "24 × 13 × 9 cm",
    shortDescription: "Tissue box cover with pressed flowers.",
    description: "Dress up your dining table with a resin tissue holder decorated with dried flowers and gold flakes.",
    variants: [colour("Lavender", "White", "Pink")], popularity: 62, createdAt: "2026-04-02",
  }),
  product({
    id: 11, slug: "resin-tea-light-holder", name: "Resin Tea Light Holder", category: "resin", productType: "tea-light-holder",
    price: 449, size: "Ø 8 cm",
    shortDescription: "Glowing floral tea light holder (tea light included).",
    description: "When lit, the flowers inside this resin tea light holder glow softly. Comes with one tea light.",
    popularity: 66, createdAt: "2026-09-15",
  }),
  product({
    id: 12, slug: "ganpati-resin-frame", name: "Ganpati Resin Frame", category: "resin", productType: "ganpati-frame",
    price: 1199, size: "20 × 25 cm",
    shortDescription: "Ganpati Bappa frame with gold leaf and florals.",
    description: "A devotional resin frame featuring Ganpati Bappa with gold leaf and dried flowers — perfect for your mandir or as a housewarming gift.",
    isTrending: true, popularity: 85, createdAt: "2026-08-20",
  }),
  product({
    id: 13, slug: "pressed-flower-earrings", name: "Pressed Flower Earrings", category: "resin", productType: "earrings",
    price: 349, size: "Drop length 4 cm",
    shortDescription: "Lightweight teardrop earrings with real flowers.",
    description: "Featherlight teardrop earrings with real pressed flowers, on hypoallergenic gold-tone hooks.",
    materials: ["epoxy resin", "dried flowers", "hypoallergenic hooks"], popularity: 72, createdAt: "2026-06-25",
  }),
  product({
    id: 14, slug: "resin-pendant-jewellery-set", name: "Resin Pendant Jewellery Set", category: "resin", productType: "jewellery",
    price: 699, compareAtPrice: 849, size: "Pendant 3.5 cm, chain 45 cm",
    shortDescription: "Pendant necklace and matching earrings.",
    description: "A pendant necklace with matching stud earrings, each set with a tiny pressed flower.",
    popularity: 75, createdAt: "2026-07-18",
  }),
  product({
    id: 15, slug: "ocean-wave-serving-tray", name: "Ocean Wave Serving Tray", category: "resin", productType: "tray",
    price: 1499, size: "35 × 25 cm",
    shortDescription: "Ocean-art resin tray with gold handles.",
    description: "Serve in style with this ocean-art resin tray, finished with a gold rim and sturdy handles.",
    variants: [colour("Ocean Teal", "Lavender Marble")], isBestSeller: true, popularity: 88, createdAt: "2026-03-22",
  }),
  product({
    id: 16, slug: "heart-pendant-chain", name: "Heart Pendant Chain", category: "resin", productType: "chains",
    price: 399, size: "Chain 45 cm",
    shortDescription: "Delicate chain with a resin heart pendant.",
    description: "A delicate gold-tone chain with a resin heart pendant holding a tiny flower.",
    isNew: true, popularity: 71, createdAt: "2026-11-02",
  }),
  product({
    id: 17, slug: "agate-mirror-decor", name: "Agate Mirror Decor", category: "resin", productType: "mirror-decor",
    price: 1699, size: "Ø 40 cm",
    shortDescription: "Agate-style resin border around a round mirror.",
    description: "An agate-inspired resin border with gold edges frames a round mirror — wall art and mirror in one.",
    variants: [colour("Lavender", "Teal", "White & Gold")], popularity: 79, createdAt: "2026-05-30",
  }),
  product({
    id: 18, slug: "pressed-flower-bookmark", name: "Pressed Flower Bookmark", category: "resin", productType: "bookmarks",
    price: 199, size: "15 × 5 cm",
    shortDescription: "Clear resin bookmark with real flowers and a tassel.",
    description: "A clear resin bookmark with real pressed flowers and a satin tassel. Add a name for a personal touch.",
    popularity: 64, createdAt: "2026-02-28",
  }),
  product({
    id: 19, slug: "glitter-resin-pen", name: "Glitter Resin Pen", category: "resin", productType: "pens",
    price: 249, size: "14 cm",
    shortDescription: "Smooth-writing pen with a glitter resin body.",
    description: "A smooth-writing ball pen with a hand-poured glitter resin body. Refillable.",
    variants: [colour("Lavender", "Pink", "Teal")], popularity: 60, createdAt: "2026-06-12",
  }),
  product({
    id: 20, slug: "resin-art-pooja-thali", name: "Resin Art Pooja Thali", category: "resin", productType: "thali",
    price: 1299, size: "Ø 30 cm",
    shortDescription: "Decorated pooja thali with diya and kumkum bowls.",
    description: "A resin-art pooja thali with a diya, kumkum and rice bowls — ideal for festivals and Rakshabandhan.",
    isTrending: true, popularity: 86, createdAt: "2026-08-01",
  }),
  product({
    id: 21, slug: "photo-car-hanging", name: "Photo Car Hanging", category: "resin", productType: "car-hangings",
    price: 449, size: "Pendant Ø 7 cm",
    shortDescription: "Car hanging with your photo set in resin.",
    description: "Keep your loved ones close on every drive — your photo set in a round resin pendant with beads and a tassel.",
    popularity: 77, createdAt: "2026-07-01",
  }),
  product({
    id: 22, slug: "resin-bangles-set", name: "Resin Bangles (Set of 3)", category: "resin", productType: "bangles",
    price: 599, size: "2.4 / 2.6 / 2.8 in",
    shortDescription: "Set of three glossy bangles with gold flecks.",
    description: "Three glossy resin bangles in coordinating pastel shades, flecked with gold.",
    variants: [{ name: "Size", options: ["2.4", "2.6", "2.8"] }], popularity: 63, createdAt: "2026-09-05",
  }),
  product({
    id: 23, slug: "flower-candle-holder", name: "Flower Candle Holder", category: "resin", productType: "flower-candle-holder",
    price: 499, size: "Ø 12 cm",
    shortDescription: "Petal-shaped resin holder with a tea light.",
    description: "A petal-shaped resin candle holder that turns any tea light into a centrepiece.",
    stock: 0, popularity: 58, createdAt: "2026-04-25",
  }),
  product({
    id: 24, slug: "resin-name-stand", name: "Resin Name Stand", category: "resin", productType: "name-stand",
    price: 999, size: "Up to 8 letters, 25 cm wide",
    shortDescription: "Freestanding resin letters with your name.",
    description: "Freestanding resin letters spelling a name or word of your choice, on a matching base.",
    isNew: true, popularity: 82, createdAt: "2026-10-20",
  }),
  product({
    id: 25, slug: "resin-trinket-bowl", name: "Resin Trinket Bowl", category: "resin", productType: "bowls",
    price: 549, size: "Ø 12 cm",
    shortDescription: "Small bowl for rings and keepsakes.",
    description: "A small resin bowl with a gold rim — perfect for rings, earrings and keys.",
    popularity: 61, createdAt: "2026-06-30",
  }),
  product({
    id: 26, slug: "magnetic-polaroid-photos", name: "Magnetic Polaroid Photos (Set of 6)", category: "resin", productType: "magnetic-polaroid-photo",
    price: 399, size: "Each 9 × 7.5 cm",
    shortDescription: "Your photos as fridge-magnet polaroids.",
    description: "Six of your favourite photos printed polaroid-style and backed with magnets. We'll contact you after ordering to collect your photos.",
    isTrending: true, popularity: 84, createdAt: "2026-09-25",
  }),
  product({
    id: 27, slug: "resin-house-name-plate", name: "Resin House Name Plate", category: "resin", productType: "name-plate",
    price: 2499, size: "45 × 25 cm",
    shortDescription: "Personalised name plate for your home.",
    description: "Welcome guests with a personalised resin name plate featuring your family name, florals and gold accents. Weather-sealed for covered entrances.",
    isBestSeller: true, popularity: 92, createdAt: "2026-05-12", reviews: true,
  }),

  /* ----- Candles ----- */
  product({
    id: 28, slug: "teddy-candle", name: "Teddy Candle", category: "candles", productType: "teddy-candles",
    price: 299, size: "H 8 cm",
    shortDescription: "Adorable teddy bear candle in pastel colours.",
    description: "An adorable teddy-shaped soy candle — almost too cute to light. Lightly vanilla scented.",
    variants: [colour("Pink", "Lavender", "Cream")], isBestSeller: true, isTrending: true, popularity: 95, reviewCount: 180, createdAt: "2026-04-10", reviews: true,
  }),
  product({
    id: 29, slug: "rose-candle", name: "Rose Candle", category: "candles", productType: "rose-candles",
    price: 249, size: "Ø 7 cm",
    shortDescription: "Sculpted rose candle with a delicate rose scent.",
    description: "A sculpted rose bloom candle with a delicate rose fragrance. Lovely in a set of three.",
    variants: [colour("Rose Pink", "Red", "White")], popularity: 83, createdAt: "2026-02-05",
  }),
  product({
    id: 30, slug: "daisy-candle", name: "Daisy Candle", category: "candles", productType: "daisy-candles",
    price: 349, size: "H 9 cm × Ø 7 cm",
    shortDescription: "Pillar candle decorated with daisies.",
    description: "A soft lavender pillar candle decorated with hand-placed wax daisies.",
    isNew: true, popularity: 69, createdAt: "2026-11-05",
  }),
  product({
    id: 31, slug: "secret-message-candle", name: "Secret Message Candle", category: "candles", productType: "secret-message-candles",
    price: 449, size: "Jar 8 × 7 cm",
    shortDescription: "A hidden message is revealed as the candle burns.",
    description: "Write your message and we'll hide it inside the candle — it's revealed as the wax melts. A magical gift for someone special.",
    isTrending: true, popularity: 89, createdAt: "2026-07-22",
  }),
  product({
    id: 32, slug: "ocean-gel-candle", name: "Ocean Gel Candle", category: "candles", productType: "gel-candles",
    price: 399, size: "Glass 9 × 7 cm",
    shortDescription: "Clear gel candle with seashells and starfish.",
    description: "A clear ocean-blue gel candle with seashells and a starfish suspended inside.",
    materials: ["gel wax", "glass"], popularity: 65, createdAt: "2026-05-08",
  }),
  product({
    id: 33, slug: "coffee-ice-latte-candle", name: "Coffee Ice Latte Candle", category: "candles", productType: "coffee-ice-latte-candle",
    price: 499, compareAtPrice: 599, size: "Glass 11 × 7 cm",
    shortDescription: "Looks like an iced latte, smells like coffee.",
    description: "A layered candle that looks just like an iced latte — complete with coffee beans and a straw — and smells of fresh coffee.",
    isBestSeller: true, popularity: 91, createdAt: "2026-06-18",
  }),
  product({
    id: 34, slug: "customised-name-candle", name: "Customised Name Candle", category: "candles", productType: "customised-candles",
    price: 599, size: "H 10 cm × Ø 7 cm",
    shortDescription: "Pillar candle with your names or message.",
    description: "A pillar candle personalised with names, a date or a short message — perfect for anniversaries and birthdays.",
    variants: [colour("Lavender", "White", "Pink")], popularity: 78, createdAt: "2026-08-14",
  }),

  /* ----- Sketches ----- */
  product({
    id: 35, slug: "custom-pencil-portrait-sketch", name: "Custom Pencil Portrait Sketch", category: "sketches", productType: "portrait-sketch",
    price: 1499, size: "A4 (21 × 29.7 cm)",
    shortDescription: "A hand-drawn pencil portrait from your photo.",
    description: "Share a clear photo with us after ordering and our artist will hand-draw a detailed pencil portrait. Choose to receive it with or without a frame. We share a preview for your approval before dispatch.",
    variants: [frame, { name: "Size", options: ["A4", "A3"] }],
    isBestSeller: true, popularity: 94, rating: 4.9, reviewCount: 96, createdAt: "2026-03-15", reviews: true,
  }),
  product({
    id: 36, slug: "couple-portrait-sketch", name: "Couple Portrait Sketch", category: "sketches", productType: "couple-sketch",
    price: 2299, size: "A3 (29.7 × 42 cm)",
    shortDescription: "A hand-drawn sketch of the two of you.",
    description: "A hand-drawn pencil sketch of a couple or two people from your photo — a heartfelt anniversary or wedding gift. Available with or without a frame.",
    variants: [frame], isNew: true, popularity: 87, createdAt: "2026-10-30",
  }),

  /* ----- Paintings ----- */
  product({
    id: 37, slug: "lavender-field-canvas-painting", name: "Lavender Field Canvas Painting", category: "paintings", productType: "canvas-painting",
    price: 2799, size: "40 × 30 cm",
    shortDescription: "Original acrylic painting of a lavender field at sunset.",
    description: "An original acrylic painting of a lavender field at golden hour, on stretched canvas and ready to hang.",
    popularity: 73, createdAt: "2026-09-10",
  }),
  product({
    id: 38, slug: "mandala-dot-painting", name: "Mandala Dot Painting", category: "paintings", productType: "dot-painting",
    price: 1899, size: "30 × 30 cm",
    shortDescription: "Hand-dotted mandala on deep plum canvas.",
    description: "Thousands of hand-placed dots form this calming mandala on a deep plum canvas.",
    isNew: true, popularity: 67, createdAt: "2026-11-08",
  }),

  /* ----- Bouquets ----- */
  product({
    id: 39, slug: "chocolate-bouquet", name: "Chocolate Bouquet", category: "bouquets", productType: "chocolate-bouquets",
    price: 999, size: "Approx. 35 cm tall, 12 chocolates",
    shortDescription: "A bouquet of wrapped chocolates.",
    description: "A bouquet of premium wrapped chocolates arranged with fillers and wrapped in lavender paper.",
    materials: ["chocolates", "wrapping paper"], isBestSeller: true, isTrending: true, popularity: 97, createdAt: "2026-02-10", reviews: true,
  }),
  product({
    id: 40, slug: "velvet-flower-bouquet", name: "Velvet Flower Bouquet", category: "bouquets", productType: "velvet-flower-bouquets",
    price: 899, size: "Approx. 35 cm tall",
    shortDescription: "Everlasting velvet flowers in a pastel wrap.",
    description: "Soft velvet flowers that never wilt, wrapped in pastel paper with a satin bow.",
    popularity: 81, createdAt: "2026-06-05",
  }),
  product({
    id: 41, slug: "teddy-bouquet", name: "Teddy Bouquet", category: "bouquets", productType: "teddy-bouquets",
    price: 1199, size: "Approx. 40 cm tall",
    shortDescription: "A plush teddy surrounded by roses.",
    description: "A plush teddy bear nestled among roses and fillers — the ultimate cute gift.",
    popularity: 88, createdAt: "2026-01-25",
  }),
  product({
    id: 42, slug: "real-flowers-bouquet", name: "Real Flowers Bouquet", category: "bouquets", productType: "real-flowers-bouquet",
    price: 1299, size: "12 roses with baby's breath",
    shortDescription: "Fresh red roses with baby's breath.",
    description: "A dozen fresh red roses with baby's breath, hand-tied on the day of delivery. Available for local delivery only.",
    materials: ["fresh flowers", "wrapping paper"], popularity: 79, createdAt: "2026-07-12",
  }),
  product({
    id: 43, slug: "photo-bouquet", name: "Photo Bouquet", category: "bouquets", productType: "photo-bouquet",
    price: 1099, size: "Approx. 35 cm tall, 6 photos",
    shortDescription: "A bouquet of your printed photos and flowers.",
    description: "Your favourite memories printed polaroid-style and arranged on sticks among flowers. We'll contact you after ordering to collect your photos.",
    isTrending: true, popularity: 90, createdAt: "2026-08-25",
  }),
  product({
    id: 44, slug: "velvet-pipes-bouquet", name: "Velvet Pipes Bouquet", category: "bouquets", productType: "velvet-pipes-bouquet",
    price: 799, size: "Approx. 30 cm tall, 7 flowers",
    shortDescription: "Handmade pipe-cleaner flower bouquet.",
    description: "Seven fuzzy pipe-cleaner flowers twisted by hand and wrapped with a ribbon — a forever bouquet.",
    variants: [colour("Lavender Mix", "Pink Mix", "Rainbow")], isNew: true, popularity: 85, createdAt: "2026-10-15",
  }),
  product({
    id: 45, slug: "customised-bouquet", name: "Customised Bouquet", category: "bouquets", productType: "customised-bouquets",
    price: 1499, size: "As per design",
    shortDescription: "Mix flowers, chocolates, photos and more — your way.",
    description: "Tell us what to include — flowers, chocolates, photos, a teddy, a name tag — and we'll build a bouquet around your idea.",
    popularity: 80, createdAt: "2026-09-01",
  }),

  /* ----- Velvet Pipes ----- */
  product({
    id: 46, slug: "velvet-pipe-flowers", name: "Velvet Pipe Flowers (Set of 3)", category: "velvet-pipes", productType: "velvet-flowers",
    price: 399, size: "Each stem approx. 25 cm",
    shortDescription: "Three everlasting pipe-cleaner flower stems.",
    description: "Three everlasting flower stems twisted from velvet pipe cleaners. Pop them in a vase or gift them as is.",
    variants: [colour("Lavender Mix", "Pink Mix", "Rainbow")], isTrending: true, popularity: 82, createdAt: "2026-07-28",
  }),
  product({
    id: 47, slug: "velvet-mini-pot", name: "Velvet Mini Pot", category: "velvet-pipes", productType: "mini-pots",
    price: 349, size: "H 12 cm",
    shortDescription: "A tiny potted velvet plant for your desk.",
    description: "A little terracotta pot with a velvet pipe-cleaner plant and flower — no watering required.",
    popularity: 70, createdAt: "2026-06-22",
  }),
  product({
    id: 48, slug: "velvet-pipe-purse", name: "Velvet Pipe Purse", category: "velvet-pipes", productType: "purses",
    price: 599, size: "18 × 14 cm",
    shortDescription: "A soft handmade purse with a flower detail.",
    description: "A soft, fuzzy little purse woven from velvet pipe cleaners with a flower detail — great for kids and as a party favour.",
    variants: [colour("Lavender", "Pink", "White")], isNew: true, popularity: 72, createdAt: "2026-11-10",
  }),

  /* ----- Hampers ----- */
  product({
    id: 49, slug: "rakhi-hamper-for-sister", name: "Rakhi Hamper for Sister", category: "hampers", productType: "rakhi-hampers-sisters",
    price: 1999, compareAtPrice: 2399, size: "Basket 30 × 22 cm",
    shortDescription: "Chocolates, a keepsake and a handmade card for your sister.",
    description: "A curated basket with chocolates, a resin keepsake, a mini candle and a handmade card — everything to make your sister smile this Rakshabandhan.",
    isBestSeller: true, popularity: 93, createdAt: "2026-07-20", reviews: true,
  }),
  product({
    id: 50, slug: "rakhi-hamper-for-brother", name: "Rakhi Hamper for Brother", category: "hampers", productType: "rakhi-hampers-brothers",
    price: 1799, size: "Basket 30 × 22 cm",
    shortDescription: "Rakhi, roli-chawal, chocolates and a keychain for your brother.",
    description: "A handmade rakhi with roli-chawal, chocolates, a resin keychain and a card — ready to send to your brother.",
    popularity: 89, createdAt: "2026-07-20",
  }),

  /* ----- Festive ----- */
  product({
    id: 51, slug: "valentine-gift-box", name: "Valentine Heart Gift Box", category: "festive", productType: "valentine",
    price: 1499, size: "25 × 25 cm heart box",
    shortDescription: "Heart box with roses and chocolates.",
    description: "A heart-shaped box filled with preserved roses and chocolates — say it with flowers this Valentine's.",
    popularity: 84, createdAt: "2026-01-30",
  }),
  product({
    id: 52, slug: "designer-rakhi-set", name: "Designer Rakhi Set", category: "festive", productType: "rakshabandhan",
    price: 349, size: "Set of 2 rakhis",
    shortDescription: "Two handmade rakhis with pearls and flowers.",
    description: "Two handmade designer rakhis with pearls, beads and a floral centre, with roli-chawal included.",
    popularity: 77, createdAt: "2026-07-10",
  }),
  product({
    id: 53, slug: "navratri-garba-decor", name: "Navratri Garba Decor", category: "festive", productType: "navratri",
    price: 899, size: "Garbo H 15 cm + pair of dandiya",
    shortDescription: "Decorated garbo with a pair of dandiya sticks.",
    description: "A hand-painted garbo pot with a diya inside, plus a pair of decorated dandiya sticks — ready for Navratri.",
    popularity: 74, createdAt: "2026-09-20",
  }),
  product({
    id: 54, slug: "diwali-diya-set", name: "Diwali Diya Set", category: "festive", productType: "diwali",
    price: 599, compareAtPrice: 699, size: "Set of 3 diyas",
    shortDescription: "Three hand-painted diyas with wax.",
    description: "Three hand-painted diyas filled with wax — light up your home this Diwali.",
    isNew: true, isTrending: true, popularity: 86, createdAt: "2026-10-10",
  }),

  /* ----- Other Products ----- */
  product({
    id: 55, slug: "pearl-swing-for-kanha-ji", name: "Pearl Swing for Kanha Ji", category: "other-products", productType: "pearl-swing",
    price: 1299, size: "H 25 cm",
    shortDescription: "A golden swing with pearl strings for Laddu Gopal.",
    description: "A golden jhula with hand-strung pearl chains and a peacock feather crown, sized for Laddu Gopal / Kanha ji idols.",
    popularity: 83, createdAt: "2026-08-15",
  }),

  /* ----- Customised ----- */
  product({
    id: 56, slug: "customised-photo-gift", name: "Customised Gift — Your Idea", category: "customised", productType: "custom-order",
    price: 999, size: "As per design",
    shortDescription: "Tell us your idea and we'll handcraft it for you.",
    description: "Have something special in mind? After ordering, send us a reference image and describe what you'd like — resin, candle, sketch, bouquet or something new. The price shown is a starting price; we'll confirm the final quote with you before we start.",
    isTrending: true, popularity: 87, createdAt: "2026-09-28",
  }),
];
