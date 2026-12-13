import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import CopyLink from "@/components/quote/CopyLink";
import { ALBUMS, CANCEL_POLICY, KAKAO_URL, PACKAGES, QUOTE_SNAP, QUOTE_VIDEO, SUB_SNAP_PRICE } from "@/lib/site";

export const metadata: Metadata = {
  title: "표준 견적서",
  description: "예식일·예식장·구성을 넣으면 위브스냅 표준 견적서를 바로 보여드려요.",
  robots: { index: false },
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() ?? "";
const WEEK = ["일", "월", "화", "수", "목", "금", "토"];

function longDate(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return `${m[1]}년 ${+m[2]}월 ${+m[3]}일 (${WEEK[d.getUTCDay()]})`;
}

const statusColor = { 포함: "text-ok", 별도: "text-gold", 없음: "text-ok" } as const;
const h2 = "font-serif text-[21px] font-semibold";

function Rows({ rows }: { rows: typeof QUOTE_SNAP }) {
  return (
    <div>
      {rows.map(([label, status, value]) => (
        <div key={label} className="grid grid-cols-[6.5em_1fr_auto] items-baseline gap-3 border-b border-line py-3 text-[14px]">
          <span>{label}</span>
          <span className="text-soft">{value}</span>
          <span className={`text-[12px] font-bold ${statusColor[status]}`}>{status}</span>
        </div>
      ))}
    </div>
  );
}

function Builder() {
  const label = "flex flex-col gap-2 text-[15px] font-medium";
  const input = "h-12 border-0 border-b border-edge bg-transparent text-[16px] font-normal outline-none focus:border-gold [color-scheme:dark]";
  return (
    <form action="/quote" className="flex max-w-xl flex-col gap-7">
      <label className={label}>
        예식일
        <input id="d" name="d" type="date" required className={input} />
      </label>
      <label className={label}>
        예식장
        <input id="h" name="h" required placeholder="예: KT컨벤션" className={input} />
      </label>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-3 text-[15px] font-medium">구성</legend>
        {PACKAGES.map((p, i) => (
          <label key={p.id} className="flex min-h-12 cursor-pointer items-center justify-between gap-3 border border-line px-4 text-[15px] has-[:checked]:border-gold has-[:checked]:bg-[#231e19]">
            <span className="flex items-center gap-3">
              <input type="radio" name="p" value={p.id} defaultChecked={i === 1} className="accent-[#d8b98a]" />
              {p.name}
            </span>
            <span className="text-soft">{p.price}만원</span>
          </label>
        ))}
      </fieldset>
      <label className="flex min-h-12 items-center gap-3 text-[15px]">
        <input type="checkbox" name="s" value="1" className="h-5 w-5 accent-[#d8b98a]" />
        서브스냅 작가 추가 (+{SUB_SNAP_PRICE}만원)
      </label>
      <label className={label}>
        앨범
        <select id="a" name="a" className={`${input} bg-ink`}>
          {ALBUMS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
              {a.price ? ` (${a.price}만원)` : ""}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn">
        견적서 보기
      </button>
    </form>
  );
}

export default async function QuotePage({ searchParams }: Props) {
  const q = await searchParams;
  const date = one(q.d);
  const hall = one(q.h).slice(0, 40);
  const pkg = PACKAGES.find((p) => p.id === one(q.p)) ?? PACKAGES[0];
  const sub = one(q.s) === "1";
  const album = ALBUMS.find((a) => a.id === one(q.a)) ?? ALBUMS[0];
  const hasVideo = pkg.id !== "snap";
  const total = pkg.price + (sub ? SUB_SNAP_PRICE : 0) + album.price;
  const extras = [sub && `서브스냅 +${SUB_SNAP_PRICE}만`, album.price && `${album.name} ${album.price}만`].filter(Boolean).join(", ");

  return (
    <main className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-3xl px-5 pt-6 lg:pt-12">
        <p className="text-[14px] font-medium text-gold">위브스냅 표준 견적서</p>
        {!date || !hall ? (
          <>
            <h1 className="mt-2 font-serif text-[32px] font-semibold leading-tight">내 예식 견적서 만들기</h1>
            <p className="mb-8 mt-3 text-[15px] leading-7 text-soft">예식일과 예식장, 구성을 고르면 항목별로 포함·별도를 나눈 견적서가 바로 나와요.</p>
            <Builder />
          </>
        ) : (
          <>
            <h1 className="mt-2 font-serif text-[32px] font-semibold leading-[1.25] lg:text-[40px]">
              {longDate(date)}
              <br />
              {hall}
            </h1>
            <p className="mt-2 text-[13px] text-dim">이 링크로 언제든 다시 볼 수 있어요. 최종 금액은 계약서에 그대로 옮겨요.</p>

            <section className="-mx-5 mt-6 grid grid-cols-2 gap-3 bg-card px-5 py-6 sm:mx-0 sm:rounded-[3px]">
              <div>
                <span className="text-[13px] text-soft">기본 견적</span>
                <b className="block font-serif text-[34px] font-semibold">
                  {pkg.price}
                  <small className="text-[16px]">만원</small>
                </b>
                <span className="text-[13px] text-soft">{pkg.name}</span>
              </div>
              <div>
                <span className="text-[13px] text-soft">예상 최종가</span>
                <b className="block font-serif text-[34px] font-semibold text-gold">
                  {total}
                  <small className="text-[16px]">만원</small>
                </b>
                <span className="text-[13px] text-soft">{extras || "추가 선택 없음"}</span>
              </div>
            </section>

            <section className="pt-8">
              <h2 className={h2}>본식스냅</h2>
              <Rows rows={QUOTE_SNAP} />
            </section>
            {hasVideo && (
              <section className="pt-10">
                <h2 className={h2}>본식 영상</h2>
                <Rows rows={QUOTE_VIDEO} />
                {pkg.id === "snap-video-iphone" && <p className="mt-3 text-[14px] text-soft">아이폰 스냅 구성은 상담 때 안내드려요.</p>}
              </section>
            )}

            <section className="pt-10">
              <h2 className={h2}>결제와 취소</h2>
              <div className="flex justify-between gap-4 border-b border-line py-3 text-[14px]">
                <span>계약금</span>
                <span className="text-soft">10만원 (입금 후 날짜 확정)</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-line py-3 text-[14px]">
                <span>잔금</span>
                <span className="text-soft">{total - 10}만원, 예식 당일</span>
              </div>
              <ul className="mt-4 flex flex-col gap-1.5 text-[14px] leading-7 text-soft">
                {CANCEL_POLICY.map((c) => (
                  <li key={c}>· {c}</li>
                ))}
              </ul>
              <p className="mt-5 border-l-2 border-gold pl-3 text-[15px]">이 견적서에 없는 비용은 받지 않아요.</p>
            </section>

            <section className="flex flex-col gap-2.5 pt-10">
              <a href={KAKAO_URL} target="_blank" rel="noreferrer" className="btn">
                이 견적으로 카카오톡 상담하기
              </a>
              <CopyLink />
              <Link href="/quote" className="py-2 text-center text-[14px] text-soft underline underline-offset-4">
                구성 바꿔서 다시 만들기
              </Link>
            </section>
          </>
        )}
      </div>
      <Footer cta={false} />
    </main>
  );
}
