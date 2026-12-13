import Link from "next/link";
import { BLOG_URL, INSTAGRAM_URL } from "@/lib/site";

export default function Footer({ cta = true }: { cta?: boolean }) {
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-10 pt-14 lg:px-10">
      {cta && (
        <Link href="/inquiry" className="btn mb-8 lg:max-w-sm">
          내 예식일 촬영 가능한지 보기
        </Link>
      )}
      <p className="text-[12px] leading-relaxed text-dim">
        위브스냅 · 대표 김재선 · 2017년부터 본식스냅 ·{" "}
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="underline underline-offset-2">
          인스타 @wevesnap
        </a>{" "}
        ·{" "}
        <a href={BLOG_URL} target="_blank" rel="noreferrer" className="underline underline-offset-2">
          블로그 weve_snap
        </a>
      </p>
    </footer>
  );
}
