"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { Languages, Loader2, Lock, Pencil } from "lucide-react";
import { translateArToEn } from "@/lib/admin-actions";

export const slugify = (v: string) =>
  v.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

type Props = {
  /** when set, renders an auto-generated slug field driven by the English text */
  slug?: { name: string; label: string; defaultValue?: string; editLabel: string; hint: string };
  arName: string; enName: string;
  arLabel: string; enLabel: string;
  arDefault?: string; enDefault?: string;
  multiline?: boolean; required?: boolean;
  autoLabel: string; failLabel: string; retranslate: string;
};

/**
 * Arabic input + English input. While the user types Arabic, the English
 * field is filled in automatically (debounced). As soon as the user edits the
 * English text by hand it stops being overwritten; the button re-translates on demand.
 */
export function TranslatedField({
  slug, arName, enName, arLabel, enLabel, arDefault = "", enDefault = "", multiline, required, autoLabel, failLabel, retranslate,
}: Props) {
  const [ar, setAr] = useState(arDefault);
  const [en, setEn] = useState(enDefault);
  const [manual, setManual] = useState(!!enDefault); // existing English is never overwritten silently
  const isEdit = !!slug?.defaultValue;
  const [slugVal, setSlugVal] = useState(slug?.defaultValue ?? slugify(enDefault));
  const [slugManual, setSlugManual] = useState(false);
  const [slugOpen, setSlugOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [pending, start] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const seq = useRef(0);

  function syncSlug(enText: string) {
    if (slug && !isEdit && !slugManual) setSlugVal(slugify(enText));
  }

  function run(text: string) {
    const id = ++seq.current;
    start(async () => {
      const out = await translateArToEn(text);
      if (id !== seq.current) return; // stale
      if (out) { setEn(out); setFailed(false); syncSlug(out); } else setFailed(true);
    });
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  function onAr(v: string) {
    setAr(v);
    clearTimeout(timer.current);
    if (manual || !v.trim()) return;
    timer.current = setTimeout(() => run(v), 900);
  }

  const Tag = multiline ? "textarea" : "input";
  return (
    <>
      <div>
        <label className="label">{arLabel}</label>
        <Tag name={arName} required={required} value={ar} onChange={(e) => onAr(e.target.value)} className="field" dir="rtl" />
      </div>
      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className="label !mb-0">{enLabel}</label>
          <button
            type="button"
            disabled={pending || !ar.trim()}
            onClick={() => { setManual(false); run(ar); }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent disabled:opacity-40"
            title={retranslate}
          >
            {pending ? <Loader2 className="size-3.5 animate-spin" /> : <Languages className="size-3.5" />}
            {pending ? autoLabel : retranslate}
          </button>
        </div>
        <Tag name={enName} required={required} value={en} onChange={(e) => { setEn(e.target.value); setManual(true); syncSlug(e.target.value); }} className="field" dir="ltr" />
        {failed && <p className="mt-1 text-xs text-red-500">{failLabel}</p>}
      </div>
      {slug && (
        <div className="sm:col-span-2">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label className="label !mb-0">{slug.label}</label>
            <button type="button" onClick={() => setSlugOpen((o) => !o)} className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
              {slugOpen ? <Lock className="size-3.5" /> : <Pencil className="size-3.5" />} {slug.editLabel}
            </button>
          </div>
          <input
            name={slug.name}
            value={slugVal}
            readOnly={!slugOpen}
            onChange={(e) => { setSlugVal(slugify(e.target.value)); setSlugManual(true); }}
            placeholder="auto-generated-from-title"
            className={`field font-mono text-sm ${slugOpen ? "" : "cursor-not-allowed opacity-70"}`}
            dir="ltr"
          />
          <p className="mt-1 text-xs text-muted">{isEdit ? slug.hint : "/units/" + (slugVal || "…")}</p>
        </div>
      )}
    </>
  );
}
