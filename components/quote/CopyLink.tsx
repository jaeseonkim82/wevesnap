"use client";

import { useState } from "react";

export default function CopyLink() {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn-line w-full"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setDone(true);
        } catch {
          setDone(false);
        }
      }}
    >
      {done ? "링크를 복사했어요" : "견적서 링크 복사"}
    </button>
  );
}
