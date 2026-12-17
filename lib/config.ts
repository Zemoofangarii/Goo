// One place to rebrand the whole site.
export const SITE = {
  name: "Goo",
  tagline: { en: "Stay by the day, week or month", ar: "أقم بالليلة أو الأسبوع أو الشهر" },
  phone: "+20 100 000 0000",
  whatsapp: "201000000000",
  email: "hello@goo.example",
  address: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
  currencyDefault: "EGP",
} as const;

export const AMENITIES = [
  "wifi",
  "ac",
  "kitchen",
  "washer",
  "parking",
  "tv",
  "balcony",
  "pool",
  "gym",
  "security",
  "elevator",
  "workspace",
] as const;
export type Amenity = (typeof AMENITIES)[number];

export const hasSupabase = () =>
  Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
