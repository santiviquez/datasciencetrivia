import Link from "next/link";
import RegressionCalculator from "@/components/RegressionCalculator";
import ToolPage, { toolLook, toolMetadata, type Faq } from "@/components/ToolPage";
import { linearFit } from "@/lib/stats";

const SLUG = "linear-regression-calculator";
const TITLE = "Linear Regression Calculator: Line of Best Fit, r and R²";
const DESCRIPTION =
  "Free linear regression calculator. Paste x and y values to get the line of best fit, slope, intercept, correlation r and R², with a scatter plot and the steps.";

export const metadata = toolMetadata(SLUG, TITLE, DESCRIPTION);

const FAQ: Faq[] = [
  {
    q: "How do you calculate the line of best fit?",
    a: "Least squares picks the line with the smallest sum of squared residuals. Its slope is Σ(x − x̄)(y − ȳ) / Σ(x − x̄)², and its intercept is ȳ − slope × x̄.",
  },
  {
    q: "What is the difference between r and R²?",
    a: "r is the correlation, from −1 to 1, with the sign of the slope. R² is the share of the variation in y that the line accounts for, from 0 to 1. With one x, R² is r squared.",
  },
  {
    q: "Is this the same as LinReg on a TI-84 or SLOPE in Excel?",
    a: "Yes. LinReg(ax+b) on a TI-84 returns the same slope a and intercept b, and the same r and r² once DiagnosticOn is set. Excel's SLOPE, INTERCEPT and RSQ give the same numbers.",
  },
];

export default function LinearRegressionCalculatorPage() {
  // The numbers the calculator opens on, so the text can't drift from the tool.
  const hours = [1, 2, 3, 4, 5, 6, 7, 8];
  const { slope, intercept, r } = linearFit(hours, [61, 51, 65, 73, 81, 71, 85, 93]);

  return (
    <ToolPage
      slug={SLUG}
      description={DESCRIPTION}
      intro="Paste x and y values. Get the line of best fit, slope, intercept, r and R², with the working and a scatter plot."
      features={[
        "Least squares regression line (line of best fit)",
        "Slope and intercept, with the working",
        "Correlation coefficient r and R²",
        "Scatter plot with the fitted line and the residuals",
        "Prediction at any x, and the slope's 95% confidence interval and p-value",
      ]}
      example={
        <>
          Eight students study for 1 to 8 hours and score 61, 51, 65, 73, 81, 71, 85 and 93. The line of best fit is
          ŷ = {slope}x + {intercept}: each extra hour goes with {slope} more points, and 6.5 hours predicts a score of{" "}
          {slope * 6.5 + intercept}.{" "}
          <Link
            href="/questions/what-is-r-squared"
            className="underline decoration-[var(--rule)] underline-offset-2 hover:decoration-current"
          >
            R²
          </Link>{" "}
          is {(r * r).toFixed(3)}, so the line accounts for {Math.round(r * r * 100)}% of the variation in the scores.
        </>
      }
      faq={FAQ}
    >
      <RegressionCalculator look={toolLook(SLUG)} />
    </ToolPage>
  );
}
