// Demo content shown until Supabase is connected (or when the tables are empty).
import type { Faq, Testimonial, Unit } from "./types";

const U = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

const IMG = {
  a: U("photo-1502672260266-1c1ef2d93688"),
  b: U("photo-1522708323590-d24dbb6b0267"),
  c: U("photo-1560448204-e02f11c3d0e2"),
  d: U("photo-1493809842364-78817add7ffb"),
  e: U("photo-1484154218962-a197022b5858"),
  f: U("photo-1505691938895-1758d7feb511"),
  g: U("photo-1560185007-cde436f6a4d0"),
  h: U("photo-1536376072261-38c75010e6c9"),
};

const base = {
  currency: "EGP",
  is_published: true,
  created_at: "2026-01-01T00:00:00Z",
};

export const SEED_UNITS: Unit[] = [
  {
    ...base,
    id: "seed-1",
    slug: "skyline-studio-new-cairo",
    title_en: "Skyline Studio",
    title_ar: "ستوديو سكاي لاين",
    description_en:
      "A bright, fully furnished studio on a high floor with a panoramic view, a proper workspace and hotel-grade linen. Ideal for short business trips and long solo stays.",
    description_ar:
      "ستوديو مضيء مؤثث بالكامل في طابق مرتفع بإطلالة بانورامية ومكتب عمل ومفروشات بمستوى الفنادق. مثالي لرحلات العمل القصيرة والإقامات الطويلة.",
    city_en: "Cairo", city_ar: "القاهرة",
    district_en: "New Cairo", district_ar: "القاهرة الجديدة",
    price_daily: 1100, price_weekly: 6800, price_monthly: 22000,
    bedrooms: 1, bathrooms: 1, guests: 2, area_sqm: 55, floor: 14,
    amenities: ["wifi", "ac", "kitchen", "workspace", "elevator", "security"],
    images: [IMG.a, IMG.e, IMG.f, IMG.h],
    is_featured: true,
  },
  {
    ...base,
    id: "seed-2",
    slug: "garden-two-bedroom-zamalek",
    title_en: "Garden Two-Bedroom",
    title_ar: "شقة الحديقة بغرفتين",
    description_en:
      "A calm two-bedroom a short walk from the Nile, with a leafy balcony, a full kitchen and generous living space for families.",
    description_ar:
      "شقة هادئة بغرفتي نوم على بعد خطوات من النيل، مع شرفة خضراء ومطبخ كامل ومساحة معيشة واسعة للعائلات.",
    city_en: "Cairo", city_ar: "القاهرة",
    district_en: "Zamalek", district_ar: "الزمالك",
    price_daily: 1900, price_weekly: 11900, price_monthly: 38000,
    bedrooms: 2, bathrooms: 2, guests: 4, area_sqm: 120, floor: 3,
    amenities: ["wifi", "ac", "kitchen", "washer", "balcony", "tv", "elevator"],
    images: [IMG.b, IMG.d, IMG.c, IMG.g],
    is_featured: true,
  },
  {
    ...base,
    id: "seed-3",
    slug: "sea-view-loft-alexandria",
    title_en: "Sea-View Loft",
    title_ar: "لوفت إطلالة البحر",
    description_en:
      "Wake up to the Mediterranean. A designer loft with floor-to-ceiling windows, a rooftop pool and private parking.",
    description_ar:
      "استيقظ على البحر المتوسط. لوفت بتصميم راقٍ ونوافذ من الأرض للسقف ومسبح على السطح ومواقف خاصة.",
    city_en: "Alexandria", city_ar: "الإسكندرية",
    district_en: "Stanley", district_ar: "ستانلي",
    price_daily: 2300, price_weekly: 14500, price_monthly: 46000,
    bedrooms: 2, bathrooms: 1, guests: 4, area_sqm: 98, floor: 9,
    amenities: ["wifi", "ac", "pool", "parking", "balcony", "gym", "kitchen"],
    images: [IMG.f, IMG.a, IMG.d, IMG.e],
    is_featured: true,
  },
  {
    ...base,
    id: "seed-4",
    slug: "executive-one-bedroom-sheikh-zayed",
    title_en: "Executive One-Bedroom",
    title_ar: "شقة تنفيذية بغرفة نوم",
    description_en:
      "Quiet, modern and close to business parks and malls. Fast fibre internet, a dedicated desk and a gym in the building.",
    description_ar:
      "هادئة وحديثة وقريبة من مجمعات الأعمال والمولات. إنترنت فائق السرعة ومكتب مخصص وصالة رياضية في المبنى.",
    city_en: "Giza", city_ar: "الجيزة",
    district_en: "Sheikh Zayed", district_ar: "الشيخ زايد",
    price_daily: 1300, price_weekly: 8200, price_monthly: 26500,
    bedrooms: 1, bathrooms: 1, guests: 3, area_sqm: 75, floor: 6,
    amenities: ["wifi", "ac", "workspace", "gym", "parking", "security", "tv"],
    images: [IMG.g, IMG.h, IMG.c, IMG.b],
    is_featured: false,
  },
  {
    ...base,
    id: "seed-5",
    slug: "family-three-bedroom-maadi",
    title_en: "Family Three-Bedroom",
    title_ar: "شقة عائلية بثلاث غرف",
    description_en:
      "Spacious corner apartment in a green, walkable neighbourhood. Three bedrooms, two bathrooms and a large dining area.",
    description_ar:
      "شقة ركنية واسعة في حي أخضر يسهل المشي فيه. ثلاث غرف نوم وحمامان ومساحة طعام كبيرة.",
    city_en: "Cairo", city_ar: "القاهرة",
    district_en: "Maadi", district_ar: "المعادي",
    price_daily: 2600, price_weekly: 16500, price_monthly: 52000,
    bedrooms: 3, bathrooms: 2, guests: 6, area_sqm: 165, floor: 2,
    amenities: ["wifi", "ac", "kitchen", "washer", "tv", "parking", "balcony"],
    images: [IMG.d, IMG.b, IMG.e, IMG.a],
    is_featured: false,
  },
  {
    ...base,
    id: "seed-6",
    slug: "compact-studio-heliopolis",
    title_en: "Compact City Studio",
    title_ar: "ستوديو المدينة الصغير",
    description_en:
      "Smart and affordable. A tidy studio near the metro and the airport road — perfect for transit stays and monthly rentals.",
    description_ar:
      "ذكي وبسعر مناسب. ستوديو مرتب قرب المترو وطريق المطار — مناسب للإقامات العابرة والإيجار الشهري.",
    city_en: "Cairo", city_ar: "القاهرة",
    district_en: "Heliopolis", district_ar: "مصر الجديدة",
    price_daily: 750, price_weekly: 4600, price_monthly: 15000,
    bedrooms: 1, bathrooms: 1, guests: 2, area_sqm: 40, floor: 5,
    amenities: ["wifi", "ac", "kitchen", "elevator", "tv"],
    images: [IMG.h, IMG.f, IMG.g],
    is_featured: false,
  },
];

