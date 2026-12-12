import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "촬영 가능 날짜 확인",
  description: "예식일·예식장·원하는 구성을 남기면 위브스냅이 촬영 가능 여부와 총액을 바로 알려드려요.",
  alternates: { canonical: "/inquiry" },
};

export default function InquiryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
