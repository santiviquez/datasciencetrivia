import type { MetadataRoute } from "next";
import { cardEntries, pageEntries } from "@/lib/sitemap";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pageEntries(), ...cardEntries()];
}
