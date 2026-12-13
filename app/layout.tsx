import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google"; // 감성 폰트로 교체
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const sansKr = Noto_Sans_KR({ subsets: ["latin"], weight: ["300", "400", "500"] });
const serifKr = Noto_Serif_KR({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-serif" });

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
    <html lang="ko" className={`${sansKr.className} ${serifKr.variable} scroll-smooth`}>
      <body className="bg-[#f6f2ec] text-[#1d1815] antialiased">
        {children}
      </body>
    </html>
  );
}