# Statistics interview questions and answers

<!-- Generated from content/questions.json by `npm run export:questions`. Edit the JSON, not this file. -->

99 statistics questions with short answers, from [Data Science Trivia](https://www.datasciencetrivia.com), free flashcards for data science and machine learning interviews. Inference, uncertainty and the ideas that people most often get subtly wrong in interviews.

Every question links to its page on the site, with a longer answer. To test yourself instead of reading, [flip through them as flashcards](https://www.datasciencetrivia.com/categories/statistics), or answer them with options to pick from: [Statistics Quiz](../quizzes/statistics-quiz.md), [Probability Quiz](../quizzes/probability-quiz.md) and [Correlation Quiz](../quizzes/correlation-quiz.md).

[All categories](README.md)

## Topics

- [Describing data](#describing-data) (11)
- [Probability and distributions](#probability-and-distributions) (13)
- [Probability puzzles](#probability-puzzles) (12)
- [Hypothesis testing](#hypothesis-testing) (17)
- [Correlation](#correlation) (20)
- [Experiments, bias and causal inference](#experiments-bias-and-causal-inference) (9)
- [Regression and time series](#regression-and-time-series) (7)
- [Model errors and metrics](#model-errors-and-metrics) (5)
- [PCA, clustering and divergences](#pca-clustering-and-divergences) (5)

## Describing data

Before any test, an interviewer wants to see that you can describe a dataset: what type each column is, how the table is laid out, its center, spread and shape (quantiles, the interquartile range, variance, skewness), and what to do about outliers and missing values.

### What is the difference between a nominal and an ordinal feature?

Nominal data names categories with no natural order, ex: eye color, city or payment method. Ordinal data has categories with a meaningful order but no fixed spacing between them, ex: grades A, B, C, D, E and F.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-of-and-nominal-and-ordinal-feature)

### What do high and low cardinality mean in data, with examples?

> **Flashcard:** What does high and low cardinality mean?

Cardinality is the number of distinct values in a column. High cardinality means many unique values, often close to one per row, like user IDs or email addresses; low cardinality means a few values that repeat, like order status or a yes/no flag.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-does-high-and-low-cardinality-mean)

### What is long vs wide format data, and how do you convert between them?

> **Flashcard:** What is the difference between "long" and "wide" format data?

Wide format has one row per subject, with repeated measurements in separate columns. Long format has one row per observation, with one column naming the measurement and another holding its value.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-long-and-wide-format-data)

### What is the generalization of the median?

The Quantile.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-generalization-of-the-median)

### What is the interquartile range (IQR), and how do you calculate it?

> **Flashcard:** How is the interquartile range calculated?

Q3 - Q1

[Read the longer answer →](https://www.datasciencetrivia.com/questions/how-interquartile-range-is-calculated)

### What values could you infer from a boxplot?

The median (the line inside the box, not the mean), the first and third quartiles (the box edges, whose gap is the IQR), the whisker ends and any outliers. In the usual Tukey style, whiskers stop at the most extreme point within 1.5 × IQR of the box, so they show the minimum and maximum only when no outliers are drawn.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-values-could-you-infer-from-a-boxplot)

### What are variance and standard deviation, and how do you calculate them?

> **Flashcard:** Measures how far a set of (random) numbers is spread out from their average value.

Variance: the average squared deviation from the mean. Its square root, the standard deviation, measures the same spread in the original units.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/measures-how-far-a-set-of-random-numbers-are-spread-out-from-their-average-value)

### What do skewness and kurtosis measure?

Skewness measures a distribution's asymmetry: positive when the right tail is longer, negative when the left one is. Kurtosis measures how heavy the tails are compared with a normal distribution, which has kurtosis 3, or excess kurtosis 0.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-do-skewness-and-kurtosis-measure)

### What are outliers, and how do you detect and handle them?

> **Flashcard:** Values distant from most other values are?

Outliers.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/values-distant-from-most-other-values-are)

### How do you handle missing values in a dataset?

> **Flashcard:** Give 3 techniques for handling missing values.

Delete rows (or columns) with missing data; impute with a simple statistic such as the mean, median or mode; or predict the missing values from the other features with a model such as k-NN or regression imputation.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/give-3-techniques-for-handling-missing-values)

### Does mean imputation take feature correlation into account?

No. It fills each gap with its own column's mean and never looks at the other features.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/does-mean-imputation-takes-into-account-feature-correlation)

## Probability and distributions

Probability questions build from conditional probability to Bayes' theorem, often through a positive test for a rare condition. The distribution questions cover the normal, binomial and Poisson, density functions, maximum likelihood, and the two results that make sample means behave: the law of large numbers and the central limit theorem.

### What is conditional probability?

The probability of an event given that another event has happened: P(A \| B) = P(A and B) / P(B). Knowing that B happened shrinks the outcomes to those where B holds, and A's probability is recomputed within them.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-conditional-probability)

### What is the law of total probability?

A way to get an overall probability by splitting into cases: if B₁, …, Bₙ partition the possible outcomes, P(A) = Σ P(A \| Bᵢ) P(Bᵢ). The overall probability is a weighted average of the conditional ones, weighted by how common each case is.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-law-of-total-probability)

### What is Bayes' theorem, and how do you use it with a worked example?

> **Flashcard:** What is Bayes' theorem?

A rule for reversing a conditional probability: P(A \| B) = P(B \| A) P(A) / P(B). It updates a prior belief P(A) with evidence B into a posterior P(A \| B), and it is why a positive test for a rare condition can still be more likely wrong than right.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-bayes-theorem)

### Bayesian vs frequentist statistics: what is the difference?

> **Flashcard:** What is the difference between Bayesian and frequentist statistics?

Frequentists treat parameters as fixed and probability as a long-run frequency, so they reason about how the data would vary over repeated samples. Bayesians treat parameters as uncertain, start from a prior distribution and update it with the data into a posterior.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-bayesian-and-frequentist-statistics)

### What is a probability density function (PDF), and how is a CDF different?

> **Flashcard:** What is a probability density function?

A function that describes a continuous random variable: the probability of landing in an interval is the area under the curve over that interval. Its value at a point is a density, not a probability, so it can exceed 1. The cumulative distribution function (CDF) gives P(X ≤ x).

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-probability-density-function)

