"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { INSTAGRAM_URL, KAKAO_URL, PACKAGES, PHOTO_DAYS, SITE_URL } from "@/lib/site";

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
  const [contact, setContact] = useState("");
  const [memo, setMemo] = useState("");
  const [agree, setAgree] = useState(false);
  const [state, setState] = useState<"form" | "sending" | "saved" | "unsaved">("form");
  const [copied, setCopied] = useState(false);

  const pkgName = choices.find((c) => c.id === pkg)?.label ?? "아직 모르겠어요";
  const quotePath = `/quote?${new URLSearchParams({ d: date, h: hall, ...(pkg ? { p: pkg } : {}) })}`;
  const summary: [string, string][] = [
    ["예식일", date],
    ["예식 시간", time || "-"],
    ["예식장", hall],
    ["구성", pkgName],
    ["연락받을 곳", contact],
    ...(memo ? ([["궁금한 점", memo]] as [string, string][]) : []),
  ];
  const message = `안녕하세요, 촬영 가능 여부 문의드려요.\n\n${summary.map(([k, v]) => `${k}: ${v}`).join("\n")}\n견적서: ${SITE_URL}${quotePath}`;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setState("sending");
    let saved = false;
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, time, hall, pkg: pkgName, contact, memo, quote: quotePath }),
      });
      saved = Boolean((await res.json()).saved);
    } catch {
      saved = false;
    }
    setState(saved ? "saved" : "unsaved");
    window.scrollTo({ top: 0 });
  }

  async function sendKakao() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    window.open(KAKAO_URL, "_blank", "noopener");
  }

  if (state === "saved" || state === "unsaved") {
    return (
      <div className="flex flex-col gap-5">
        <div className="rounded-[3px] bg-card p-5">
          <b className="text-[19px] font-semibold">{state === "saved" ? "문의가 접수됐어요" : "아래 내용을 카카오톡으로 보내주세요"}</b>
          <p className="mt-2 text-[14px] leading-7 text-soft">
            {state === "saved"
              ? `적어주신 곳(${contact})으로 촬영 가능 여부와 총액을 알려드릴게요. 빨리 받고 싶으면 카카오톡으로도 보내주세요.`
              : "지금은 홈페이지에 기록이 남지 않았어요. 버튼을 누르면 내용이 복사되고 오픈채팅이 열려요. 채팅창에 붙여넣기만 하면 돼요."}
          </p>
        </div>
        <dl className="text-[14px]">
          {summary.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-line py-3">
              <dt className="flex-none text-soft">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={sendKakao} className="btn w-full">
          {copied ? "복사됐어요. 오픈채팅에 붙여넣어 주세요" : "내용 복사하고 카카오톡 열기"}
        </button>
        <a href={quotePath} className="btn-line">
          내 견적서 보기
        </a>
        <button type="button" onClick={() => setState("form")} className="py-2 text-[14px] text-soft underline underline-offset-4">
          고쳐서 다시 보내기
        </button>
      </div>
    );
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
          연락받을 곳 *
          <small className="mt-1 block text-[13px] font-normal text-dim">휴대폰 번호나 인스타 아이디 중 편한 것 하나요.</small>
        </span>
        <input id="contact" required placeholder="010-0000-0000 또는 @인스타아이디" value={contact} onChange={(e) => setContact(e.target.value)} className={input} />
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

      <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-6 text-soft">
        <input id="agree" type="checkbox" required checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-5 w-5 flex-none accent-[#d8b98a]" />
        <span>
          [필수] 개인정보 수집·이용 동의: 적어주신 예식 정보와 연락처는 촬영 상담과 계약 안내에만 쓰고, 계약하지 않으면 6개월 뒤 지워요.
        </span>
      </label>

      <div className="flex flex-col gap-3">
        <button type="submit" disabled={state === "sending"} className="btn w-full disabled:opacity-60">
          {state === "sending" ? "보내는 중…" : "날짜 확인 요청 보내기"}
        </button>
        <p className="text-center text-[13px] leading-6 text-soft">
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            인스타 DM(@wevesnap)
          </a>
          으로 물어보셔도 돼요.
        </p>
      </div>
    </form>
  );
}

export default function InquiryPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-10 lg:pt-12">
        <section className="flex flex-col gap-4">
          <h1 className="text-[34px] font-semibold leading-tight lg:text-[44px]">
            촬영 가능한
            <br />
            날짜 확인
          </h1>
          <p className="text-[15px] leading-7 text-soft">예식일과 예식장만 알려주시면 촬영 가능 여부와 총액을 바로 답장드려요.</p>
          <div className="mt-4 flex flex-col gap-2 rounded-[3px] bg-card p-5">
            <b className="text-[19px] font-semibold">그다음은 이렇게 돼요</b>
            <ol className="list-decimal pl-5 text-[14px] leading-8 text-soft">
              <li>촬영 가능 여부와 총액 답장</li>
              <li>전자서명 계약, 계약금 10만원</li>
              <li>예식 당일 잔금, {PHOTO_DAYS}일 안에 사진 원본 전달</li>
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
