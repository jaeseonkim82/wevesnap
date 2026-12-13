"use client";

import { useEffect, useRef, useState } from "react";

export type HeroSlide = { src: string; alt: string; hall: string; position?: string };

const INTERVAL = 5000;

// 홈 맨 위 사진. 5초마다 천천히 바뀌고, 손가락으로 넘기거나 점을 눌러 고를 수 있어요.
// '동작 줄이기'를 켠 기기에서는 자동으로 넘기지 않아요.
export default function HeroSlider({ slides, className = "" }: { slides: readonly HeroSlide[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const n = slides.length;

  useEffect(() => {
    if (n < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % n);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [n, paused, index]);

  const go = (i: number) => setIndex(((i % n) + n) % n);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      aria-roledescription="carousel"
      aria-label="위브스냅 본식 사진"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {slides.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={s.alt}
          aria-hidden={i !== index}
          fetchPriority={i === 0 ? "high" : "low"}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out ${i === index ? "opacity-100" : "opacity-0"}`}
          style={{ objectPosition: s.position ?? "50% 30%" }}
        />
      ))}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent lg:hidden" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-b from-transparent to-ink lg:h-24 lg:from-transparent lg:to-black/50" />
      {n > 1 && (
        <div className="absolute right-3 top-16 flex items-center lg:bottom-3 lg:top-auto">
          <span className="mr-2 text-[12px] text-paper/80" aria-live="polite">
            {slides[index].hall}
          </span>
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`${i + 1}번째 사진 (${s.hall})`}
              aria-current={i === index}
              className="flex h-8 w-5 items-center justify-center"
            >
              <span className={`block h-1.5 rounded-full transition-all ${i === index ? "w-4 bg-gold" : "w-1.5 bg-paper/50"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
