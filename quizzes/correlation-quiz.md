# Correlation Quiz: 20 multiple-choice questions with answers

<!-- Generated from content/questions.json and content/choices.json by `npm run export:questions`. Edit the JSON, not this file. -->

All 20 multiple-choice questions of the Correlation Quiz from [Data Science Trivia](https://www.datasciencetrivia.com), each with the answer explained. Reading r, Pearson against Spearman, outliers and causation.

[Take the quiz on the site](https://www.datasciencetrivia.com/quiz/correlation) to be scored: ten questions a round, free, no sign-up.

[All quizzes](README.md). The same questions with short answers and no options: [Correlation](../interview-questions/statistics.md#correlation).

### 1. Which correlation is the strongest: r = 0.60, r = −0.85, r = 0.10 or r = −0.30?

- A. r = 0.10
- B. r = 0.60
- C. r = −0.85
- D. r = −0.30

<details>
<summary>Answer</summary>

**C. r = −0.85**. Strength is how close r is to 1 or −1, so compare absolute values; the sign only gives the direction. [Longer answer →](https://www.datasciencetrivia.com/questions/which-correlation-coefficient-is-the-strongest)

</details>

### 2. What is the difference between covariance and correlation?

- A. Correlation is covariance scaled to a unitless range of −1 to 1
- B. Correlation measures causation; covariance measures association
- C. Covariance is correlation scaled to a unitless range of 0 to 1
- D. Covariance is for samples; correlation is for populations

<details>
<summary>Answer</summary>

**A. Correlation is covariance scaled to a unitless range of −1 to 1**. Correlation is covariance divided by the two standard deviations, so it is unitless and bounded in \[-1, 1\], while covariance carries the units of both variables and has no fixed scale. That is what makes correlation comparable across pairs; both only capture linear association. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-covariance-and-correlation)

</details>

### 3. The covariance of X and Y is 13, and their standard deviations are 4 and 5. What is their correlation?

- A. 0.65
- B. 0.81
- C. 0.52
- D. 0.03

<details>
<summary>Answer</summary>

**A. 0.65**. Divide the covariance by the product of the two standard deviations: 13 / (4 × 5) = 0.65. [Longer answer →](https://www.datasciencetrivia.com/questions/correlation-from-covariance-and-standard-deviations)

</details>

### 4. Two variables have a correlation of 0.7. What is the correlation after you multiply every x by −3 and add 10?

- A. −2.1
- B. −0.7
- C. 0.7
- D. −0.23

<details>
<summary>Answer</summary>

**B. −0.7**. Adding a constant changes nothing, and multiplying by a negative number flips the sign of r without changing its size. [Longer answer →](https://www.datasciencetrivia.com/questions/correlation-after-rescaling-or-shifting-a-variable)

</details>

### 5. Every point in a dataset lies exactly on the line y = −2x + 5. What is the correlation between x and y?

- A. −0.5
- B. −2
- C. 1
- D. −1

<details>
<summary>Answer</summary>

**D. −1**. Points that all sit on a downward-sloping line have a perfect negative correlation, however steep the line is. [Longer answer →](https://www.datasciencetrivia.com/questions/correlation-when-every-point-lies-on-a-line)

</details>

### 6. Does a correlation of 0.5 mean that y rises by 0.5 units for every one-unit increase in x?

- A. No: the slope is r times the ratio of the standard deviations
- B. Yes: whenever the relationship between x and y is linear
- C. No: r is the share of the variance in y that x explains
- D. Yes: r is the slope of the least-squares line

<details>
<summary>Answer</summary>

**A. No: the slope is r times the ratio of the standard deviations**. That would be the slope, and the slope is r multiplied by the ratio of the standard deviations: b = r · (σy / σx). The two match when x and y have the same standard deviation. [Longer answer →](https://www.datasciencetrivia.com/questions/is-the-correlation-coefficient-the-regression-slope)

</details>

### 7. x and y have a correlation of 0.6. If you fit a simple linear regression of y on x, what is its R²?

- A. 0.60
- B. 0.30
- C. 0.36
- D. 0.77

<details>
<summary>Answer</summary>

**C. 0.36**. In a simple linear regression, R² is the square of the correlation: 0.6² = 0.36, so the line explains 36% of the variance in y. [Longer answer →](https://www.datasciencetrivia.com/questions/r-squared-from-the-correlation-coefficient)

</details>

### 8. Fathers' and sons' heights are linearly related with a correlation of 0.5. How tall, on average, are the sons of fathers who are 2 standard deviations above the mean?

- A. 0.25 standard deviations above the mean
- B. 1 standard deviation above the mean
- C. 2 standard deviations above the mean
- D. 0.5 standard deviations above the mean

<details>
<summary>Answer</summary>

**B. 1 standard deviation above the mean**. The predicted z-score is r times the father's: 0.5 × 2 = 1. That pull toward the average is regression to the mean. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-regression-to-the-mean)

</details>

### 9. If the Pearson correlation between two variables is 0, can we assume there is no relationship between them?

- A. No: it only rules out a linear relationship
- B. Yes, as long as both variables are continuous
- C. Yes: zero correlation means the variables are independent
- D. No: Pearson correlation cannot be exactly zero

<details>
<summary>Answer</summary>

**A. No: it only rules out a linear relationship**. A Pearson correlation of 0 only rules out a linear relationship. Two variables can be strongly related in a non-linear way, like y = x² with x symmetric around zero, and still have a correlation of exactly 0. [Longer answer →](https://www.datasciencetrivia.com/questions/if-pearson-correlation-is-0-between-two-variables-can-we-assume-that-there-isnt-any)

</details>

### 10. How can a single outlier affect Pearson's correlation coefficient?

- A. It changes the regression slope but leaves r as it was
- B. It always pulls r toward 0, whatever its position
- C. It can weaken a correlation but cannot create one
- D. It can create, hide or reverse a correlation

<details>
<summary>Answer</summary>

**D. It can create, hide or reverse a correlation**. It can change r a lot in either direction. One extreme point can create a strong correlation where there is none, hide a real one, or flip the sign. [Longer answer →](https://www.datasciencetrivia.com/questions/how-outliers-affect-the-correlation-coefficient)

</details>

### 11. What does Anscombe's quartet demonstrate?

- A. Small samples often show strong correlations by chance alone
- B. Correlation and regression give different answers on the same data
- C. Summary statistics are more reliable than plots for small datasets
- D. Datasets with near-identical statistics can look nothing alike

<details>
<summary>Answer</summary>

**D. Datasets with near-identical statistics can look nothing alike**. That datasets with nearly identical summary statistics, including the same correlation, can look completely different when plotted. Always graph the data. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-anscombes-quartet)

</details>

### 12. When should you use Spearman's rank correlation instead of Pearson's?

- A. When the relationship is monotonic but not linear
- B. When both variables are roughly normally distributed
- C. When the relationship is linear and both variables are continuous
- D. When one of the two variables is binary

<details>
<summary>Answer</summary>

**A. When the relationship is monotonic but not linear**, when the data are ranks or ordinal, or when outliers would distort Pearson's r. Spearman's is Pearson's correlation computed on the ranks. [Longer answer →](https://www.datasciencetrivia.com/questions/spearman-vs-pearson-correlation)

</details>

### 13. For x = 1, 2, 3, 4, 5 and y = x², what are the Pearson and Spearman correlations?

- A. Pearson's is 1; Spearman's is about 0.98
- B. Both are about 0.98
- C. Spearman's is 1; Pearson's is about 0.98
- D. Both are exactly 1

<details>
<summary>Answer</summary>

**C. Spearman's is 1; Pearson's is about 0.98**. Spearman's is exactly 1 and Pearson's is about 0.98. y always rises with x, so the ranks agree perfectly, but the points curve away from a straight line. [Longer answer →](https://www.datasciencetrivia.com/questions/pearson-and-spearman-correlation-of-a-curve)

</details>

### 14. Is it possible to capture the correlation between a continuous and a categorical variable?

- A. No: correlation is only defined for two continuous variables
- B. Only after binning the continuous variable into categories
- C. Yes: with the Durbin-Watson statistic
- D. Yes: point-biserial correlation, or eta squared from ANOVA

<details>
<summary>Answer</summary>

**D. Yes: point-biserial correlation, or eta squared from ANOVA**. Use the point-biserial correlation when the category has two levels, or one-way ANOVA with eta squared (the squared correlation ratio) for more levels; Kruskal-Wallis if the data are skewed. ANCOVA answers a different question: it compares group means while adjusting for a continuous covariate. [Longer answer →](https://www.datasciencetrivia.com/questions/is-it-possible-capture-the-correlation-between-continuous-and-categorical-variable)

</details>

### 15. In a sample of 10,000 users, x and y have a correlation of r = 0.03 with a p-value below 0.01. What does that tell you?

- A. A sample this large makes the p-value meaningless
- B. There is good evidence it is not zero, but it is tiny
- C. The two variables are strongly related, but maybe not causally
- D. x explains about 3% of the variance in y

<details>
<summary>Answer</summary>

**B. There is good evidence it is not zero, but it is tiny**. That there is good evidence the population correlation is not zero, and that it is tiny: r² = 0.0009, so x accounts for less than 0.1% of the variance in y. Significant does not mean strong. [Longer answer →](https://www.datasciencetrivia.com/questions/statistically-significant-but-weak-correlation)

</details>

### 16. A company hires its top interview scorers. Among them, scores barely correlate with job performance. Why might scores still predict it for all applicants?

- A. The two measures use different units, which lowers r
- B. Hiring by score narrows the range, which lowers r
- C. The hired are a random sample of applicants, which lowers r
- D. Scores were recorded before performance, which lowers r

<details>
<summary>Answer</summary>

**B. Hiring by score narrows the range, which lowers r**. Range restriction. Only high scorers were hired, so the sample covers a narrow band of scores, and a correlation shrinks when the range of either variable is cut. [Longer answer →](https://www.datasciencetrivia.com/questions/restriction-of-range-and-correlation)

</details>

### 17. Across countries, average income and life expectancy have a correlation of 0.8. What does that say about the correlation among individual people?

- A. It is usually much weaker, since averaging hides variation
- B. It has the opposite sign, since averaging reverses trends
- C. It is usually stronger, since individuals outnumber countries
- D. It is about the same, since group averages are unbiased

<details>
<summary>Answer</summary>

**A. It is usually much weaker, since averaging hides variation**. Very little. The correlation among individuals is usually much weaker and can even have the opposite sign. Reading a group-level correlation as if it held for individuals is the ecological fallacy. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-ecological-fallacy)

</details>

### 18. Why do two unrelated time series often show a strong correlation?

- A. Seasonal swings cancel out when two series are compared
- B. Measurement error is larger in data collected over time
- C. Both trend over time, and any two trends correlate
- D. Longer series always produce stronger correlations

<details>
<summary>Answer</summary>

**C. Both trend over time, and any two trends correlate**. Because both trend over time. Any two series that drift steadily up or down correlate strongly, whether or not they have anything to do with each other. Correlate their period-to-period changes instead. [Longer answer →](https://www.datasciencetrivia.com/questions/spurious-correlation-between-time-series)

</details>

### 19. What is a partial correlation?

- A. The correlation of two variables after controlling for other variables
- B. The share of the variance that two variables have in common
- C. The correlation computed on only one part of the sample
- D. The correlation of one variable with the best linear combination of others

<details>
<summary>Answer</summary>

**A. The correlation of two variables after controlling for other variables**. The correlation between two variables after the linear effect of one or more other variables has been removed from both. It shows how much of their association is left once those controls are accounted for. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-partial-correlation)

</details>

### 20. Why doesn't correlation imply causation?

- A. A confounder or reverse causation can produce a correlation
- B. A real causal effect would give a correlation close to 1
- C. Correlation picks up non-linear links but misses linear ones
- D. Correlation coefficients become unreliable in large samples

<details>
<summary>Answer</summary>

**A. A confounder or reverse causation can produce a correlation**. Because an association can come from a confounder that drives both variables, from causation running the other way, from how the data were selected, or from chance. Only an experiment, or careful causal analysis of observational data, shows that changing one changes the other. [Longer answer →](https://www.datasciencetrivia.com/questions/why-doesnt-correlation-imply-causation)

</details>

---

Spotted a mistake? Open an issue or a pull request against [content/questions.json](../content/questions.json) for a question or its answer, or [content/choices.json](../content/choices.json) for the options.
