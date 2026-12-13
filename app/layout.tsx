import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

// 글꼴은 Noto Sans KR 하나로 통일 (제목·본문 모두)
const sansKr = Noto_Sans_KR({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "위브스냅 | 본식스냅 · 본식영상 (서울·경기·충청)",
    template: "%s | 위브스냅",
  },
  description:
    "2017년부터 본식을 찍어 온 위브스냅. 본식스냅 55만원, 본식스냅+영상 95만원. 예식장별 실제 촬영 사진과 가격을 확인하고 촬영 가능 날짜를 문의하세요.",
  alternates: { canonical: "/" },
  verification: {
    other: { "naver-site-verification": "ee26cbe0bf7b2be2a1e2bff7a336e1f3102099b9" },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "위브스냅",
    url: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${sansKr.className} scroll-smooth`}>
      <body className="bg-ink text-paper antialiased">
        {children}
      </body>
    </html>
  );
}