export const SEED_TESTIMONIALS: Testimonial[] = [
  {
    id: "t1", name: "Sara M.", role_en: "Product designer", role_ar: "مصممة منتجات",
    text_en: "Booked a month in New Cairo on a Sunday and had the keys on Monday. The place looked exactly like the photos.",
    text_ar: "حجزت شهرًا في القاهرة الجديدة يوم الأحد واستلمت المفتاح الاثنين. المكان مطابق تمامًا للصور.",
    rating: 5, is_published: true,
  },
  {
    id: "t2", name: "Karim A.", role_en: "Consultant", role_ar: "مستشار",
    text_en: "Weekly rates made my project stay painless. Fast wifi, a real desk, and zero surprises on the bill.",
    text_ar: "الأسعار الأسبوعية جعلت إقامتي أثناء المشروع مريحة. إنترنت سريع ومكتب حقيقي وبدون مفاجآت في الفاتورة.",
    rating: 5, is_published: true,
  },
  {
    id: "t3", name: "Lina & Omar", role_en: "Family trip", role_ar: "رحلة عائلية",
    text_en: "The sea-view loft was the highlight of our summer. Clean, quiet, and the support team replied within minutes.",
    text_ar: "كان لوفت إطلالة البحر أجمل ما في صيفنا. نظيف وهادئ وفريق الدعم يرد خلال دقائق.",
    rating: 5, is_published: true,
  },
];

export const SEED_FAQS: Faq[] = [
  {
    id: "f1", sort: 1,
    q_en: "What is the minimum stay?", q_ar: "ما هو الحد الأدنى للإقامة؟",
    a_en: "One night. Weekly rates apply from 7 nights and monthly rates from 28 nights.",
    a_ar: "ليلة واحدة. تُطبّق الأسعار الأسبوعية من 7 ليالٍ والشهرية من 28 ليلة.",
  },
  {
    id: "f2", sort: 2,
    q_en: "How does booking work?", q_ar: "كيف يتم الحجز؟",
    a_en: "Send a request with your dates. Our team confirms availability and payment details by phone or WhatsApp, usually within an hour.",
    a_ar: "أرسل طلبًا بتواريخك. يؤكد فريقنا التوفر وتفاصيل الدفع عبر الهاتف أو واتساب، عادةً خلال ساعة.",
  },
  {
    id: "f3", sort: 3,
    q_en: "Are bills included?", q_ar: "هل الفواتير مشمولة؟",
    a_en: "Utilities and internet are included in every rate. Monthly stays include a mid-month cleaning.",
    a_ar: "المرافق والإنترنت مشمولة في كل الأسعار. الإقامة الشهرية تشمل تنظيفًا في منتصف الشهر.",
  },
  {
    id: "f4", sort: 4,
    q_en: "Can I cancel?", q_ar: "هل يمكنني الإلغاء؟",
    a_en: "Free cancellation up to 48 hours before check-in.",
    a_ar: "إلغاء مجاني حتى 48 ساعة قبل تسجيل الوصول.",
  },
];
