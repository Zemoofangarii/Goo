import { getTranslations } from "next-intl/server";
import { Gem, Heart, Layers } from "lucide-react";

export default async function AboutPage() {
  const t = await getTranslations("about");
  const values = [
    { i: Gem, t: t("v1t"), d: t("v1d") },
    { i: Layers, t: t("v2t"), d: t("v2d") },
    { i: Heart, t: t("v3t"), d: t("v3d") },
  ];
  return (
    <div className="container-x pt-36">
      <p className="eyebrow" data-reveal>{t("eyebrow")}</p>
      <h1 className="display mt-4 max-w-4xl text-6xl md:text-8xl" data-reveal>{t("title")}</h1>
      <div className="mt-14 grid gap-8 text-lg leading-relaxed text-muted md:grid-cols-2">
        <p data-reveal>{t("p1")}</p>
        <p data-reveal>{t("p2")}</p>
      </div>

      <div className="relative mt-20 aspect-[21/9] overflow-hidden rounded-[2rem] bg-surface-2" data-reveal>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-parallax="-12"
          src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="absolute inset-0 h-[125%] w-full object-cover"
        />
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {values.map((v) => (
          <div key={v.t} data-reveal className="card p-8">
            <v.i className="text-accent" size={30} />
            <h3 className="display mt-8 text-4xl">{v.t}</h3>
            <p className="mt-2 text-muted">{v.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
