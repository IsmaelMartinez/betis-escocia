import { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://betis-escocia.vercel.app";

const PAGES: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/partidos", changeFrequency: "daily", priority: 0.9 },
  { path: "/la-pena", changeFrequency: "monthly", priority: 0.9 },
  { path: "/visita", changeFrequency: "monthly", priority: 0.9 },
  { path: "/clasificacion", changeFrequency: "daily", priority: 0.8 },
  { path: "/historia", changeFrequency: "monthly", priority: 0.7 },
  { path: "/en", changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.map((p) => ({
    url: `${BASE_URL}${p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
