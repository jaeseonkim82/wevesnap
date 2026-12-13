import { unstable_cache } from "next/cache";
import { hallLabel } from "@/lib/site";

// 예식장 사진은 구글 드라이브 → Cloudinary(태그 wevesnap-portfolio, hall_<예식장>)로 들어온다.
// 로컬에서 Cloudinary 키 없이 화면을 볼 때는 PORTFOLIO_API_BASE=https://www.wevesnap.com 으로 운영 사이트 API를 읽는다.

export type Hall = { hall: string; label: string; cover: string; count: number };
export type Photo = { id: string; src: string };

type Resource = {
  asset_id: string;
  public_id: string;
  secure_url: string;
  created_at?: string;
  tags?: string[];
  context?: { custom?: Record<string, string> };
};

const API_BASE = process.env.PORTFOLIO_API_BASE;
const byPublicId = (a: Resource, b: Resource) =>
  a.public_id.localeCompare(b.public_id, undefined, { numeric: true, sensitivity: "base" });

function hallOf(r: Resource) {
  const tag = r.tags?.find((t) => t.startsWith("hall_"));
  return r.context?.custom?.hall || tag?.slice(5) || "";
}

async function search(expression: string, max: number): Promise<Resource[]> {
  const { default: cloudinary } = await import("@/lib/cloudinary");
  const result = await cloudinary.search
    .expression(expression)
    .sort_by("created_at", "desc")
    .max_results(max)
    .with_field("context")
    .with_field("tags")
    .execute();
  return (result.resources || []) as Resource[];
}

// Cloudinary 주소에 크기·포맷 변환을 붙여 가볍게 보낸다.
export function sized(url: string, width: number) {
  return url.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${width}/`);
}

async function loadHalls(): Promise<Hall[]> {
  if (API_BASE) {
    const res = await fetch(`${API_BASE}/api/halls`);
    const data: { hall: string; coverImage: string; count: number }[] = await res.json();
    return data.map((h) => ({ hall: h.hall, label: hallLabel(h.hall), cover: h.coverImage, count: h.count }));
  }
  const groups = new Map<string, Resource[]>();
  for (const r of await search("resource_type:image AND tags=wevesnap-portfolio", 500)) {
    const hall = hallOf(r);
    if (!hall) continue;
    groups.set(hall, [...(groups.get(hall) ?? []), r]);
  }
  return [...groups.entries()]
    .map(([hall, items]) => ({
      hall,
      label: hallLabel(hall),
      cover: [...items].sort(byPublicId)[0].secure_url,
      count: items.length,
      latest: items.map((i) => i.created_at ?? "").sort().at(-1) ?? "",
    }))
    .sort((a, b) => b.latest.localeCompare(a.latest))
    .map(({ hall, label, cover, count }) => ({ hall, label, cover, count }));
}

async function loadHallPhotos(hall: string): Promise<Photo[]> {
  if (API_BASE) {
    const res = await fetch(`${API_BASE}/api/portfolio?hall=${encodeURIComponent(hall)}&limit=50`);
    const data: { items: { id: string; publicId: string; image: string }[] } = await res.json();
    return data.items
      .sort((a, b) => a.publicId.localeCompare(b.publicId, undefined, { numeric: true }))
      .map((i) => ({ id: i.id, src: i.image }));
  }
  const items = await search(`resource_type:image AND tags=wevesnap-portfolio AND tags=hall_${hall}`, 200);
  return items.sort(byPublicId).map((r) => ({ id: r.asset_id, src: r.secure_url }));
}

// 드라이브 동기화가 1시간마다라서 10분 캐시면 충분하다.
export const getHalls = unstable_cache(
  async () => {
    try {
      return await loadHalls();
    } catch (error) {
      console.error("getHalls", error);
      return [];
    }
  },
  ["halls"],
  { revalidate: 600 },
);

export const getHallPhotos = unstable_cache(
  async (hall: string) => {
    try {
      return await loadHallPhotos(hall);
    } catch (error) {
      console.error("getHallPhotos", error);
      return [];
    }
  },
  ["hall-photos"],
  { revalidate: 600 },
);