### What is a normal distribution, and how do z-scores work?

> **Flashcard:** What two parameters define a normal distribution?

Its mean and its standard deviation.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-two-parameters-defined-a-normal-distribution)

### In a normal distribution which parameter indicates where the bell is centered?

The mean.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/in-a-normal-distribution-which-parameter-indicates-where-the-bell-is-centered)

### In a normal distribution, which parameter indicates how wide the bell is?

The standard deviation.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/in-a-normal-distribution-which-parameter-indicates-how-wide-is-the-bell)

### What is the binomial distribution, and what is its formula?

> **Flashcard:** What is the binomial distribution?

The distribution of the number of successes in n independent trials that each succeed with the same probability p: P(k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ. Its mean is np and its variance np(1 − p).

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-binomial-distribution)

### What is the Poisson distribution?

The distribution of the number of events in a fixed interval when events happen independently at a constant average rate λ: P(k) = λᵏ e^(−λ) / k!. Its mean and its variance are both λ.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-poisson-distribution)

### What is maximum likelihood estimation?

A way to fit a model's parameters by choosing the values that make the observed data most probable: maximize the likelihood L(θ) = Π p(xᵢ \| θ), in practice its logarithm. Least squares and logistic regression's log loss are both maximum likelihood under particular assumptions.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-maximum-likelihood-estimation)

### What is the Law of Large Numbers?

A theorem stating that as the number of independent trials increases, the average of the results gets closer to the expected value.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-law-of-large-numbers)

### What is the central limit theorem, and why does it matter in statistics?

> **Flashcard:** The normal distribution derives its importance from which famous theorem?

The Central Limit Theorem: the mean of n independent draws from a distribution with finite variance is approximately normal for large n, whatever the population's shape. That is what justifies normal-based confidence intervals and t-tests on non-normal data, provided the sample is large enough for the data's skew.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/the-normal-distribution-derives-its-importance-from-which-famous-theorem)

## Probability puzzles

