import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { getHalls, sized } from "@/lib/portfolio";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "예식장별 본식스냅 사진",
  description: "위브스냅이 실제로 촬영한 예식장별 본식스냅 사진이에요. 내 예식장을 골라 같은 홀, 같은 조명에서 어떻게 나오는지 확인하세요.",
  alternates: { canonical: "/portfolio" },
};

export default async function PortfolioPage() {
  const halls = await getHalls();

  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-6xl px-5 pt-6 lg:px-10 lg:pt-12">
        <h1 className="font-serif text-[34px] font-semibold leading-tight lg:text-[44px]">예식장으로 찾기</h1>
        <p className="mt-3 max-w-xl text-[15px] leading-7 text-soft">
          내 예식장을 누르면 그곳에서 실제로 찍은 사진만 볼 수 있어요. 같은 홀, 같은 조명에서 어떻게 나오는지 미리 확인해 보세요.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
          {halls.map((h, i) => (
            <Link key={h.hall} href={`/portfolio/${encodeURIComponent(h.hall)}`} className="group flex flex-col gap-2">
              <span className="block overflow-hidden rounded-[3px]">
                <img
                  src={sized(h.cover, 600)}
                  alt={`${h.label} 본식스냅`}
                  loading={i < 4 ? "eager" : "lazy"}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </span>
              <span className="font-serif text-[18px] font-semibold">{h.label}</span>
              <span className="-mt-1.5 text-[13px] text-dim">사진 {h.count}장</span>
            </Link>
          ))}
        </div>
        {halls.length === 0 && <p className="mt-8 text-[15px] text-muted">사진을 불러오지 못했어요. 잠시 뒤 다시 열어주세요.</p>}
        <div className="mt-12 flex flex-col gap-2.5 rounded-[3px] bg-card p-6 lg:max-w-xl">
          <b className="font-serif text-[20px] font-semibold">내 예식장이 없나요?</b>
          <p className="text-[14px] leading-7 text-soft">목록에 없는 곳도 촬영해요. 서울·경기·충청이면 출장비 없이 가요(기간 한정).</p>
          <Link href="/inquiry" className="self-start border-b border-paper pb-0.5 text-[15px] font-medium">
            그 예식장으로 날짜 확인하기
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
