import { OG_SIZE, cardImage } from "@/lib/og";

export const alt = "Linear regression calculator";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function LinearRegressionOgImage() {
  return cardImage({
    category: "stats",
    label: "Tools",
    title: "Linear regression calculator",
    subtitle: "The line of best fit, slope, intercept, r and R² from your x and y values.",
  });
}