Interviews test probability with short puzzles on dice, coins and cards. Most come down to a few moves: count equally likely outcomes, take the complement of "at least one", multiply along dependent draws, update with Bayes' theorem, and write an equation for an expected wait.

### What is the probability of rolling a 7 with two dice?

> **Flashcard:** You roll two fair six-sided dice. What is the probability that they sum to 7?

1/6. Of the 36 equally likely outcomes, six sum to 7: (1,6), (2,5), (3,4), (4,3), (5,2) and (6,1).

[Read the longer answer →](https://www.datasciencetrivia.com/questions/probability-two-dice-sum-to-7)

### What is the probability of at least one six in four dice rolls?

> **Flashcard:** You roll a fair six-sided die four times. What is the probability of getting at least one six?

About 52%: 1 − (5/6)⁴ = 671/1296 ≈ 0.518. Take the complement, the chance of no six in four rolls.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/probability-of-at-least-one-six-in-four-rolls)

### What is the probability of exactly two heads in three coin flips?

> **Flashcard:** You flip a fair coin three times. What is the probability of getting exactly two heads?

3/8. Three of the eight equally likely sequences have exactly two heads: HHT, HTH and THH.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/probability-of-exactly-two-heads-in-three-coin-flips)

### What is the probability of drawing two aces from a deck of cards?

> **Flashcard:** You draw two cards from a shuffled standard 52-card deck without replacement. What is the probability that both are aces?

1/221. The first card is an ace with probability 4/52 and, given that, the second with probability 3/51: (4/52) × (3/51) = 12/2652 = 1/221.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/probability-of-drawing-two-aces-without-replacement)

### After five heads in a row, is tails more likely on the next flip?

> **Flashcard:** A fair coin has landed heads five times in a row. What is the probability that the next flip is heads?

1/2. The flips are independent, so the coin has no memory of the streak.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/probability-of-heads-after-five-heads-in-a-row)

### How likely is a disease after a positive test (Bayes' theorem example)?

> **Flashcard:** A disease affects 1% of people. A test catches 99% of cases and wrongly flags 5% of healthy people. A randomly chosen person tests positive. How likely are they to have it?

About 17%, or 1 in 6. Of 10,000 people, 99 of the 100 who are sick test positive and so do 495 of the 9,900 who are healthy, so only 99 of the 594 positives are sick.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/probability-of-disease-given-a-positive-test)

### Two-headed coin problem: is the coin fair after 10 heads in a row?

> **Flashcard:** A jar holds 999 fair coins and one two-headed coin. You draw a coin at random and flip it 10 times: all heads. What is the probability that it is the two-headed coin?

About 51%. The two-headed coin always gives ten heads; a fair coin does so once in 1,024 tries. Weighing 1 two-headed coin against 999 fair ones gives 1 / (1 + 999/1024) = 1024/2023 ≈ 0.506.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/two-headed-coin-ten-heads-in-a-row-probability)

### How many people are needed for a 50% chance of a shared birthday?

> **Flashcard:** What is the smallest group in which the chance that at least two people share a birthday is over 50%?

23. With 23 people the chance that at least two share a birthday is about 50.7%, assuming 365 equally likely birthdays.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/birthday-problem-how-many-people-for-a-50-percent-chance)

### Should you switch doors in the Monty Hall problem?

> **Flashcard:** You pick one of three doors; one hides a car. The host knows where it is and always opens another door to show a goat. How likely are you to win the car if you switch?

2/3. Your first pick is right 1/3 of the time. The other 2/3 of the time the car is behind one of the two other doors, and the host has just removed the wrong one.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/monty-hall-problem-probability-of-winning-if-you-switch)

### What is the expected number of coin flips to get two heads in a row?

> **Flashcard:** On average, how many flips of a fair coin does it take to get two heads in a row?

6. Any two given flips are both heads with probability 1/4, but a tail after the first head sends you back to the start, so the wait is longer than 4.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/expected-coin-flips-to-get-two-heads-in-a-row)

### How many rolls of a die does it take to see all six faces?

> **Flashcard:** On average, about how many rolls of a fair six-sided die does it take to see all six faces?

