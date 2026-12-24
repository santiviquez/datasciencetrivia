import Link from "next/link";
import ToolPage, { toolLook, toolMetadata, type Faq } from "@/components/ToolPage";
import TTestCalculator from "@/components/TTestCalculator";
import { twoSampleT, twoTail } from "@/lib/stats";

const SLUG = "t-test-calculator";
const TITLE = "T-Test Calculator: One-Sample, Two-Sample and Paired";
const DESCRIPTION =
  "Free t-test calculator. Paste data or enter the mean, SD and n to get the t statistic, degrees of freedom, p-value, 95% confidence interval and Cohen's d.";

export const metadata = toolMetadata(SLUG, TITLE, DESCRIPTION);

const FAQ: Faq[] = [
  {
    q: "Which t-test should I use?",
    a: "One sample compares a mean with a fixed value. Two samples compares the means of two independent groups. Paired compares two measurements of the same subjects, such as before and after.",
  },
  {
    q: "How do you calculate the t statistic?",
    a: "Divide the difference by its standard error. For one sample, t = (x̄ − μ₀) / (s / √n). For two samples (Welch's test), t = (x̄₁ − x̄₂) / √(s₁²/n₁ + s₂²/n₂).",
  },
  {
    q: "What is the difference between Welch's and Student's t-test?",
    a: "Student's test assumes both groups have the same variance and pools them. Welch's doesn't, and loses little when they are equal, so it is the default here and in R.",
  },
];

export default function TTestCalculatorPage() {
  // The numbers the calculator opens on, so the text can't drift from the tool.
  const { diff, se, t, df } = twoSampleT({ mean: 5.2, sd: 1.5, n: 25 }, { mean: 4.4, sd: 1.3, n: 25 });

  return (
    <ToolPage
      slug={SLUG}
      description={DESCRIPTION}
      intro="Paste your data or enter each sample's mean, standard deviation and size. Get the t statistic, degrees of freedom and p-value, with the working."
      features={[
        "One-sample, two-sample and paired t-tests",
        "From raw data or from the mean, standard deviation and sample size",
        "t statistic, degrees of freedom and two-tailed or one-tailed p-value",
        "Welch's and Student's two-sample tests",
        "95% confidence interval and Cohen's d",
      ]}
      example={
        <>
          Two page designs are each shown to 25 users, with mean session lengths of 5.2 and 4.4 minutes and standard
          deviations of 1.5 and 1.3. Welch&apos;s{" "}
          <Link
            href="/questions/what-is-a-t-test"
            className="underline decoration-[var(--rule)] underline-offset-2 hover:decoration-current"
          >
            t-test
          </Link>{" "}
          gives t = {diff.toFixed(1)} / {se.toFixed(3)} = {t.toFixed(3)} with {df.toFixed(2)} degrees of freedom, and a
          two-tailed p-value of {twoTail("t", t, [df]).toFixed(4)}.
        </>
      }
      faq={FAQ}
    >
      <TTestCalculator look={toolLook(SLUG)} />
    </ToolPage>
  );
}
