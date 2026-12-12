import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ hall: string }>;
}): Promise<Metadata> {
  const { hall } = await params;
  const hallName = decodeURIComponent(hall);

  return {
    title: `${hallName} 본식스냅 실제 촬영 사진`,
    description: `위브스냅이 ${hallName}에서 실제로 촬영한 본식스냅 사진이에요. 홀 조명과 동선, 원판 분위기를 미리 확인하고 촬영 가능 날짜를 문의하세요.`,
    alternates: { canonical: `/portfolio/${hall}` },
  };
}

export default function HallLayout({ children }: { children: React.ReactNode }) {
  return children;
}
