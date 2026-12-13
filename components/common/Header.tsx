import Link from "next/link";
import BackButton from "@/components/common/BackButton";

// overlay: 홈처럼 첫 사진 위에 얹을 때
export default function Header({ overlay = false }: { overlay?: boolean }) {
  return (
    <header className={`${overlay ? "absolute" : "sticky bg-ink/90 backdrop-blur"} inset-x-0 top-0 z-50`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-10">
        <div className="flex items-center gap-1">
          {!overlay && <BackButton />}
          <Link href="/" className="text-[19px] font-semibold tracking-wide">
            위브스냅
          </Link>
        </div>
        <nav className="flex items-center gap-4 text-[14px] text-[#d9d2c7] sm:gap-7">
          <Link href="/portfolio">예식장</Link>
          <Link href="/pricing">가격</Link>
          <Link href="/inquiry" className="border-b border-paper pb-0.5 font-medium text-paper">
            날짜 확인
          </Link>
        </nav>
      </div>
    </header>
  );
}
