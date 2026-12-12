import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/common/Header";
import { ADD_ONS, PACKAGES, TERMS, VIDEO_CHAPTERS } from "@/lib/site";

export const metadata: Metadata = {
  title: "본식스냅 가격 · 촬영비용",
  description:
    "위브스냅 본식스냅 55만원, 본식스냅+영상 95만원. 원본 전체·보정 40장, 4K 2캠 영상, 서브스냅·앨범 비용과 출장비·계약금까지 한 페이지에 정리했어요.",
  alternates: { canonical: "/pricing" },
};

const card =
  "rounded-[1.5rem] border border-[#e3d8cc] bg-white p-5 shadow-[0_18px_40px_rgba(0,0,0,0.04)] sm:rounded-[2rem] sm:p-8";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#f6f2ec] text-[#1d1815]">
      <Header />

      <section className="bg-[#1d1815] px-5 pb-14 pt-32 text-white sm:px-10 sm:pb-16 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-white/55 sm:text-sm sm:tracking-[0.32em]">Pricing</p>
          <h1 className="mt-5 break-keep text-[34px] font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
            위브스냅 촬영비용 안내
          </h1>
          <p className="mt-5 max-w-2xl break-keep text-[14px] leading-7 text-white/72 sm:mt-6 sm:text-base sm:leading-8">
            세 가지 구성 중에 고르시고, 필요한 것만 더하세요. 상담 때 안내드리는 가격도 이 페이지와 같아요.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-10 sm:py-14 lg:px-16">
        <div className="grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div key={pkg.id} className={card}>
              <h2 className="text-[22px] font-semibold tracking-[-0.03em] sm:text-2xl">{pkg.name}</h2>
              <p className="mt-4 whitespace-nowrap">
                <span className="text-[40px] font-semibold leading-none sm:text-5xl">{pkg.price}</span>
                <span className="ml-1 text-[20px] font-semibold sm:text-2xl">만원</span>
              </p>
              <ul className="mt-6 space-y-2 text-[14px] leading-7 text-[#5f554d] sm:text-base">
                {pkg.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className={card}>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#9b846d] sm:text-sm">Video</p>
            <h2 className="mt-3 text-[22px] font-semibold sm:text-2xl">영상 구성 · 4K 2캠 기본</h2>
            <p className="mt-3 break-keep text-[14px] leading-7 text-[#6b625b]">챕터별로 나눠서 전달해 드려요.</p>
            <table className="mt-5 w-full text-[14px] sm:text-base">
              <tbody>
                {VIDEO_CHAPTERS.map(([name, length], i) => (
                  <tr key={name} className="border-b border-[#eee5db] last:border-0">
                    <td className="py-3">
                      {i + 1}. {name}
                    </td>
                    <td className="py-3 text-right text-[#6b625b]">{length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={card}>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#9b846d] sm:text-sm">Add On</p>
            <h2 className="mt-3 text-[22px] font-semibold sm:text-2xl">따로 고르는 것</h2>
            <table className="mt-5 w-full text-[14px] sm:text-base">
              <tbody>
                {ADD_ONS.map(([name, desc, price]) => (
                  <tr key={name} className="border-b border-[#eee5db] last:border-0">
                    <td className="py-3">
                      {name}
                      <span className="block text-[13px] text-[#9b846d]">{desc}</span>
                    </td>
                    <td className="whitespace-nowrap py-3 text-right font-semibold">{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={`${card} mt-6`}>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#9b846d] sm:text-sm">Notice</p>
          <h2 className="mt-3 text-[22px] font-semibold sm:text-2xl">계약 전에 알아두실 것</h2>
          <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {TERMS.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-4 border-b border-[#eee5db] py-3 text-[14px] sm:text-base">
                <dt className="text-[#6b625b]">{term}</dt>
                <dd className="text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 break-keep text-[13px] leading-7 text-[#6b625b] sm:text-base">
            위에 적힌 것 말고 추가 비용은 없어요. 촬영 지역 밖 예식은 출장비를 상담 때 먼저 알려드리고, 예식장을 알려주시면 총액을 바로 계산해 드려요.
          </p>
        </div>

        <div className="mt-6 rounded-[1.5rem] bg-[#1d1815] p-6 text-white sm:rounded-[2rem] sm:p-10">
          <h2 className="break-keep text-[22px] font-semibold leading-tight sm:text-3xl">내 예식일, 촬영 가능한지 먼저 확인해 보세요</h2>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/inquiry"
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-[14px] font-semibold text-[#1d1815] sm:py-4"
            >
              촬영 가능 날짜 확인
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3.5 text-[14px] font-semibold text-white sm:py-4"
            >
              포트폴리오 먼저 보기
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
