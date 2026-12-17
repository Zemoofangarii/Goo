"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, Star, X } from "lucide-react";

type Item =
  | { kind: "url"; id: string; src: string }
  | { kind: "file"; id: string; src: string; file: File };

type Labels = { add: string; hint: string; cover: string; remove: string; urls: string; urlsPlaceholder: string };

let seq = 0;
const nid = () => `i${++seq}`;

/**
 * Drag-and-drop / click image uploader with live previews.
 * Posts through the parent <form>: existing + pasted URLs → `image_urls`
 * (newline separated), newly picked files → `files`. First image is the cover.
 */
export function ImageUploader({ initial, labels }: { initial: string[]; labels: Labels }) {
  const [items, setItems] = useState<Item[]>(() => initial.map((src) => ({ kind: "url", id: nid(), src })));
  const [urlText, setUrlText] = useState("");
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const itemsRef = useRef(items);
  itemsRef.current = items;

  // keep the real <input type=file> in sync with the previewed files
  useEffect(() => {
    if (!fileInput.current) return;
    const dt = new DataTransfer();
    items.forEach((i) => i.kind === "file" && dt.items.add(i.file));
    fileInput.current.files = dt.files;
  }, [items]);

  // free blob URLs on unmount
  useEffect(() => () => itemsRef.current.forEach((i) => i.kind === "file" && URL.revokeObjectURL(i.src)), []);

  function addFiles(list: FileList | File[]) {
    const next: Item[] = Array.from(list)
      .filter((f) => f.type.startsWith("image/"))
      .map((file) => ({ kind: "file", id: nid(), file, src: URL.createObjectURL(file) }));
    if (next.length) setItems((p) => [...p, ...next]);
  }

  function remove(id: string) {
    setItems((p) => {
      const it = p.find((x) => x.id === id);
      if (it?.kind === "file") URL.revokeObjectURL(it.src);
      return p.filter((x) => x.id !== id);
    });
  }

  function makeCover(id: string) {
    setItems((p) => {
      const it = p.find((x) => x.id === id);
      return it ? [it, ...p.filter((x) => x.id !== id)] : p;
    });
  }

  const urls = items.filter((i) => i.kind === "url").map((i) => i.src);
  // Pasted URLs come after existing ones; cover order only applies within kinds on save.
  const imageUrlsValue = [...urls, ...urlText.split("\n").map((s) => s.trim()).filter(Boolean)].join("\n");

  return (
    <div className="grid gap-4">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
          drag ? "border-accent bg-accent/10" : "border-line hover:border-accent hover:bg-surface-2"
        }`}
      >
        <span className="grid size-12 place-items-center rounded-full bg-accent/15 text-accent"><ImagePlus className="size-6" /></span>
        <span className="font-semibold">{labels.add}</span>
        <span className="text-xs text-muted">{labels.hint}</span>
        <input ref={inputRef} type="file" accept="image/*" multiple hidden onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }} />
      </div>

      {/* the field actually submitted with the form */}
      <input ref={fileInput} type="file" name="files" multiple hidden />
      <input type="hidden" name="image_urls" value={imageUrlsValue} />

      {items.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((it, idx) => (
            <li key={it.id} className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-surface-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.src} alt="" className="size-full object-cover" />
              {idx === 0 && (
                <span className="absolute start-2 top-2 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold text-accent-ink">{labels.cover}</span>
              )}
              <div className="absolute end-2 top-2 flex gap-1.5">
                {idx !== 0 && (
                  <button type="button" onClick={() => makeCover(it.id)} title={labels.cover} className="grid size-7 place-items-center rounded-full bg-black/60 text-white opacity-0 transition hover:bg-accent hover:text-accent-ink group-hover:opacity-100 focus:opacity-100">
                    <Star className="size-3.5" />
                  </button>
                )}
                <button type="button" onClick={() => remove(it.id)} title={labels.remove} aria-label={labels.remove} className="grid size-7 place-items-center rounded-full bg-black/60 text-white transition hover:bg-red-500">
                  <X className="size-4" />
                </button>
              </div>
              {it.kind === "file" && <span className="absolute bottom-2 start-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white">NEW</span>}
            </li>
          ))}
        </ul>
      )}

      <div>
        <label className="label">{labels.urls}</label>
        <textarea value={urlText} onChange={(e) => setUrlText(e.target.value)} placeholder={labels.urlsPlaceholder} className="field !min-h-20 font-mono text-xs" dir="ltr" />
      </div>
    </div>
  );
}
