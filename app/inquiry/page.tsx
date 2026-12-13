"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { INSTAGRAM_URL, KAKAO_URL, PACKAGES, SITE_URL } from "@/lib/site";

const field = "flex flex-col gap-2 text-[15px] font-medium";
const input =
  "h-12 w-full border-0 border-b border-edge bg-transparent px-0 text-[16px] font-normal text-paper outline-none placeholder:text-dim focus:border-gold [color-scheme:dark]";

const choices = [...PACKAGES.map((p) => ({ id: p.id as string, label: p.name, price: `${p.price}만원` })), { id: "", label: "아직 모르겠어요", price: "" }];

function InquiryForm() {
  const searchParams = useSearchParams();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [hall, setHall] = useState(searchParams.get("hall") ?? "");
  const [pkg, setPkg] = useState("");
  const [phone, setPhone] = useState("");
  const [memo, setMemo] = useState("");
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const pkgName = choices.find((c) => c.id === pkg)?.label ?? "아직 모르겠어요";
  const quotePath = `/quote?${new URLSearchParams({ d: date, h: hall, ...(pkg ? { p: pkg } : {}) })}`;
  const message = `안녕하세요, 촬영 가능 여부 문의드려요.

예식일: ${date || "-"}
예식 시간: ${time || "-"}
예식장: ${hall || "-"}
원하는 구성: ${pkgName}${phone ? `\n연락처: ${phone}` : ""}${memo ? `\n문의: ${memo}` : ""}
견적서: ${SITE_URL}${quotePath}`;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, time, hall, pkg: pkgName, phone, memo }),
      keepalive: true,
    }).catch(() => {});

    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    setSent(true);
    window.open(`${KAKAO_URL}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-7">
      <label className={field}>
        예식일 *
        <input id="date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={input} />
      </label>
      <label className={field}>
        예식 시간
        <input id="time" placeholder="예: 오후 1시" value={time} onChange={(e) => setTime(e.target.value)} className={input} />
      </label>
      <label className={field}>
        예식장 *
        <input id="hall" required placeholder="예: KT컨벤션" value={hall} onChange={(e) => setHall(e.target.value)} className={input} />
      </label>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-3 text-[15px] font-medium">구성</legend>
        {choices.map((c) => (
          <label
            key={c.label}
            className={`flex min-h-12 cursor-pointer items-center justify-between gap-3 border px-4 text-[15px] ${pkg === c.id ? "border-gold bg-[#231e19]" : "border-line"}`}
          >
            <span className="flex items-center gap-3">
              <input type="radio" name="pkg" checked={pkg === c.id} onChange={() => setPkg(c.id)} className="accent-[#d8b98a]" />
              {c.label}
            </span>
            <span className="text-soft">{c.price}</span>
          </label>
        ))}
      </fieldset>

      <label className={field}>
        <span>
          연락처 <span className="font-normal text-dim">(선택)</span>
          <small className="mt-1 block text-[13px] font-normal text-dim">카톡 답장을 못 보셨을 때만 문자 드려요.</small>
        </span>
        <input id="phone" type="tel" inputMode="tel" placeholder="010-" value={phone} onChange={(e) => setPhone(e.target.value)} className={input} />
      </label>
      <label className={field}>
        궁금한 점
        <textarea
          id="memo"
          rows={3}
          placeholder="예: 2부 예식도 찍어주시나요?"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          className="w-full border-0 border-b border-edge bg-transparent py-2 text-[16px] font-normal text-paper outline-none placeholder:text-dim focus:border-gold"
        />
      </label>

      <div className="mt-2 flex flex-col gap-3">
        <button type="submit" className="btn w-full">
          카카오톡으로 날짜 확인 요청
        </button>
        <p className="text-center text-[13px] leading-6 text-soft">
          누르면 카카오톡 오픈채팅이 열리고, 적은 내용과 견적서 링크가 함께 가요.
          <br />
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            인스타 DM(@wevesnap)
          </a>
          으로 물어보셔도 돼요.
        </p>
      </div>

      {sent && (
        <div className="flex flex-col gap-3 rounded-[3px] bg-card p-5 text-[14px] leading-7 text-soft">
          {copied && <p>적은 내용이 복사됐어요. 카카오톡 창이 비어 있으면 붙여넣기만 해 주세요.</p>}
          {date && hall && (
            <a href={quotePath} className="btn-line text-paper">
              내 견적서 미리 보기
            </a>
          )}
        </div>
      )}
    </form>
  );
}

export default function InquiryPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-10 lg:pt-12">
        <section className="flex flex-col gap-4">
          <h1 className="font-serif text-[34px] font-semibold leading-tight lg:text-[44px]">
            촬영 가능한
            <br />
            날짜 확인
          </h1>
          <p className="text-[15px] leading-7 text-soft">예식일과 예식장만 알려주시면 촬영 가능 여부와 총액을 바로 답장드려요.</p>
          <div className="mt-4 flex flex-col gap-2 rounded-[3px] bg-card p-5">
            <b className="font-serif text-[19px] font-semibold">그다음은 이렇게 돼요</b>
            <ol className="list-decimal pl-5 text-[14px] leading-8 text-soft">
              <li>촬영 가능 여부와 총액 답장</li>
              <li>전자서명 계약, 계약금 10만원</li>
              <li>예식 당일 잔금, 7일 안에 사진 원본 전달</li>
            </ol>
          </div>
        </section>
        <section>
          <Suspense>
            <InquiryForm />
          </Suspense>
        </section>
      </div>
      <Footer cta={false} />
    </main>
  );
}
