import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import PhotoGrid from "@/components/portfolio/PhotoGrid";
import { BLOG_URL, hallLabel } from "@/lib/site";
import { getHallPhotos, getHalls, sized } from "@/lib/portfolio";

export const revalidate = 600;

type Props = { params: Promise<{ hall: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hall } = await params;
  const name = hallLabel(decodeURIComponent(hall));
  return {
    title: `${name} 본식스냅 실제 촬영 사진`,
    description: `위브스냅이 ${name}에서 실제로 촬영한 본식스냅 사진이에요. 홀 조명과 동선, 원판 분위기를 미리 확인하고 촬영 가능 날짜를 문의하세요.`,
    alternates: { canonical: `/portfolio/${hall}` },
  };
}

export default async function HallPage({ params }: Props) {
  const hall = decodeURIComponent((await params).hall);
  const [photos, halls] = await Promise.all([getHallPhotos(hall), getHalls()]);
  if (photos.length === 0 && halls.length > 0 && !halls.some((h) => h.hall === hall)) notFound();

  const name = hallLabel(hall);
  const [cover, ...rest] = photos;
  const others = halls.filter((h) => h.hall !== hall);
  const inquiry = `/inquiry?hall=${encodeURIComponent(name)}`;

  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto grid max-w-6xl lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-12 lg:px-10 lg:pt-8">
        {cover && <img src={sized(cover.src, 1200)} alt={`${name} 본식스냅 대표 사진`} className="aspect-[4/5] w-full object-cover lg:rounded-[3px]" />}
        <div className="flex flex-col gap-3 px-5 pt-6 lg:px-0 lg:pb-4">
          <p className="text-[14px] font-medium text-gold">예식장별 사진</p>
          <h1 className="font-serif text-[38px] font-semibold leading-tight lg:text-[48px]">{name}</h1>
          <p className="text-[15px] leading-7 text-soft">
            {name}에서 실제로 찍은 신랑 신부 사진만 모았어요. 같은 홀, 같은 조명에서 어떻게 나오는지 보세요.
          </p>
          <Link href={inquiry} className="btn mt-2">
            {name} 예식, 날짜 확인하기
          </Link>
        </div>
      </section>

      {rest.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pt-10 lg:px-10 lg:pt-16">
          <PhotoGrid label={name} photos={rest.map((p) => ({ id: p.id, thumb: sized(p.src, 700), full: sized(p.src, 1800) }))} />
          <p className="mt-6 text-[14px] text-muted">
            이 예식장 이야기는{" "}
            <a href={BLOG_URL} target="_blank" rel="noreferrer" className="text-gold underline underline-offset-4">
              네이버 블로그
            </a>
            에서도 볼 수 있어요.
          </p>
        </section>
      )}

      {others.length > 0 && (
        <section className="mx-auto max-w-6xl pt-14 lg:px-10">
          <h2 className="px-5 font-serif text-[22px] font-semibold lg:px-0">다른 예식장</h2>
          <div className="mt-4 flex gap-2.5 overflow-x-auto px-5 pb-2 lg:px-0">
            {others.map((h) => (
              <Link key={h.hall} href={`/portfolio/${encodeURIComponent(h.hall)}`} className="flex w-[130px] flex-none flex-col gap-1.5 text-[14px] lg:w-[170px]">
                <img src={sized(h.cover, 400)} alt={`${h.label} 본식스냅`} loading="lazy" className="aspect-[4/5] w-full rounded-[3px] object-cover" />
                {h.label}
              </Link>
            ))}
          </div>
        </section>
      )}
      <Footer />
    </main>
  );
}
