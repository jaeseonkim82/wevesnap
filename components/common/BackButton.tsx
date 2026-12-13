"use client";

import { useRouter } from "next/navigation";

// 이전 페이지가 우리 사이트면 뒤로, 바로 들어온 경우(인스타 링크 등)는 홈으로
export default function BackButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      aria-label="뒤로 가기"
      onClick={() => {
        const fromHere = document.referrer.startsWith(window.location.origin);
        if (fromHere && window.history.length > 1) router.back();
        else router.push("/");
      }}
      className="-ml-2 flex h-11 w-9 items-center justify-center text-[26px] leading-none text-paper/80"
    >
      ‹
    </button>
  );
}
