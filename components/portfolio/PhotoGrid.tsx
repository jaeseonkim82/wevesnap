"use client";

import { useCallback, useEffect, useState } from "react";

type Photo = { id: string; thumb: string; full: string };

export default function PhotoGrid({ photos, label }: { photos: Photo[]; label: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, move]);

  return (
    <>
      <div className="columns-2 gap-2 lg:columns-3 lg:gap-3">
        {photos.map((p, i) => (
          <button key={p.id} type="button" onClick={() => setOpen(i)} className="mb-2 block w-full break-inside-avoid lg:mb-3" aria-label={`${label} 사진 ${i + 1} 크게 보기`}>
            <img src={p.thumb} alt={`${label} 본식스냅 ${i + 1}`} loading={i < 4 ? "eager" : "lazy"} className="w-full rounded-[3px]" />
          </button>
        ))}
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95" onClick={() => setOpen(null)}>
          <img src={photos[open].full} alt={`${label} 본식스냅 ${open + 1}`} className="max-h-[88vh] max-w-[94vw] object-contain" onClick={(e) => e.stopPropagation()} />
          <button type="button" onClick={() => setOpen(null)} className="absolute right-3 top-3 h-11 w-11 text-[28px] text-paper/80" aria-label="닫기">
            ×
          </button>
          <button type="button" onClick={(e) => (e.stopPropagation(), move(-1))} className="absolute left-1 top-1/2 h-14 w-11 -translate-y-1/2 text-[28px] text-paper/70" aria-label="이전 사진">
            ‹
          </button>
          <button type="button" onClick={(e) => (e.stopPropagation(), move(1))} className="absolute right-1 top-1/2 h-14 w-11 -translate-y-1/2 text-[28px] text-paper/70" aria-label="다음 사진">
            ›
          </button>
          <span className="absolute bottom-4 text-[13px] text-paper/60">
            {open + 1} / {photos.length}
          </span>
        </div>
      )}
    </>
  );
}
