"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/common/Header";
import { INSTAGRAM_URL, KAKAO_URL, PACKAGES } from "@/lib/site";

const inputClass =
  "h-12 w-full rounded-xl border border-[#e3d8cc] bg-white px-4 text-[15px] text-[#1d1815] outline-none focus:border-[#9b846d]";

function InquiryForm() {
  const searchParams = useSearchParams();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [hall, setHall] = useState(searchParams.get("hall") ?? "");
  const [pkg, setPkg] = useState("모르겠어요");
  const [memo, setMemo] = useState("");
  const [copied, setCopied] = useState(false);

  const message = `안녕하세요, 촬영 가능 여부 문의드려요.

예식일: ${date || "-"}
예식 시간: ${time || "-"}
예식장: ${hall || "-"}
원하는 구성: ${pkg}${memo ? `\n문의: ${memo}` : ""}`;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, time, hall, pkg, memo }),
      keepalive: true,
    }).catch(() => {});

    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }

    window.open(`${KAKAO_URL}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
      <label className="flex flex-col gap-2 text-[14px] font-medium">
        예식일
        <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
      </label>

      <label className="flex flex-col gap-2 text-[14px] font-medium">
        예식 시간
        <input placeholder="예: 오후 1시" value={time} onChange={(e) => setTime(e.target.value)} className={inputClass} />
      </label>

      <label className="flex flex-col gap-2 text-[14px] font-medium">
        예식장
        <input required placeholder="예: KT컨벤션 웨딩홀" value={hall} onChange={(e) => setHall(e.target.value)} className={inputClass} />
      </label>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-[14px] font-medium">원하는 구성</legend>
        {[...PACKAGES.map((p) => `${p.name} ${p.price}만원`), "모르겠어요"].map((label) => (
          <label
            key={label}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[#e3d8cc] bg-white px-4 text-[15px]"
          >
            <input type="radio" name="pkg" checked={pkg === label} onChange={() => setPkg(label)} />
            {label}
          </label>
        ))}
      </fieldset>

      <label className="flex flex-col gap-2 text-[14px] font-medium">
        더 궁금한 점 (선택)
        <textarea
          rows={3}
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          className="w-full rounded-xl border border-[#e3d8cc] bg-white p-4 text-[15px] outline-none focus:border-[#9b846d]"
        />
      </label>

      <button type="submit" className="mt-2 h-14 rounded-full bg-[#1d1815] text-[15px] font-semibold text-white">
        카카오톡으로 보내기
      </button>

      {copied && (
        <p className="rounded-xl bg-[#f8f4ee] p-4 text-[14px] leading-7 text-[#5f554d]">
          적은 내용이 복사됐어요. 카카오톡 창에 내용이 비어 있으면 붙여넣기만 해 주세요.
        </p>
      )}

      <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="py-2 text-center text-[14px] text-[#6b625b] underline">
        인스타그램 DM이 편하시면 여기로
      </a>
    </form>
  );
}

export default function InquiryPage() {
  return (
    <main className="min-h-screen bg-[#f6f2ec] text-[#1d1815]">
      <Header />
      <section className="bg-[#1d1815] px-5 pb-12 pt-32 text-white sm:px-10">
        <div className="mx-auto max-w-xl">
          <h1 className="break-keep text-[30px] font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
            예식일 촬영 가능한지
            <br />
            먼저 확인해 드려요
          </h1>
          <p className="mt-4 break-keep text-[14px] leading-7 text-white/75 sm:text-base">
            예식일과 예식장만 알려주시면 가능 여부와 총액을 한 번에 보내드려요.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-xl px-5 pb-16 sm:px-10">
        <Suspense>
          <InquiryForm />
        </Suspense>
      </section>
    </main>
  );
}
