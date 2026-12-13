"use client";
import { useCallback, useEffect, useState } from "react";
import type { Img } from "@/lib/types";
import { IconBack, IconArrow, IconClose } from "./Icons";

type Props = { images: Img[]; variant?: "grid" | "hero" };

// A grid of photos. Tap one to see it full screen, with arrows and keyboard support.
export default function Gallery({ images, variant = "grid" }: Props) {
  const [idx, setIdx] = useState<number | null>(null);
  const n = images.length;
  const next = useCallback(() => setIdx((i) => (i === null ? i : (i + 1) % n)), [n]);
  const prev = useCallback(() => setIdx((i) => (i === null ? i : (i - 1 + n) % n)), [n]);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [idx, next, prev]);

  if (!n) return null;
  const cur = idx !== null ? images[idx] : null;

  return (
    <>
      <ul className={variant === "hero" ? "grid gap-3 sm:grid-cols-3" : "grid grid-cols-2 gap-3 sm:grid-cols-3"}>
        {images.map((im, i) => (
          <li key={i} className={variant === "hero" && i === 0 && n > 2 ? "sm:col-span-3" : ""}>
            <button onClick={() => setIdx(i)} className="group block w-full overflow-hidden rounded-xl border border-line bg-card text-left" aria-label={`View photo: ${im.caption || im.alt}`}>
              <img
                src={im.url}
                alt={im.alt}
                loading="lazy"
                decoding="async"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${variant === "hero" && i === 0 && n > 2 ? "aspect-[16/8]" : "aspect-[4/3]"}`}
              />
            </button>
            {im.caption && <p className="mt-1.5 text-xs text-muted">{im.caption}</p>}
          </li>
        ))}
      </ul>

      {cur && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-50 flex flex-col bg-black/90 p-4" onClick={() => setIdx(null)}>
          <div className="flex justify-end">
            <button aria-label="Close photo" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white" onClick={() => setIdx(null)}><IconClose /></button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center gap-2" onClick={(e) => e.stopPropagation()}>
            {n > 1 && <button aria-label="Previous photo" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white" onClick={prev}><IconBack /></button>}
            <img src={cur.url} alt={cur.alt} className="max-h-full max-w-full rounded-lg object-contain" />
            {n > 1 && <button aria-label="Next photo" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white" onClick={next}><IconArrow /></button>}
          </div>
          <p className="mt-3 text-center text-sm text-white/80">{cur.caption || cur.alt}</p>
        </div>
      )}
    </>
  );
}