About 15 (14.7 exactly). The waits for each new face average 6/6, 6/5, 6/4, 6/3, 6/2 and 6/1 rolls, which add up to 14.7.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/expected-die-rolls-to-see-all-six-faces)

### What is the expected value of a die roll if you can reroll once?

> **Flashcard:** You roll a fair six-sided die and win its value in dollars. You may reroll once, but must then keep the second roll. Playing optimally, what do you win on average?

$4.25. A single roll is worth $3.50 on average, so keep a 4, 5 or 6 and reroll a 1, 2 or 3: (1/2)(5) + (1/2)(3.5) = 4.25.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/expected-value-of-a-die-roll-with-one-reroll)

## Hypothesis testing

The most tested part of statistics. Know what a p-value and a confidence interval do and don't say, the two ways a test can be wrong and how sample size drives power, which test fits which data (t, z, chi-square, ANOVA, Fisher's exact, and rank-based tests when normality is doubtful), and what running many tests does to the false positive rate.

### What is a p-value, and how do you interpret it correctly?

> **Flashcard:** What is a p-value?

The probability, if the null hypothesis were true, of getting a result at least as extreme as the one observed. A small p-value means the data would be surprising if there were no effect; it is not the probability that the null hypothesis is true.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-p-value)

### What is statistical significance, and what p-value counts as significant?

> **Flashcard:** What does it mean for a result to be statistically significant?

That the result would be unlikely if there were no real effect: its p-value is below a threshold, the significance level α, chosen before the test, usually 0.05. It does not mean the effect is large, important or certain.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-does-it-mean-for-a-result-to-be-statistically-significant)

### What is a confidence interval, and how do you interpret a 95% CI?

> **Flashcard:** What is a confidence interval?

A range computed from a sample by a method that, over repeated samples, captures the true parameter a stated share of the time, such as 95%. The 95% describes the method, not the chance that this particular interval contains the true value.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-confidence-interval)

### What is a Type I and a Type II error?

Type I errors are false positives (rejecting a true null hypothesis) and Type II errors are false negatives (missing a real effect).

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-type-i-and-a-type-ii-error)

### What is statistical power?

The probability that a test rejects the null hypothesis when a real effect of a given size exists, 1 − β. It grows with sample size, effect size and the significance level; 80% is the usual target when planning an experiment.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-statistical-power)

### What is a t-test, and how do you choose and calculate the right one?

> **Flashcard:** What is a t-test?

A test of whether a mean differs from a given value, or whether two means differ, when the population standard deviation is unknown and estimated from the sample. The statistic is the difference divided by its standard error, which follows a t distribution under the null hypothesis.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-t-test)

### What is a z-test, and when do you use it instead of a t-test?

> **Flashcard:** What is a z-test?

A hypothesis test whose statistic follows a standard normal distribution under the null hypothesis: the difference divided by its standard error, compared with ±1.96 for a two-sided test at 5%. It applies when the standard error is known or the sample is large, as with conversion rates.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-z-test)

### What is a chi-square test, and how do you calculate and interpret it?

> **Flashcard:** What is a chi-square test?

A test that compares observed counts with the counts expected under a null hypothesis: χ² = Σ (O − E)² / E. The test of independence checks whether two categorical variables are related; the goodness-of-fit test checks whether counts follow an expected distribution.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-chi-square-test)

### What is ANOVA, and how do you calculate and interpret the F statistic?

> **Flashcard:** What is ANOVA?

Analysis of variance: a test of whether three or more group means are all equal. It compares the variation between the group means with the variation within the groups; a large ratio, the F statistic, says at least one mean differs, but not which.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-anova)

### What is Fisher's exact test?

A test of association in a 2 × 2 table that computes the p-value exactly, from the hypergeometric distribution, instead of relying on the chi-square approximation. It is the standard choice when counts are small, for example when any expected cell count is below 5.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-fishers-exact-test)

### What is the Mann-Whitney U test?

A non-parametric test that compares two independent groups using ranks instead of raw values. It asks whether a value drawn from one group tends to be larger than a value drawn from the other, so it holds up with skewed data and outliers where a t-test struggles.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-mann-whitney-u-test)

### What is the Wilcoxon signed-rank test?

