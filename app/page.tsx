import Link from "next/link";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { BLOG_URL, PACKAGES } from "@/lib/site";
import { getHalls, sized } from "@/lib/portfolio";

export const revalidate = 600;

// 예식장 타일: 첫 칸은 크게, 마지막 줄은 남는 칸 없이 꽉 채운다 (12칸 격자).
const LAST_ROW_LG: Record<number, string> = { 1: "lg:col-span-12 lg:aspect-[16/5]", 2: "lg:col-span-6 lg:aspect-[8/5]", 3: "lg:col-span-4 lg:aspect-[16/15]" };
function tileClass(i: number, n: number) {
  if (i === 0) return "col-span-12 aspect-[3/2] lg:col-span-6 lg:row-span-2 lg:aspect-auto";
  const mobile = (n - 1) % 2 === 1 && i === n - 1 ? "col-span-12 aspect-[8/5]" : "col-span-6 aspect-[4/5]";
  const k = n > 5 ? (n - 5) % 4 : 0;
  const desktop = k && i >= n - k ? LAST_ROW_LG[k] : "lg:col-span-3 lg:aspect-[4/5]";
  return `${mobile} ${desktop}`;
}

const reviews = ["/images/reviews/review-01.jpg", "/images/reviews/review-02.jpg", "/images/reviews/review-03.jpg", "/images/reviews/review-04.jpg"];

const packageNotes: Record<string, string> = {
  snap: "원본 전체 + 보정 40장",
  "snap-video": "4K 2캠, 챕터별 영상 4편",
  "snap-video-iphone": "아이폰 스냅 구성은 상담 때 안내",
};

const steps = ["예식일 · 예식장 남기기", "촬영 가능 여부와 총액 답장", "전자서명 계약, 계약금 10만원", "예식 후 7일 안에 사진 원본 전달"];

const faqs = [
  ["홀 조명이 어두워도 괜찮을까요?", "예식장마다 조명과 동선이 달라서, 다녀온 홀은 그곳에서 찍은 사진을 그대로 보여드려요. 예식장별 사진에서 내 홀을 먼저 확인해 보세요."],
  ["사진은 언제 받나요?", "사진 원본은 예식 후 7일 안에 보내드려요. 영상은 예식 후 90일 안에 전달해요."],
  ["추가 비용이 있나요?", "가격표에 적힌 것 말고는 없어요. 성수기 추가금도 없고, 충청권까지는 출장비도 받지 않아요(기간 한정). 앨범, 서브스냅, 폐백·2부 예식 촬영은 원할 때만 더해요."],
  ["예약은 어떻게 하나요?", "예식일과 예식장을 남겨주시면 촬영 가능 여부와 총액을 알려드려요. 계약금 10만원을 입금하면 날짜가 확정되고 전자서명 계약서를 보내드려요. 잔금은 예식 당일에 받아요."],
  ["사진 데이터는 안전하게 보관되나요?", "촬영 원본은 외장하드, NAS, 클라우드에 나누어 보관해요."],
];

