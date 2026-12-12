import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "예식장별 본식스냅 포트폴리오",
  description: "위브스냅이 실제로 촬영한 예식장별 본식스냅 사진. 내 예식장에서 찍은 사진을 먼저 확인해 보세요.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