A non-parametric test for paired data, such as before-and-after measurements on the same users. It ranks the absolute differences, then compares the total rank of the positive differences with that of the negative ones. It is the rank-based alternative to the paired t-test.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-wilcoxon-signed-rank-test)

### What is the Kolmogorov-Smirnov test?

A nonparametric test of whether a sample follows a given distribution, or whether two samples come from the same one. Its statistic D is the largest vertical gap between the two cumulative distribution functions.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-kolmogorov-smirnov-test)

### What is bootstrapping in statistics?

Estimating the uncertainty of a statistic by resampling the data with replacement many times, recomputing the statistic on each resample, and using the spread of those values as its sampling distribution. It gives standard errors and confidence intervals without needing a formula.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-bootstrapping-in-statistics)

### What is the Bonferroni correction?

A fix for multiple comparisons: when you run m tests, compare each p-value with α/m instead of α. It keeps the probability of any false positive, the family-wise error rate, at or below α, at the cost of power.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-bonferroni-correction)

### What is the Benjamini-Hochberg procedure?

A multiple-testing correction that controls the false discovery rate, the expected share of false positives among the results called significant. Sort the m p-values, find the largest rank k with p₍ₖ₎ ≤ (k / m) × q, and reject the k smallest.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-benjamini-hochberg-procedure)

### What is p-hacking?

Trying many analyses, such as different metrics, subgroups, outlier rules or stopping points, and reporting only those that reach p \< 0.05. Each extra try is another chance for a false positive, so the reported p-value overstates the evidence.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-p-hacking)

## Correlation

Correlation questions start with what r measures and how it comes from covariance, then test what it misses: curves, outliers, restricted ranges, group averages and trends. The last card is the one every interviewer asks: why a correlation is not a cause.

### Which correlation coefficient shows the strongest relationship?

> **Flashcard:** Which correlation is the strongest: r = 0.60, r = −0.85, r = 0.10 or r = −0.30?

r = −0.85. Strength is how close r is to 1 or −1, so compare absolute values; the sign only gives the direction.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/which-correlation-coefficient-is-the-strongest)

### What is the difference between covariance and correlation?

Correlation is covariance divided by the two standard deviations, so it is unitless and bounded in \[-1, 1\], while covariance carries the units of both variables and has no fixed scale. That is what makes correlation comparable across pairs; both only capture linear association.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-covariance-and-correlation)

### How do you calculate correlation from covariance and standard deviations?

> **Flashcard:** The covariance of X and Y is 13, and their standard deviations are 4 and 5. What is their correlation?

0.65. Divide the covariance by the product of the two standard deviations: 13 / (4 × 5) = 0.65.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/correlation-from-covariance-and-standard-deviations)

### What happens to a correlation when you rescale or shift a variable?

> **Flashcard:** Two variables have a correlation of 0.7. What is the correlation after you multiply every x by −3 and add 10?

−0.7. Adding a constant changes nothing, and multiplying by a negative number flips the sign of r without changing its size.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/correlation-after-rescaling-or-shifting-a-variable)

### What is the correlation when every point lies on a straight line?

> **Flashcard:** Every point in a dataset lies exactly on the line y = −2x + 5. What is the correlation between x and y?

−1. Points that all sit on a downward-sloping line have a perfect negative correlation, however steep the line is.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/correlation-when-every-point-lies-on-a-line)

### Is the correlation coefficient the same as the regression slope?

> **Flashcard:** Does a correlation of 0.5 mean that y rises by 0.5 units for every one-unit increase in x?

No. That would be the slope, and the slope is r multiplied by the ratio of the standard deviations: b = r · (σy / σx). The two match when x and y have the same standard deviation.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/is-the-correlation-coefficient-the-regression-slope)

### How do you get R-squared from the correlation coefficient?

> **Flashcard:** x and y have a correlation of 0.6. If you fit a simple linear regression of y on x, what is its R²?

0.36. In a simple linear regression, R² is the square of the correlation: 0.6² = 0.36, so the line explains 36% of the variance in y.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/r-squared-from-the-correlation-coefficient)

### What is regression to the mean?

