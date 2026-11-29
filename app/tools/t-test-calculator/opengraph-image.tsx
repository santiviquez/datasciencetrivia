import { OG_SIZE, cardImage } from "@/lib/og";

export const alt = "T-test calculator";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function TTestOgImage() {
  return cardImage({
    category: "stats",
    label: "Tools",
    title: "T-test calculator",
    subtitle: "One-sample, two-sample and paired, from data or from a mean, SD and n.",
  });
}
