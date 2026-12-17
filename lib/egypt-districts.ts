import type { EgyptCity } from "./egypt-cities";

/** Districts / neighbourhoods per city (keyed by the city's English name).
 *  Cities without an entry simply fall back to free text entry. */
export const EGYPT_DISTRICTS: Record<string, EgyptCity[]> = {
  Cairo: [
    { en: "Downtown", ar: "وسط البلد" }, { en: "Zamalek", ar: "الزمالك" }, { en: "Garden City", ar: "جاردن سيتي" },
    { en: "Maadi", ar: "المعادي" }, { en: "Heliopolis", ar: "مصر الجديدة" }, { en: "Nasr City", ar: "مدينة نصر" },
    { en: "Mohandessin", ar: "المهندسين" }, { en: "Dokki", ar: "الدقي" }, { en: "Agouza", ar: "العجوزة" },
    { en: "Shorouk", ar: "الشروق" }, { en: "Madinaty", ar: "مدينتي" }, { en: "Rehab", ar: "الرحاب" },
    { en: "Mokattam", ar: "المقطم" }, { en: "Zahraa El Maadi", ar: "زهراء المعادي" },
  ],
  Giza: [
    { en: "Dokki", ar: "الدقي" }, { en: "Mohandessin", ar: "المهندسين" }, { en: "Agouza", ar: "العجوزة" },
    { en: "Haram", ar: "الهرم" }, { en: "Faisal", ar: "فيصل" }, { en: "Sheikh Zayed", ar: "الشيخ زايد" },
    { en: "6th of October", ar: "السادس من أكتوبر" }, { en: "Hadayek El Ahram", ar: "حدائق الأهرام" },
  ],
  Alexandria: [
    { en: "Smouha", ar: "سموحة" }, { en: "San Stefano", ar: "سان ستيفانو" }, { en: "Stanley", ar: "ستانلي" },
    { en: "Gleem", ar: "جليم" }, { en: "Sidi Gaber", ar: "سيدي جابر" }, { en: "Montaza", ar: "المنتزه" },
    { en: "Miami", ar: "ميامي" }, { en: "Sporting", ar: "سبورتنج" }, { en: "Kafr Abdo", ar: "كفر عبده" },
    { en: "Agami", ar: "العجمي" }, { en: "Bahary", ar: "بحري" },
  ],
  "New Cairo": [
    { en: "Fifth Settlement", ar: "التجمع الخامس" }, { en: "First Settlement", ar: "التجمع الأول" },
    { en: "Third Settlement", ar: "التجمع الثالث" }, { en: "Rehab City", ar: "الرحاب" }, { en: "Madinaty", ar: "مدينتي" },
    { en: "Katameya", ar: "القطامية" }, { en: "Mivida", ar: "ميفيدا" }, { en: "Hyde Park", ar: "هايد بارك" },
    { en: "Lotus District", ar: "اللوتس" }, { en: "Narges", ar: "النرجس" }, { en: "Banafseg", ar: "البنفسج" },
    { en: "Choueifat", ar: "الشويفات" }, { en: "Golden Square", ar: "الجولدن سكوير" },
  ],
  "Sheikh Zayed": [
    { en: "Beverly Hills", ar: "بيفرلي هيلز" }, { en: "Zayed Dunes", ar: "زايد دونز" }, { en: "Westown", ar: "ويستاون" },
    { en: "Arkan", ar: "أركان" }, { en: "Juhayna Square", ar: "ميدان جهينة" }, { en: "Al Rabwa", ar: "الربوة" },
    { en: "Compound Area", ar: "منطقة الكومبوندات" },
  ],
  "6th of October": [
    { en: "Dreamland", ar: "دريم لاند" }, { en: "Hadayek October", ar: "حدائق أكتوبر" }, { en: "Al Motamayez District", ar: "الحي المتميز" },
    { en: "Mall of Egypt Area", ar: "منطقة مول مصر" }, { en: "Zayed 2000", ar: "زايد 2000" }, { en: "Central Axis", ar: "المحور المركزي" },
  ],
  "New Administrative Capital": [
    { en: "R7", ar: "الحي السابع (R7)" }, { en: "R8", ar: "الحي الثامن (R8)" }, { en: "Business District", ar: "الحي المالي" },
    { en: "Diplomatic District", ar: "الحي الدبلوماسي" }, { en: "Capital Residence", ar: "كابيتال ريزيدنس" },
  ],
  Hurghada: [
    { en: "Sakkala", ar: "السقالة" }, { en: "Dahar", ar: "الدهار" }, { en: "El Kawther", ar: "الكوثر" },
    { en: "Sheraton Road", ar: "شارع شيراتون" }, { en: "Hadaba", ar: "الهضبة" }, { en: "Intercontinental", ar: "الإنتركونتيننتال" },
    { en: "Mamsha", ar: "الممشى" }, { en: "El Gouna Road", ar: "طريق الجونة" }, { en: "Makadi Bay", ar: "مكادي باي" },
  ],
  "Sharm El Sheikh": [
    { en: "Naama Bay", ar: "خليج نعمة" }, { en: "Hadaba", ar: "الهضبة" }, { en: "Shark's Bay", ar: "خليج القرش" },
    { en: "Nabq Bay", ar: "خليج نبق" }, { en: "Old Market", ar: "السوق القديم" }, { en: "Ras Um El Sid", ar: "راس أم السيد" },
    { en: "Sharm El Maya", ar: "شرم الميناء" },
  ],
  Dahab: [{ en: "Assala", ar: "أسلا" }, { en: "Lighthouse", ar: "المنارة" }, { en: "Masbat", ar: "مسبط" }, { en: "Blue Lagoon", ar: "البلو لاجون" }],
  "El Gouna": [
    { en: "Abu Tig Marina", ar: "مارينا أبو تيج" }, { en: "Downtown", ar: "داون تاون" }, { en: "West Golf", ar: "ويست جولف" },
    { en: "Kafr El Gouna", ar: "كفر الجونة" }, { en: "Tamr Henna", ar: "تمر حنة" },
  ],
  "Marsa Alam": [{ en: "Port Ghalib", ar: "بورت غالب" }, { en: "Abu Dabbab", ar: "أبو دباب" }, { en: "Marsa Alam Center", ar: "وسط مرسى علم" }],
  "North Coast": [
    { en: "Sidi Abdel Rahman", ar: "سيدي عبد الرحمن" }, { en: "Hacienda", ar: "هاسيندا" }, { en: "Marassi", ar: "مراسي" },
    { en: "Ras El Hekma", ar: "رأس الحكمة" }, { en: "Alamein", ar: "العلمين" }, { en: "Telal", ar: "تلال" },
    { en: "Marina", ar: "مارينا" }, { en: "Sidi Heneish", ar: "سيدي حنيش" },
  ],
  "Ain Sokhna": [{ en: "Porto Sokhna", ar: "بورتو السخنة" }, { en: "La Vista", ar: "لافيستا" }, { en: "Galala City", ar: "الجلالة" }, { en: "Telal Sokhna", ar: "تلال السخنة" }],
  "Port Said": [{ en: "Port Fouad", ar: "بورفؤاد" }, { en: "El Manakh", ar: "المناخ" }, { en: "El Zohour", ar: "الزهور" }, { en: "El Sharq", ar: "الشرق" }],
  Luxor: [{ en: "East Bank", ar: "البر الشرقي" }, { en: "West Bank", ar: "البر الغربي" }, { en: "Karnak", ar: "الكرنك" }, { en: "Downtown", ar: "وسط المدينة" }],
  Aswan: [{ en: "Corniche", ar: "الكورنيش" }, { en: "Elephantine Island", ar: "جزيرة الفنتين" }, { en: "Sehel", ar: "سهيل" }, { en: "Downtown", ar: "وسط المدينة" }],
};
