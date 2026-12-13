import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { ADD_ONS, CANCEL_POLICY, PACKAGES, TERMS, VIDEO_CHAPTERS } from "@/lib/site";

export const metadata: Metadata = {
  title: "본식스냅 가격 · 촬영비용",
  description:
    "위브스냅 본식스냅 55만원, 본식스냅+영상 95만원. 원본 전체·보정 40장, 4K 2캠 영상, 서브스냅·앨범 비용과 출장비·계약금·잔금·취소 규정까지 한 페이지에 정리했어요.",
  alternates: { canonical: "/pricing" },
};

// 챕터 길이 막대 (가장 긴 본식 20분 기준)
const chapterWidth = [15, 75, 100, 75];
const h2 = "font-serif text-[22px] font-semibold lg:text-[28px]";
const row = "flex justify-between gap-4 border-b border-line py-3.5 text-[14px] lg:text-[15px]";

export default function PricingPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-6xl px-5 pt-6 lg:px-10 lg:pt-12">
        <h1 className="font-serif text-[34px] font-semibold leading-tight lg:text-[44px]">
          가격은
          <br className="lg:hidden" /> 이게 전부예요
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-7 text-soft">
          여기 적힌 것 말고 추가 비용은 없어요. 앨범과 서브스냅은 원할 때만 더해요. 상담 때 안내드리는 가격도 이 페이지와 같아요.
        </p>
      </section>

      <section className="mt-8 bg-card">
        <div className="mx-auto grid max-w-6xl px-5 py-4 lg:grid-cols-3 lg:gap-6 lg:px-10 lg:py-10">
          {PACKAGES.map((p, i) => (
            <div key={p.id} className={`flex flex-col gap-2 border-line py-5 ${i ? "border-t lg:border-t-0" : ""} ${i === 1 ? "-mx-3 rounded-[3px] bg-[#2a241e] px-3 lg:mx-0 lg:px-6" : "lg:px-6"}`}>
              <span className={`text-[15px] font-medium ${i === 1 ? "text-gold" : ""}`}>{p.name}</span>
              <b className="font-serif text-[44px] font-semibold leading-none">
                {p.price}
                <small className="ml-0.5 text-[18px]">만원</small>
              </b>
              <ul className="text-[14px] leading-7 text-soft">
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-12 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:pt-16">
        <section className="flex flex-col gap-4">
          <h2 className={h2}>영상은 이렇게 나눠 드려요</h2>
          {VIDEO_CHAPTERS.map(([name, len], i) => (
            <div key={name} className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[14px]">
                <span>{name}</span>
                <span className="text-soft">{len}</span>
              </div>
              <div className="h-1.5 bg-line">
                <div className="h-1.5 bg-gold" style={{ width: `${chapterWidth[i]}%` }} />
              </div>
            </div>
          ))}
          <p className="text-[13px] text-muted">4K 2캠으로 찍고, 예식 후 90일 안에 보내드려요.</p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className={h2}>원할 때만 더하기</h2>
          <div>
            {ADD_ONS.map(([name, sub, price]) => (
              <div key={name} className={row}>
                <span>
                  {name}
                  <small className="block text-[13px] text-dim">{sub}</small>
                </span>
                <span className="whitespace-nowrap">{price}</span>
              </div>
            ))}
            <div className={row}>
              <span>폐백 · 2부 예식 촬영</span>
              <span className="whitespace-nowrap text-soft">상담 때 안내</span>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className={h2}>조건</h2>
          <dl>
            {TERMS.map(([k, v]) => (
              <div key={k} className={row}>
                <dt className="flex-none">{k}</dt>
                <dd className="text-right text-soft">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={h2}>취소할 때</h2>
          <ul className="flex flex-col gap-2 text-[14px] leading-7 text-soft">
            {CANCEL_POLICY.map((c) => (
              <li key={c} className="border-l-2 border-gold pl-3">
                {c}
              </li>
            ))}
          </ul>
          <Link href="/quote" className="btn-line mt-4">
            내 예식 견적서 만들어 보기
          </Link>
        </section>
      </div>
      <Footer />
    </main>
  );
}
