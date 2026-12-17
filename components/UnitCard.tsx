import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { BedDouble, Bath, Users, MapPin } from "lucide-react";
import type { Unit } from "@/lib/types";
import { t as pick } from "@/lib/i18n-fields";
import { money } from "@/lib/pricing";

export async function UnitCard({ unit }: { unit: Unit }) {
  const locale = await getLocale();
  const c = await getTranslations("common");
  const title = pick(unit as never, "title", locale);
  const place = `${pick(unit as never, "district", locale)}, ${pick(unit as never, "city", locale)}`;

  return (
    <Link
      href={`/units/${unit.slug}`}
      data-reveal
      className="group card block overflow-hidden transition duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={unit.images[0]}
          alt={title}
          loading="lazy"
          className="size-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        {unit.is_featured && (
          <span className="absolute start-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-ink">
            ★
          </span>
        )}
        <div className="glass absolute bottom-4 start-4 rounded-full px-4 py-1.5 text-sm font-bold">
          {money(unit.price_daily, unit.currency, locale)}
          <span className="ms-1 font-medium text-muted">{c("perNight")}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="display text-3xl">{title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
          <MapPin size={14} className="text-accent" />
          {place}
        </p>
        <div className="mt-5 flex items-center gap-5 border-t border-line pt-4 text-sm text-muted">
          <span className="flex items-center gap-1.5"><BedDouble size={16} />{unit.bedrooms}</span>
          <span className="flex items-center gap-1.5"><Bath size={16} />{unit.bathrooms}</span>
          <span className="flex items-center gap-1.5"><Users size={16} />{unit.guests}</span>
          <span className="ms-auto text-xs">
            {money(unit.price_monthly, unit.currency, locale)} {c("perMonth")}
          </span>
        </div>
      </div>
    </Link>
  );
}