> **Flashcard:** Fathers' and sons' heights are linearly related with a correlation of 0.5. How tall, on average, are the sons of fathers who are 2 standard deviations above the mean?

1 standard deviation above the mean. The predicted z-score is r times the father's: 0.5 × 2 = 1. That pull toward the average is regression to the mean.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-regression-to-the-mean)

### Does zero correlation mean two variables are unrelated or independent?

> **Flashcard:** If the Pearson correlation between two variables is 0, can we assume there is no relationship between them?

No. A Pearson correlation of 0 only rules out a linear relationship. Two variables can be strongly related in a non-linear way, like y = x² with x symmetric around zero, and still have a correlation of exactly 0.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/if-pearson-correlation-is-0-between-two-variables-can-we-assume-that-there-isnt-any)

### How do outliers affect the correlation coefficient?

> **Flashcard:** How can a single outlier affect Pearson's correlation coefficient?

It can change r a lot in either direction. One extreme point can create a strong correlation where there is none, hide a real one, or flip the sign.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/how-outliers-affect-the-correlation-coefficient)

### What is Anscombe's quartet?

> **Flashcard:** What does Anscombe's quartet demonstrate?

That datasets with nearly identical summary statistics, including the same correlation, can look completely different when plotted. Always graph the data.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-anscombes-quartet)

### Spearman vs Pearson correlation: when do you use each?

> **Flashcard:** When should you use Spearman's rank correlation instead of Pearson's?

When the relationship is monotonic but not linear, when the data are ranks or ordinal, or when outliers would distort Pearson's r. Spearman's is Pearson's correlation computed on the ranks.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/spearman-vs-pearson-correlation)

### How do Pearson and Spearman correlations differ on a curved relationship?

> **Flashcard:** For x = 1, 2, 3, 4, 5 and y = x², what are the Pearson and Spearman correlations?

Spearman's is exactly 1 and Pearson's is about 0.98. y always rises with x, so the ranks agree perfectly, but the points curve away from a straight line.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/pearson-and-spearman-correlation-of-a-curve)

### Is it possible to capture the correlation between a continuous and a categorical variable?

Yes. Use the point-biserial correlation when the category has two levels, or one-way ANOVA with eta squared (the squared correlation ratio) for more levels; Kruskal-Wallis if the data are skewed. ANCOVA answers a different question: it compares group means while adjusting for a continuous covariate.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/is-it-possible-capture-the-correlation-between-continuous-and-categorical-variable)

### Can a correlation be statistically significant but weak?

> **Flashcard:** In a sample of 10,000 users, x and y have a correlation of r = 0.03 with a p-value below 0.01. What does that tell you?

That there is good evidence the population correlation is not zero, and that it is tiny: r² = 0.0009, so x accounts for less than 0.1% of the variance in y. Significant does not mean strong.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/statistically-significant-but-weak-correlation)

### What is restriction of range, and how does it affect a correlation?

> **Flashcard:** A company hires its top interview scorers. Among them, scores barely correlate with job performance. Why might scores still predict it for all applicants?

Range restriction. Only high scorers were hired, so the sample covers a narrow band of scores, and a correlation shrinks when the range of either variable is cut.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/restriction-of-range-and-correlation)

### What is the ecological fallacy?

> **Flashcard:** Across countries, average income and life expectancy have a correlation of 0.8. What does that say about the correlation among individual people?

Very little. The correlation among individuals is usually much weaker and can even have the opposite sign. Reading a group-level correlation as if it held for individuals is the ecological fallacy.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-ecological-fallacy)

### Why do unrelated time series show spurious correlations?

> **Flashcard:** Why do two unrelated time series often show a strong correlation?

Because both trend over time. Any two series that drift steadily up or down correlate strongly, whether or not they have anything to do with each other. Correlate their period-to-period changes instead.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/spurious-correlation-between-time-series)

### What is a partial correlation?

The correlation between two variables after the linear effect of one or more other variables has been removed from both. It shows how much of their association is left once those controls are accounted for.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-partial-correlation)

### Why doesn't correlation imply causation?

