export type Unit = {
  id: string;
  slug: string;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  city_en: string;
  city_ar: string;
  district_en: string;
  district_ar: string;
  price_daily: number;
  price_weekly: number;
  price_monthly: number;
  currency: string;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  area_sqm: number;
  floor: number | null;
  amenities: string[];
  images: string[];
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
};

export type Booking = {
  id: string;
  unit_id: string;
  name: string;
  phone: string;
  email: string | null;
  check_in: string;
  check_out: string;
  guests: number;
  period_type: "daily" | "weekly" | "monthly";
  total: number;
  status: "pending" | "confirmed" | "cancelled";
  notes: string | null;
  created_at: string;
  units?: Pick<Unit, "title_en" | "title_ar" | "slug"> | null;
};

export type Inquiry = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role_en: string;
  role_ar: string;
  text_en: string;
  text_ar: string;
  rating: number;
  is_published: boolean;
};

export type Faq = {
  id: string;
  q_en: string;
  q_ar: string;
  a_en: string;
  a_ar: string;
  sort: number;
};

export type UnitFilters = {
  city?: string;
  bedrooms?: number;
  guests?: number;
  min?: number;
  max?: number;
  sort?: "new" | "price_asc" | "price_desc";
};