export default async function HomePage() {
  const halls = await getHalls();

  return (
    <main className="min-h-screen">
      <Header overlay />

      <section className="mx-auto grid max-w-6xl lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14 lg:px-10 lg:pt-24">
        <div className="relative lg:order-2">
          <img
            src="/images/home/hero.jpg"
            alt="위브스냅이 촬영한 KT컨벤션 본식 신랑 신부"
            className="aspect-[3/4] w-full object-cover object-[50%_30%] lg:aspect-[4/5]"
          />
          <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-b from-transparent to-ink lg:hidden" />
        </div>
        <div className="relative -mt-24 flex flex-col gap-4 px-5 lg:order-1 lg:mt-0 lg:px-0">
          <h1 className="font-serif text-[34px] font-semibold leading-[1.28] lg:text-[48px]">
            예식날의 표정을
            <br />
            그대로 남겨요
          </h1>
          <p className="text-[15px] leading-7 text-soft lg:text-[17px]">
            2017년부터 본식만 찍어 온 위브스냅. 서울·경기·충청 예식을 촬영해요.
          </p>
          <Link href="/inquiry" className="btn mt-1 lg:max-w-sm">
            내 예식일 촬영 가능한지 보기
          </Link>
          <p className="text-center text-[13px] text-muted lg:text-left">본식스냅 55만원부터 · 원본 예식 후 7일 안에 전달</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-14 lg:px-10 lg:pt-24">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-3">
            <h2 className="font-serif text-[24px] font-semibold lg:text-[32px]">예식장별로 보기</h2>
            <p className="text-[14px] leading-7 text-muted lg:text-[15px]">다녀온 예식장 이름을 누르면 그곳에서 찍은 사진만 모아 보여드려요.</p>
          </div>
          <Link href="/portfolio" className="hidden text-[14px] text-soft underline underline-offset-4 lg:block">
            예식장 전체 보기
          </Link>
        </div>
        {halls.length > 0 ? (
          <div className="mt-5 grid grid-cols-12 gap-1.5 lg:gap-2">
            {halls.map((h, i) => (
              <Link
                key={h.hall}
                href={`/portfolio/${encodeURIComponent(h.hall)}`}
                className={`group relative block overflow-hidden rounded-[3px] ${tileClass(i, halls.length)}`}
              >
                <img
                  src={sized(h.cover, i === 0 ? 1200 : 600)}
                  alt={`${h.label} 본식스냅`}
                  loading={i < 3 ? "eager" : "lazy"}
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none ${i === 0 ? "lg:absolute lg:inset-0" : ""}`}
                />
                <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-black/70" />
                <span className="absolute bottom-2.5 left-3 text-[13px] font-medium lg:text-[15px]">
                  {h.label} <span className="text-paper/60">{h.count}</span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <Link href="/portfolio" className="btn-line mt-5">
            예식장별 사진 보기
          </Link>
        )}
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-5 pt-14 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:pt-24">
        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-[24px] font-semibold lg:text-[32px]">가격은 이게 전부예요</h2>
          <div>
            {PACKAGES.map((p, i) => (
              <div key={p.id} className="flex items-baseline justify-between border-b border-line py-4">
                <div className={i === 1 ? "text-gold" : ""}>
                  {p.name}
                  <small className="mt-1 block text-[13px] text-muted">{packageNotes[p.id]}</small>
                </div>
                <b className={`font-serif text-[26px] font-semibold ${i === 1 ? "text-gold" : ""}`}>{p.price}만</b>
              </div>
            ))}
          </div>
          <p className="text-[13px] leading-6 text-muted">
            더하고 싶을 때만: 서브스냅 작가 +35만, 앨범 6만·15만. 성수기 추가금 없음, 충청권까지 출장비 무료(기간 한정).
          </p>
          <Link href="/pricing" className="btn-line">
            구성 자세히 보기
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          <img src="/images/home/photographer.jpg" alt="위브스냅이 촬영한 CJ인재원 본식" loading="lazy" className="aspect-[3/2] w-full rounded-[3px] object-cover" />
          <h2 className="font-serif text-[24px] font-semibold lg:text-[32px]">찍는 사람, 김재선</h2>
          <p className="text-[15px] leading-7 text-muted">
            상담부터 촬영, 보정까지 직접 해요. 신부대기실부터 원판까지 하루의 흐름을 놓치지 않는 게 제 일이에요.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-5 pt-14 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:pt-24">
        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-[24px] font-semibold lg:text-[32px]">예약은 네 단계</h2>
          <ol className="list-decimal pl-5 text-[15px] leading-9 text-soft">
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="mb-2 font-serif text-[24px] font-semibold lg:text-[32px]">자주 묻는 것</h2>
          {faqs.map(([q, a]) => (
            <details key={q} className="group border-b border-line py-3">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[15px]">
                {q}
                <span className="text-muted transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
              </summary>
              <p className="pb-2 text-[14px] leading-7 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-14 lg:px-10 lg:pt-24">
        <h2 className="font-serif text-[24px] font-semibold lg:text-[32px]">받은 후기</h2>
        <p className="mt-3 text-[14px] leading-7 text-muted">고객님이 보내주신 카톡을 그대로 올려요. 이름은 가렸어요.</p>
        <div className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {reviews.map((src, i) => (
            <img key={src} src={src} alt={`위브스냅 고객 카톡 후기 ${i + 1}`} loading="lazy" className="aspect-[9/14] w-full rounded-[3px] bg-card object-contain" />
          ))}
        </div>
        <a href={BLOG_URL} target="_blank" rel="noreferrer" className="mt-4 inline-block text-[14px] text-gold underline underline-offset-4">
          네이버 블로그에서 후기 더 보기
        </a>
      </section>

      <Footer />
    </main>
  );
}