Because an association can come from a confounder that drives both variables, from causation running the other way, from how the data were selected, or from chance. Only an experiment, or careful causal analysis of observational data, shows that changing one changes the other.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/why-doesnt-correlation-imply-causation)

## Experiments, bias and causal inference

Product data science interviews lean on this part: how confounders, Simpson's paradox and selection or survivorship bias fake an effect, how CUPED makes an A/B test more sensitive, and the methods for when you can't randomize: difference-in-differences, instrumental variables and regression discontinuity.

### What is a confounding variable, and how do you control for it?

> **Flashcard:** What is a confounding variable?

A variable that influences both the independent and the dependent variable, distorting the association between them: it can create a spurious link, hide a real effect or even reverse it.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-confounding-variable)

### What is Simpson's paradox?

A trend that shows up in every subgroup of the data reverses, or disappears, when the groups are combined. It happens when a third variable is unevenly spread across the groups, so the right answer depends on the causal story, not the arithmetic.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-simpsons-paradox)

### What is selection bias, and what are its main types and examples?

> **Flashcard:** What is selection bias?

Distortion that occurs when the data you analyze are not representative of the population you want to draw conclusions about, because of how units ended up in the sample. Survivorship bias, non-response bias and self-selection are common forms.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-selection-bias)

### What does survivorship bias mean, and what are classic examples of it?

> **Flashcard:** What is survivorship bias?

Survivorship bias is drawing conclusions only from the people or things that made it through some selection process, while ignoring those that didn't. Because the failures are invisible, the survivors look more typical, or more successful, than they really are.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-survivorship-bias)

### What is cluster sampling?

> **Flashcard:** Probability sampling technique in which each sampling unit is a cluster, a group of population elements, rather than a single element.

Cluster sampling.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/technique-used-to-sample-based-on-a-probability-where-each-sample-unit-is-a-collection-of)

### What is CUPED in A/B testing?

Controlled-experiment Using Pre-Experiment Data: a variance reduction method that adjusts each user's metric with a covariate measured before the test, usually the same metric from the pre-period. Less variance means narrower confidence intervals, so a test reaches the same power with fewer users.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-cuped-in-a-b-testing)

### What is difference-in-differences?

A method that estimates a causal effect by comparing the change over time in a treated group with the change in an untreated group over the same period. Subtracting the control group's change removes trends that affect both groups, such as seasonality.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-difference-in-differences)

### What is an instrumental variable?

A variable that changes the treatment but affects the outcome only through the treatment, used to estimate a causal effect when unmeasured confounders make a direct comparison biased. The effect is the instrument's effect on the outcome divided by its effect on the treatment.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-an-instrumental-variable)

### What is regression discontinuity design?

A causal method for treatments assigned by a cutoff on a score, such as a scholarship for test scores above a threshold. Units just above and just below the cutoff are nearly identical, so a jump in the outcome right at the cutoff estimates the treatment's effect there.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-regression-discontinuity-design)

## Regression and time series

Regression questions are about diagnostics: residuals, R-squared and its adjusted version, heteroscedasticity and multicollinearity. Two cards cover autocorrelation and stationarity in time series.

### What is a residual?

It is the difference between the observed value and the value estimated by the model: eᵢ = yᵢ − ŷᵢ.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-residual)

### What is R-squared (R²), and how do you calculate and interpret it?

> **Flashcard:** What is R-squared?

R-squared, the coefficient of determination, is the proportion of variance in the target that the model explains: R² = 1 − SS\_res / SS\_tot. 1 is a perfect fit, 0 is no better than predicting the mean, and on new data it can even be negative.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-r-squared)

### What is adjusted R-squared?

R-squared corrected for the number of predictors: 1 − (1 − R²)(n − 1)/(n − p − 1), with n rows and p predictors. Unlike R², it rises only when a new predictor improves the fit by more than chance would on average, so it can fall when you add a useless one.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-adjusted-r-squared)

### What is heteroscedasticity?

When the spread of a regression's errors changes across the range of the inputs instead of staying constant, which is called homoscedasticity. The coefficient estimates stay unbiased, but the usual standard errors, and so the p-values and confidence intervals, become unreliable.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-heteroscedasticity)

### What is multicollinearity?

