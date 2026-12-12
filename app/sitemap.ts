import type { MetadataRoute } from "next";
import cloudinary from "@/lib/cloudinary";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

async function getHalls(): Promise<string[]> {
  try {
    const result = await cloudinary.search
      .expression("resource_type:image AND tags=wevesnap-portfolio")
      .max_results(500)
      .with_field("context")
      .with_field("tags")
      .execute();

    const halls = new Set<string>();
    for (const item of result.resources || []) {
      const hallTag = (item.tags || []).find((t: string) => t.startsWith("hall_"));
      const hall = item.context?.custom?.hall || hallTag?.replace("hall_", "");
      if (hall) halls.add(hall);
    }
    return [...halls];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/portfolio", "/pricing", "/inquiry"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));

  const halls = (await getHalls()).map((hall) => ({
    url: `${SITE_URL}/portfolio/${encodeURIComponent(hall)}`,
    lastModified: new Date(),
  }));

  return [...pages, ...halls];
}