When two or more predictors in a regression are strongly correlated, so the model can't separate their individual effects. Their coefficients get large standard errors and can swing or flip sign between samples, though the predictions are often fine.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-multicollinearity)

### What is autocorrelation?

It is the correlation of a signal with a delayed copy of itself, as a function of the delay (lag).

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-autocorrelation)

### What does stationarity in a dataset mean?

A property of data in a dataset, in which the data distribution stays constant across one or more dimensions. Most commonly, that dimension is time.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-does-stationarity-in-a-dataset-means)

## Model errors and metrics

The statistics side of model evaluation: false positives and false negatives, precision as a ratio, precision and recall at k for ranked results, and the squared-error metrics MSE and RMSE. The machine learning cards cover the other metrics.

### What is the difference between a false positive and a false negative?

A false positive is a negative case predicted as positive, like a legitimate email sent to spam. A false negative is a positive case predicted as negative, like a missed tumor. In hypothesis testing they are Type I and Type II errors.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-a-false-positive-and-a-false-negative)

### Precision is the ratio between which two quantities?

True positives over predicted positives, TP / (TP + FP): of the cases you flagged, how many were right. It says nothing about the positives you missed, so it is read alongside recall, and it is the metric to favour when a false alarm is the costly error.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/precision-is-the-rate-between)

### What are precision at k and recall at k, and how are they calculated?

> **Flashcard:** What is precision and recall at k?

Ranking metrics. Precision at k is the share of the top k results that are relevant; recall at k is the share of all relevant items that make it into the top k. Both ignore the order inside the top k.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-precision-and-recall-at-k)

### What is MSE (mean squared error), and how do you calculate it?

> **Flashcard:** What is MSE?

Mean squared error: the average of the squared differences between predicted and actual values. Squaring makes every error positive and lets large misses dominate, so MSE is the standard regression loss and is sensitive to outliers.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-mse)

### What is RMSE (root mean squared error), and how do you interpret it?

> **Flashcard:** What is RMSE?

Root mean squared error: the square root of MSE, which puts the error back in the target's units. Squaring first lets large misses dominate, so RMSE is always at least as large as MAE and more sensitive to outliers; report MAE too when a few extreme rows drive the number.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-rmse)

## PCA, clustering and divergences

PCA and SVD for reducing dimensions, the elbow and silhouette methods for picking k in k-means, and KL and Jensen-Shannon divergence for measuring how far apart two distributions are, which drift monitoring often relies on.

### What is dimensionality reduction, and what are the common techniques?

> **Flashcard:** What is dimensionality reduction?

It means representing data with fewer variables while keeping most of its useful structure, either by keeping a subset of the original features or by building a few new ones from them. Common techniques are PCA, SVD, LDA, autoencoders, t-SNE and UMAP.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-dimensionality-reduction)

### Is rotation necessary in PCA?

Not as an extra step: PCA is itself an orthogonal rotation of the axes onto the directions of maximum variance. A further rotation such as varimax is optional and only aids interpretation; it keeps the total explained variance but loses the variance-maximizing order.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/is-rotation-necessary-in-pca)

### How do you choose k for k-means with the elbow method or silhouette score?

> **Flashcard:** How can we select K for K-means?

Start with domain knowledge, then compare a range of k: look for the elbow where inertia stops falling fast, the k with the highest average silhouette score, or the k picked by the gap statistic. If a downstream use defines the segments, let that set k.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/how-can-we-select-k-for-k-means)

### What is KL divergence?

The Kullback-Leibler divergence, KL(P ‖ Q) = Σ P(x) log(P(x) / Q(x)), measures how much information is lost when Q is used to approximate P. It is never negative, is zero only when P = Q, and is not symmetric, so it is not a distance.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-kl-divergence)

### What is the Jensen-Shannon divergence?

A symmetric, bounded measure of the difference between two distributions: the average KL divergence of each from their mixture M = (P + Q) / 2. It is 0 for identical distributions, at most ln 2 (1 bit), and stays finite even when the distributions don't overlap.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-jensen-shannon-divergence)

---

Spotted a mistake or have a question to add? Open an issue or a pull request against [content/questions.json](../content/questions.json).
