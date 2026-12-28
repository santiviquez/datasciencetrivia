# Statistics Quiz: 99 multiple-choice questions with answers

<!-- Generated from content/questions.json and content/choices.json by `npm run export:questions`. Edit the JSON, not this file. -->

All 99 multiple-choice questions of the Statistics Quiz from [Data Science Trivia](https://www.datasciencetrivia.com), each with the answer explained. Hypothesis tests, distributions, correlation and regression diagnostics.

[Take the quiz on the site](https://www.datasciencetrivia.com/quiz/statistics) to be scored: ten questions a round, free, no sign-up.

[All quizzes](README.md). The same questions with short answers and no options: [Statistics questions](../interview-questions/statistics.md).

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

### 1. What is the difference between a nominal and an ordinal feature?

- A. Nominal features are text; ordinal features are numbers
- B. Nominal categories have no order; ordinal categories do
- C. Nominal features have two values; ordinal features have more
- D. Nominal categories have an order; ordinal categories do not

<details>
<summary>Answer</summary>

**B. Nominal categories have no order; ordinal categories do**. Nominal data names categories with no natural order, ex: eye color, city or payment method. Ordinal data has categories with a meaningful order but no fixed spacing between them, ex: grades A, B, C, D, E and F. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-of-and-nominal-and-ordinal-feature)

</details>

### 2. What does high and low cardinality mean?

- A. High: many missing values. Low: few missing values
- B. High: many distinct values. Low: few distinct values
- C. High: values with a wide range. Low: values with a narrow range
- D. High: many columns in the table. Low: few columns in the table

<details>
<summary>Answer</summary>

**B. High: many distinct values. Low: few distinct values**. Cardinality is the number of distinct values in a column. High cardinality means many unique values, often close to one per row, like user IDs or email addresses; low cardinality means a few values that repeat, like order status or a yes/no flag. [Longer answer →](https://www.datasciencetrivia.com/questions/what-does-high-and-low-cardinality-mean)

</details>

### 3. What is the difference between "long" and "wide" format data?

- A. Wide: one row per subject. Long: one row per observation
- B. Wide: before aggregation. Long: after aggregation
- C. Wide: one row per observation. Long: one row per subject
- D. Wide: numeric columns only. Long: text columns only

<details>
<summary>Answer</summary>

**A. Wide: one row per subject. Long: one row per observation**. Wide format has one row per subject, with repeated measurements in separate columns. Long format has one row per observation, with one column naming the measurement and another holding its value. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-long-and-wide-format-data)

</details>

### 4. What is the generalization of the median?

- A. The interquartile range
- B. The quantile
- C. The harmonic mean
- D. The mode

<details>
<summary>Answer</summary>

**B. The quantile**. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-generalization-of-the-median)

</details>

### 5. How is the interquartile range calculated?

- A. (Q1 + Q3) / 2
- B. Q2 − Q1
- C. Q3 − Q1
- D. Maximum − minimum

<details>
<summary>Answer</summary>

**C. Q3 − Q1**. Q3 - Q1 [Longer answer →](https://www.datasciencetrivia.com/questions/how-interquartile-range-is-calculated)

</details>

### 6. What values could you infer from a boxplot?

- A. The median, the quartiles, the whisker ends and any outliers
- B. The mode, the variance and the number of observations
- C. The mean, the median, the mode and the full histogram
- D. The mean, the standard deviation and the total number of points

<details>
<summary>Answer</summary>

**A. The median, the quartiles, the whisker ends and any outliers**. The median (the line inside the box, not the mean), the first and third quartiles (the box edges, whose gap is the IQR), the whisker ends and any outliers. In the usual Tukey style, whiskers stop at the most extreme point within 1.5 × IQR of the box, so they show the minimum and maximum only when no outliers are drawn. [Longer answer →](https://www.datasciencetrivia.com/questions/what-values-could-you-infer-from-a-boxplot)

</details>

### 7. Measures how far a set of (random) numbers is spread out from their average value.

- A. Variance
- B. Expected value
- C. Covariance
- D. Skewness

<details>
<summary>Answer</summary>

**A. Variance**: the average squared deviation from the mean. Its square root, the standard deviation, measures the same spread in the original units. [Longer answer →](https://www.datasciencetrivia.com/questions/measures-how-far-a-set-of-random-numbers-are-spread-out-from-their-average-value)

</details>

### 8. What do skewness and kurtosis measure?

- A. Skewness: asymmetry. Kurtosis: how heavy the tails are
- B. Skewness: the number of peaks. Kurtosis: the width of each peak
- C. Skewness: spread. Kurtosis: central tendency
- D. Skewness: tail weight. Kurtosis: asymmetry

<details>
<summary>Answer</summary>

**A. Skewness: asymmetry. Kurtosis: how heavy the tails are**. Skewness measures a distribution's asymmetry: positive when the right tail is longer, negative when the left one is. Kurtosis measures how heavy the tails are compared with a normal distribution, which has kurtosis 3, or excess kurtosis 0. [Longer answer →](https://www.datasciencetrivia.com/questions/what-do-skewness-and-kurtosis-measure)

</details>

### 9. Values distant from most other values are?

- A. Residuals
- B. Quantiles
- C. Centroids
- D. Outliers

<details>
<summary>Answer</summary>

**D. Outliers**. [Longer answer →](https://www.datasciencetrivia.com/questions/values-distant-from-most-other-values-are)

</details>

### 10. Give 3 techniques for handling missing values.

- A. Min-max scaling, standardization, log transformation
- B. Bagging, boosting and stacking several models
- C. Deletion, mean imputation, model-based imputation
- D. One-hot encoding, count encoding, target encoding

<details>
<summary>Answer</summary>

**C. Deletion, mean imputation, model-based imputation**. Delete rows (or columns) with missing data; impute with a simple statistic such as the mean, median or mode; or predict the missing values from the other features with a model such as k-NN or regression imputation. [Longer answer →](https://www.datasciencetrivia.com/questions/give-3-techniques-for-handling-missing-values)

</details>

### 11. Does mean imputation take feature correlation into account?

- A. No: each column is filled in on its own
- B. Yes, but only for numeric features
- C. No: it drops the correlated features first
- D. Yes: it uses the most correlated feature's mean

<details>
<summary>Answer</summary>

**A. No: each column is filled in on its own**. [Longer answer →](https://www.datasciencetrivia.com/questions/does-mean-imputation-takes-into-account-feature-correlation)

</details>

## Probability and distributions

### 12. What is conditional probability?

- A. The probability of A before anything about B is known
- B. The probability of A given that B has happened
- C. The probability that at least one of A and B happens
- D. The probability that A and B both happen together

<details>
<summary>Answer</summary>

**B. The probability of A given that B has happened**. The probability of an event given that another event has happened: P(A \| B) = P(A and B) / P(B). Knowing that B happened shrinks the outcomes to those where B holds, and A's probability is recomputed within them. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-conditional-probability)

</details>

### 13. What is the law of total probability?

- A. P(A or B) equals P(A) + P(B) − P(A and B)
- B. P(A and B) equals P(A) P(B) for any two events
- C. P(A \| B) equals P(B \| A) P(A) / P(B)
- D. P(A) is the sum of P(A \| Bᵢ) P(Bᵢ) over a partition Bᵢ

<details>
<summary>Answer</summary>

**D. P(A) is the sum of P(A \| Bᵢ) P(Bᵢ) over a partition Bᵢ**. A way to get an overall probability by splitting into cases: if B₁, …, Bₙ partition the possible outcomes, P(A) = Σ P(A \| Bᵢ) P(Bᵢ). The overall probability is a weighted average of the conditional ones, weighted by how common each case is. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-law-of-total-probability)

</details>

### 14. What is Bayes' theorem?

- A. P(A \| B) = 1 − P(B \| A)
- B. P(A \| B) = P(A) P(B)
- C. P(A \| B) = P(B \| A) P(A) / P(B)
- D. P(A \| B) = P(B \| A) P(B) / P(A)

<details>
<summary>Answer</summary>

**C. P(A \| B) = P(B \| A) P(A) / P(B)**. A rule for reversing a conditional probability: P(A \| B) = P(B \| A) P(A) / P(B). It updates a prior belief P(A) with evidence B into a posterior P(A \| B), and it is why a positive test for a rare condition can still be more likely wrong than right. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-bayes-theorem)

</details>

### 15. What is the difference between Bayesian and frequentist statistics?

- A. Bayesians fix the parameters; frequentists put a prior on them
- B. Frequentists fix the parameters; Bayesians put a prior on them
- C. Bayesians use probability; frequentists avoid it
- D. Frequentists need large samples; Bayesians need none at all

<details>
<summary>Answer</summary>

**B. Frequentists fix the parameters; Bayesians put a prior on them**. Frequentists treat parameters as fixed and probability as a long-run frequency, so they reason about how the data would vary over repeated samples. Bayesians treat parameters as uncertain, start from a prior distribution and update it with the data into a posterior. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-bayesian-and-frequentist-statistics)

</details>

### 16. What is a probability density function?

- A. A curve whose area over an interval gives the probability
- B. A function giving the probability that X is at most x
- C. A table of how often each value occurred in a sample
- D. A function giving the probability of each discrete value

<details>
<summary>Answer</summary>

**A. A curve whose area over an interval gives the probability**. A function that describes a continuous random variable: the probability of landing in an interval is the area under the curve over that interval. Its value at a point is a density, not a probability, so it can exceed 1. The cumulative distribution function (CDF) gives P(X ≤ x). [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-probability-density-function)

</details>

### 17. What two parameters define a normal distribution?

- A. Its mean and its standard deviation
- B. Its skewness and its kurtosis
- C. Its median and its range
- D. Its minimum and its maximum

<details>
<summary>Answer</summary>

**A. Its mean and its standard deviation**. [Longer answer →](https://www.datasciencetrivia.com/questions/what-two-parameters-defined-a-normal-distribution)

</details>

### 18. In a normal distribution which parameter indicates where the bell is centered?

- A. The standard deviation
- B. The kurtosis
- C. The variance
- D. The mean

<details>
<summary>Answer</summary>

**D. The mean**. [Longer answer →](https://www.datasciencetrivia.com/questions/in-a-normal-distribution-which-parameter-indicates-where-the-bell-is-centered)

</details>

### 19. In a normal distribution, which parameter indicates how wide the bell is?

- A. The degrees of freedom
- B. The standard deviation
- C. The mean
- D. The coefficient of skewness

<details>
<summary>Answer</summary>

**B. The standard deviation**. [Longer answer →](https://www.datasciencetrivia.com/questions/in-a-normal-distribution-which-parameter-indicates-how-wide-is-the-bell)

</details>

### 20. What is the binomial distribution?

- A. The number of events in a fixed interval of time
- B. The number of trials needed to get the first success
- C. The number of successes in n draws without replacement
- D. The number of successes in n independent trials

<details>
<summary>Answer</summary>

**D. The number of successes in n independent trials**. The distribution of the number of successes in n independent trials that each succeed with the same probability p: P(k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ. Its mean is np and its variance np(1 − p). [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-binomial-distribution)

</details>

### 21. What is the Poisson distribution?

- A. The sum of many independent random variables
- B. The waiting time between two consecutive events
- C. The number of independent events in a fixed interval
- D. The number of successes in n independent yes/no trials

<details>
<summary>Answer</summary>

**C. The number of independent events in a fixed interval**. The distribution of the number of events in a fixed interval when events happen independently at a constant average rate λ: P(k) = λᵏ e^(−λ) / k!. Its mean and its variance are both λ. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-poisson-distribution)

</details>

### 22. What is maximum likelihood estimation?

- A. Picking the parameters under which the data is most probable
- B. Picking the parameters with the highest prior probability
- C. Picking the most likely class for each new observation
- D. Picking the parameters that keep the fewest features in the model

<details>
<summary>Answer</summary>

**A. Picking the parameters under which the data is most probable**. A way to fit a model's parameters by choosing the values that make the observed data most probable: maximize the likelihood L(θ) = Π p(xᵢ \| θ), in practice its logarithm. Least squares and logistic regression's log loss are both maximum likelihood under particular assumptions. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-maximum-likelihood-estimation)

</details>

### 23. What is the Law of Large Numbers?

- A. A run of tails makes heads more likely, so results even out
- B. The average of many independent trials nears the expected value
- C. Larger datasets always produce more accurate models
- D. The mean of many independent draws is approximately normal in shape

<details>
<summary>Answer</summary>

**B. The average of many independent trials nears the expected value**. A theorem stating that as the number of independent trials increases, the average of the results gets closer to the expected value. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-law-of-large-numbers)

</details>

### 24. The normal distribution derives its importance from which famous theorem?

- A. The Central Limit Theorem
- B. The Law of Large Numbers
- C. Bayes' theorem
- D. The Gauss-Markov theorem

<details>
<summary>Answer</summary>

**A. The Central Limit Theorem**: the mean of n independent draws from a distribution with finite variance is approximately normal for large n, whatever the population's shape. That is what justifies normal-based confidence intervals and t-tests on non-normal data, provided the sample is large enough for the data's skew. [Longer answer →](https://www.datasciencetrivia.com/questions/the-normal-distribution-derives-its-importance-from-which-famous-theorem)

</details>

## Probability puzzles

### 25. You roll two fair six-sided dice. What is the probability that they sum to 7?

- A. 1/11
- B. 1/12
- C. 1/6
- D. 7/36

<details>
<summary>Answer</summary>

**C. 1/6**. Of the 36 equally likely outcomes, six sum to 7: (1,6), (2,5), (3,4), (4,3), (5,2) and (6,1). [Longer answer →](https://www.datasciencetrivia.com/questions/probability-two-dice-sum-to-7)

</details>

### 26. You roll a fair six-sided die four times. What is the probability of getting at least one six?

- A. About 67%
- B. About 17%
- C. About 48%
- D. About 52%

<details>
<summary>Answer</summary>

**D. About 52%**: 1 − (5/6)⁴ = 671/1296 ≈ 0.518. Take the complement, the chance of no six in four rolls. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-at-least-one-six-in-four-rolls)

</details>

### 27. You flip a fair coin three times. What is the probability of getting exactly two heads?

- A. 1/4
- B. 1/2
- C. 3/8
- D. 1/8

<details>
<summary>Answer</summary>

**C. 3/8**. Three of the eight equally likely sequences have exactly two heads: HHT, HTH and THH. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-exactly-two-heads-in-three-coin-flips)

</details>

### 28. You draw two cards from a shuffled standard 52-card deck without replacement. What is the probability that both are aces?

- A. 1/221
- B. 1/663
- C. 1/169
- D. 1/26

<details>
<summary>Answer</summary>

**A. 1/221**. The first card is an ace with probability 4/52 and, given that, the second with probability 3/51: (4/52) × (3/51) = 12/2652 = 1/221. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-drawing-two-aces-without-replacement)

</details>

### 29. A fair coin has landed heads five times in a row. What is the probability that the next flip is heads?

- A. 1/2
- B. 1/64
- C. 1/32
- D. 1/6

<details>
<summary>Answer</summary>

**A. 1/2**. The flips are independent, so the coin has no memory of the streak. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-heads-after-five-heads-in-a-row)

</details>

### 30. A disease affects 1% of people. A test catches 99% of cases and wrongly flags 5% of healthy people. A randomly chosen person tests positive. How likely are they to have it?

- A. About 95%
- B. About 99%
- C. About 1%
- D. About 17%

<details>
<summary>Answer</summary>

**D. About 17%**, or 1 in 6. Of 10,000 people, 99 of the 100 who are sick test positive and so do 495 of the 9,900 who are healthy, so only 99 of the 594 positives are sick. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-disease-given-a-positive-test)

</details>

### 31. A jar holds 999 fair coins and one two-headed coin. You draw a coin at random and flip it 10 times: all heads. What is the probability that it is the two-headed coin?

- A. About 99.9%
- B. About 1%
- C. About 51%
- D. About 0.1%

<details>
<summary>Answer</summary>

**C. About 51%**. The two-headed coin always gives ten heads; a fair coin does so once in 1,024 tries. Weighing 1 two-headed coin against 999 fair ones gives 1 / (1 + 999/1024) = 1024/2023 ≈ 0.506. [Longer answer →](https://www.datasciencetrivia.com/questions/two-headed-coin-ten-heads-in-a-row-probability)

</details>

### 32. What is the smallest group in which the chance that at least two people share a birthday is over 50%?

- A. 19
- B. 23
- C. 366
- D. 183

<details>
<summary>Answer</summary>

**B. 23**. With 23 people the chance that at least two share a birthday is about 50.7%, assuming 365 equally likely birthdays. [Longer answer →](https://www.datasciencetrivia.com/questions/birthday-problem-how-many-people-for-a-50-percent-chance)

</details>

### 33. You pick one of three doors; one hides a car. The host knows where it is and always opens another door to show a goat. How likely are you to win the car if you switch?

- A. 1/3
- B. 1/2
- C. 3/4
- D. 2/3

<details>
<summary>Answer</summary>

**D. 2/3**. Your first pick is right 1/3 of the time. The other 2/3 of the time the car is behind one of the two other doors, and the host has just removed the wrong one. [Longer answer →](https://www.datasciencetrivia.com/questions/monty-hall-problem-probability-of-winning-if-you-switch)

</details>

### 34. On average, how many flips of a fair coin does it take to get two heads in a row?

- A. 4
- B. 8
- C. 3
- D. 6

<details>
<summary>Answer</summary>

**D. 6**. Any two given flips are both heads with probability 1/4, but a tail after the first head sends you back to the start, so the wait is longer than 4. [Longer answer →](https://www.datasciencetrivia.com/questions/expected-coin-flips-to-get-two-heads-in-a-row)

</details>

### 35. On average, about how many rolls of a fair six-sided die does it take to see all six faces?

- A. 11
- B. 15
- C. 6
- D. 36

<details>
<summary>Answer</summary>

**B. 15**. About 15 (14.7 exactly). The waits for each new face average 6/6, 6/5, 6/4, 6/3, 6/2 and 6/1 rolls, which add up to 14.7. [Longer answer →](https://www.datasciencetrivia.com/questions/expected-die-rolls-to-see-all-six-faces)

</details>

### 36. You roll a fair six-sided die and win its value in dollars. You may reroll once, but must then keep the second roll. Playing optimally, what do you win on average?

- A. $4.17
- B. $4.25
- C. $4.47
- D. $3.50

<details>
<summary>Answer</summary>

**B. $4.25**. A single roll is worth $3.50 on average, so keep a 4, 5 or 6 and reroll a 1, 2 or 3: (1/2)(5) + (1/2)(3.5) = 4.25. [Longer answer →](https://www.datasciencetrivia.com/questions/expected-value-of-a-die-roll-with-one-reroll)

</details>

## Hypothesis testing

### 37. What is a p-value?

- A. The probability that the null hypothesis is true, given the data
- B. The probability that the result will replicate
- C. The probability of data at least this extreme if the null is true
- D. The probability that the observed effect is due to chance alone

<details>
<summary>Answer</summary>

**C. The probability of data at least this extreme if the null is true**. The probability, if the null hypothesis were true, of getting a result at least as extreme as the one observed. A small p-value means the data would be surprising if there were no effect; it is not the probability that the null hypothesis is true. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-p-value)

</details>

### 38. What does it mean for a result to be statistically significant?

- A. Its p-value is below the chosen threshold α
- B. The effect is large enough to matter in practice
- C. The null hypothesis has been proven false
- D. The result is certain to hold up in a replication

<details>
<summary>Answer</summary>

**A. Its p-value is below the chosen threshold α**. That the result would be unlikely if there were no real effect: its p-value is below a threshold, the significance level α, chosen before the test, usually 0.05. It does not mean the effect is large, important or certain. [Longer answer →](https://www.datasciencetrivia.com/questions/what-does-it-mean-for-a-result-to-be-statistically-significant)

</details>

### 39. What is a confidence interval?

- A. A range that has a 95% chance of containing the next observation
- B. A range built so that 95% of such ranges contain the true value
- C. A range that contains 95% of the values in the sample
- D. The range between the smallest and the largest value in the sample

<details>
<summary>Answer</summary>

**B. A range built so that 95% of such ranges contain the true value**. A range computed from a sample by a method that, over repeated samples, captures the true parameter a stated share of the time, such as 95%. The 95% describes the method, not the chance that this particular interval contains the true value. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-confidence-interval)

</details>

### 40. What is a Type I and a Type II error?

- A. Type I: an error in the data. Type II: an error in the model
- B. Type I: a random error. Type II: a systematic error
- C. Type I: a false negative. Type II: a false positive
- D. Type I: a false positive. Type II: a false negative

<details>
<summary>Answer</summary>

**D. Type I: a false positive. Type II: a false negative**. Type I errors are false positives (rejecting a true null hypothesis) and Type II errors are false negatives (missing a real effect). [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-type-i-and-a-type-ii-error)

</details>

### 41. What is statistical power?

- A. The probability of rejecting a null hypothesis that is true
- B. The probability that the null hypothesis is false
- C. The size of the effect divided by its standard error
- D. The probability of detecting a real effect

<details>
<summary>Answer</summary>

**D. The probability of detecting a real effect**. The probability that a test rejects the null hypothesis when a real effect of a given size exists, 1 − β. It grows with sample size, effect size and the significance level; 80% is the usual target when planning an experiment. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-statistical-power)

</details>

### 42. What is a t-test?

- A. A test of whether a sample follows a given distribution
- B. A test of whether a mean differs from a value, or two means differ
- C. A test of whether two categorical variables are independent
- D. A test of whether three or more variances are equal

<details>
<summary>Answer</summary>

**B. A test of whether a mean differs from a value, or two means differ**. A test of whether a mean differs from a given value, or whether two means differ, when the population standard deviation is unknown and estimated from the sample. The statistic is the difference divided by its standard error, which follows a t distribution under the null hypothesis. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-t-test)

</details>

### 43. What is a z-test?

- A. A test that compares the medians of two skewed samples
- B. A test whose statistic follows a chi-square distribution
- C. A test whose statistic is standard normal under the null
- D. A rank-based test that makes no use of the raw values

<details>
<summary>Answer</summary>

**C. A test whose statistic is standard normal under the null**. A hypothesis test whose statistic follows a standard normal distribution under the null hypothesis: the difference divided by its standard error, compared with ±1.96 for a two-sided test at 5%. It applies when the standard error is known or the sample is large, as with conversion rates. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-z-test)

</details>

### 44. What is a chi-square test?

- A. A test comparing the means of three or more groups
- B. A test comparing the medians of paired samples
- C. A test comparing observed counts with expected counts
- D. A test comparing the means of two small independent samples

<details>
<summary>Answer</summary>

**C. A test comparing observed counts with expected counts**. A test that compares observed counts with the counts expected under a null hypothesis: χ² = Σ (O − E)² / E. The test of independence checks whether two categorical variables are related; the goodness-of-fit test checks whether counts follow an expected distribution. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-chi-square-test)

</details>

### 45. What is ANOVA?

- A. A test of whether a sample comes from a normal distribution
- B. A test of whether two paired samples share a median
- C. A test of whether two categorical variables are independent
- D. A test of whether several group means are equal

<details>
<summary>Answer</summary>

**D. A test of whether several group means are equal**. Analysis of variance: a test of whether three or more group means are all equal. It compares the variation between the group means with the variation within the groups; a large ratio, the F statistic, says at least one mean differs, but not which. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-anova)

</details>

### 46. What is Fisher's exact test?

- A. An exact test of whether a proportion equals a given value
- B. A rank-based test for comparing two medians
- C. A test of equal variances across several groups
- D. An exact test of association in a 2 × 2 table of counts

<details>
<summary>Answer</summary>

**D. An exact test of association in a 2 × 2 table of counts**. A test of association in a 2 × 2 table that computes the p-value exactly, from the hypergeometric distribution, instead of relying on the chi-square approximation. It is the standard choice when counts are small, for example when any expected cell count is below 5. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-fishers-exact-test)

</details>

### 47. What is the Mann-Whitney U test?

- A. A rank-based test for paired before-and-after data
- B. A rank-based test comparing two independent groups
- C. A test comparing the means of three or more groups
- D. A test of association between two categorical variables

<details>
<summary>Answer</summary>

**B. A rank-based test comparing two independent groups**. A non-parametric test that compares two independent groups using ranks instead of raw values. It asks whether a value drawn from one group tends to be larger than a value drawn from the other, so it holds up with skewed data and outliers where a t-test struggles. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-mann-whitney-u-test)

</details>

### 48. What is the Wilcoxon signed-rank test?

- A. A test of normality based on ordered values
- B. A rank-based test for paired data
- C. A rank-based test for two independent groups
- D. An exact test for a 2 × 2 table of counts

<details>
<summary>Answer</summary>

**B. A rank-based test for paired data**. A non-parametric test for paired data, such as before-and-after measurements on the same users. It ranks the absolute differences, then compares the total rank of the positive differences with that of the negative ones. It is the rank-based alternative to the paired t-test. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-wilcoxon-signed-rank-test)

</details>

### 49. What is the Kolmogorov-Smirnov test?

- A. A test of whether two groups have the same mean
- B. A test comparing two cumulative distribution functions
- C. A test of independence between two categorical variables
- D. A test for whether a regression's residuals are autocorrelated

<details>
<summary>Answer</summary>

**B. A test comparing two cumulative distribution functions**. A nonparametric test of whether a sample follows a given distribution, or whether two samples come from the same one. Its statistic D is the largest vertical gap between the two cumulative distribution functions. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-kolmogorov-smirnov-test)

</details>

### 50. What is bootstrapping in statistics?

- A. Starting a model from pretrained weights
- B. Resampling the data with replacement
- C. Training models in sequence, each on the previous one's errors
- D. Splitting the data into k folds to estimate test error

<details>
<summary>Answer</summary>

**B. Resampling the data with replacement**. Estimating the uncertainty of a statistic by resampling the data with replacement many times, recomputing the statistic on each resample, and using the spread of those values as its sampling distribution. It gives standard errors and confidence intervals without needing a formula. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-bootstrapping-in-statistics)

</details>

### 51. What is the Bonferroni correction?

- A. Report only the smallest of the m p-values
- B. Compare each of m p-values with α / m instead of α
- C. Multiply the significance level by the number of tests
- D. Average the m p-values before comparing with α

<details>
<summary>Answer</summary>

**B. Compare each of m p-values with α / m instead of α**. A fix for multiple comparisons: when you run m tests, compare each p-value with α/m instead of α. It keeps the probability of any false positive, the family-wise error rate, at or below α, at the cost of power. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-bonferroni-correction)

</details>

### 52. What is the Benjamini-Hochberg procedure?

- A. A correction that controls the false discovery rate
- B. A test for whether two samples have equal variances
- C. A method for choosing the sample size before an experiment
- D. A correction that divides α by the number of tests

<details>
<summary>Answer</summary>

**A. A correction that controls the false discovery rate**. A multiple-testing correction that controls the false discovery rate, the expected share of false positives among the results called significant. Sort the m p-values, find the largest rank k with p₍ₖ₎ ≤ (k / m) × q, and reject the k smallest. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-benjamini-hochberg-procedure)

</details>

### 53. What is p-hacking?

- A. Computing p-values with a fast approximation instead of exactly
- B. Rounding every p-value to two decimal places
- C. Trying many analyses and reporting only the significant ones
- D. Adjusting each p-value for the total number of tests that were run

<details>
<summary>Answer</summary>

**C. Trying many analyses and reporting only the significant ones**. Trying many analyses, such as different metrics, subgroups, outlier rules or stopping points, and reporting only those that reach p \< 0.05. Each extra try is another chance for a false positive, so the reported p-value overstates the evidence. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-p-hacking)

</details>

## Correlation

### 54. Which correlation is the strongest: r = 0.60, r = −0.85, r = 0.10 or r = −0.30?

- A. r = 0.10
- B. r = 0.60
- C. r = −0.85
- D. r = −0.30

<details>
<summary>Answer</summary>

**C. r = −0.85**. Strength is how close r is to 1 or −1, so compare absolute values; the sign only gives the direction. [Longer answer →](https://www.datasciencetrivia.com/questions/which-correlation-coefficient-is-the-strongest)

</details>

### 55. What is the difference between covariance and correlation?

- A. Correlation is covariance scaled to a unitless range of −1 to 1
- B. Correlation measures causation; covariance measures association
- C. Covariance is correlation scaled to a unitless range of 0 to 1
- D. Covariance is for samples; correlation is for populations

<details>
<summary>Answer</summary>

**A. Correlation is covariance scaled to a unitless range of −1 to 1**. Correlation is covariance divided by the two standard deviations, so it is unitless and bounded in \[-1, 1\], while covariance carries the units of both variables and has no fixed scale. That is what makes correlation comparable across pairs; both only capture linear association. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-covariance-and-correlation)

</details>

### 56. The covariance of X and Y is 13, and their standard deviations are 4 and 5. What is their correlation?

- A. 0.65
- B. 0.81
- C. 0.52
- D. 0.03

<details>
<summary>Answer</summary>

**A. 0.65**. Divide the covariance by the product of the two standard deviations: 13 / (4 × 5) = 0.65. [Longer answer →](https://www.datasciencetrivia.com/questions/correlation-from-covariance-and-standard-deviations)

</details>

### 57. Two variables have a correlation of 0.7. What is the correlation after you multiply every x by −3 and add 10?

- A. −2.1
- B. −0.7
- C. 0.7
- D. −0.23

<details>
<summary>Answer</summary>

**B. −0.7**. Adding a constant changes nothing, and multiplying by a negative number flips the sign of r without changing its size. [Longer answer →](https://www.datasciencetrivia.com/questions/correlation-after-rescaling-or-shifting-a-variable)

</details>

### 58. Every point in a dataset lies exactly on the line y = −2x + 5. What is the correlation between x and y?

- A. −0.5
- B. −2
- C. 1
- D. −1

<details>
<summary>Answer</summary>

**D. −1**. Points that all sit on a downward-sloping line have a perfect negative correlation, however steep the line is. [Longer answer →](https://www.datasciencetrivia.com/questions/correlation-when-every-point-lies-on-a-line)

</details>

### 59. Does a correlation of 0.5 mean that y rises by 0.5 units for every one-unit increase in x?

- A. No: the slope is r times the ratio of the standard deviations
- B. Yes: whenever the relationship between x and y is linear
- C. No: r is the share of the variance in y that x explains
- D. Yes: r is the slope of the least-squares line

<details>
<summary>Answer</summary>

**A. No: the slope is r times the ratio of the standard deviations**. That would be the slope, and the slope is r multiplied by the ratio of the standard deviations: b = r · (σy / σx). The two match when x and y have the same standard deviation. [Longer answer →](https://www.datasciencetrivia.com/questions/is-the-correlation-coefficient-the-regression-slope)

</details>

### 60. x and y have a correlation of 0.6. If you fit a simple linear regression of y on x, what is its R²?

- A. 0.60
- B. 0.30
- C. 0.36
- D. 0.77

<details>
<summary>Answer</summary>

**C. 0.36**. In a simple linear regression, R² is the square of the correlation: 0.6² = 0.36, so the line explains 36% of the variance in y. [Longer answer →](https://www.datasciencetrivia.com/questions/r-squared-from-the-correlation-coefficient)

</details>

### 61. Fathers' and sons' heights are linearly related with a correlation of 0.5. How tall, on average, are the sons of fathers who are 2 standard deviations above the mean?

- A. 0.25 standard deviations above the mean
- B. 1 standard deviation above the mean
- C. 2 standard deviations above the mean
- D. 0.5 standard deviations above the mean

<details>
<summary>Answer</summary>

**B. 1 standard deviation above the mean**. The predicted z-score is r times the father's: 0.5 × 2 = 1. That pull toward the average is regression to the mean. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-regression-to-the-mean)

</details>

### 62. If the Pearson correlation between two variables is 0, can we assume there is no relationship between them?

- A. No: it only rules out a linear relationship
- B. Yes, as long as both variables are continuous
- C. Yes: zero correlation means the variables are independent
- D. No: Pearson correlation cannot be exactly zero

<details>
<summary>Answer</summary>

**A. No: it only rules out a linear relationship**. A Pearson correlation of 0 only rules out a linear relationship. Two variables can be strongly related in a non-linear way, like y = x² with x symmetric around zero, and still have a correlation of exactly 0. [Longer answer →](https://www.datasciencetrivia.com/questions/if-pearson-correlation-is-0-between-two-variables-can-we-assume-that-there-isnt-any)

</details>

### 63. How can a single outlier affect Pearson's correlation coefficient?

- A. It changes the regression slope but leaves r as it was
- B. It always pulls r toward 0, whatever its position
- C. It can weaken a correlation but cannot create one
- D. It can create, hide or reverse a correlation

<details>
<summary>Answer</summary>

**D. It can create, hide or reverse a correlation**. It can change r a lot in either direction. One extreme point can create a strong correlation where there is none, hide a real one, or flip the sign. [Longer answer →](https://www.datasciencetrivia.com/questions/how-outliers-affect-the-correlation-coefficient)

</details>

### 64. What does Anscombe's quartet demonstrate?

- A. Small samples often show strong correlations by chance alone
- B. Correlation and regression give different answers on the same data
- C. Summary statistics are more reliable than plots for small datasets
- D. Datasets with near-identical statistics can look nothing alike

<details>
<summary>Answer</summary>

**D. Datasets with near-identical statistics can look nothing alike**. That datasets with nearly identical summary statistics, including the same correlation, can look completely different when plotted. Always graph the data. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-anscombes-quartet)

</details>

### 65. When should you use Spearman's rank correlation instead of Pearson's?

- A. When the relationship is monotonic but not linear
- B. When both variables are roughly normally distributed
- C. When the relationship is linear and both variables are continuous
- D. When one of the two variables is binary

<details>
<summary>Answer</summary>

**A. When the relationship is monotonic but not linear**, when the data are ranks or ordinal, or when outliers would distort Pearson's r. Spearman's is Pearson's correlation computed on the ranks. [Longer answer →](https://www.datasciencetrivia.com/questions/spearman-vs-pearson-correlation)

</details>

### 66. For x = 1, 2, 3, 4, 5 and y = x², what are the Pearson and Spearman correlations?

- A. Pearson's is 1; Spearman's is about 0.98
- B. Both are about 0.98
- C. Spearman's is 1; Pearson's is about 0.98
- D. Both are exactly 1

<details>
<summary>Answer</summary>

**C. Spearman's is 1; Pearson's is about 0.98**. Spearman's is exactly 1 and Pearson's is about 0.98. y always rises with x, so the ranks agree perfectly, but the points curve away from a straight line. [Longer answer →](https://www.datasciencetrivia.com/questions/pearson-and-spearman-correlation-of-a-curve)

</details>

### 67. Is it possible to capture the correlation between a continuous and a categorical variable?

- A. No: correlation is only defined for two continuous variables
- B. Only after binning the continuous variable into categories
- C. Yes: with the Durbin-Watson statistic
- D. Yes: point-biserial correlation, or eta squared from ANOVA

<details>
<summary>Answer</summary>

**D. Yes: point-biserial correlation, or eta squared from ANOVA**. Use the point-biserial correlation when the category has two levels, or one-way ANOVA with eta squared (the squared correlation ratio) for more levels; Kruskal-Wallis if the data are skewed. ANCOVA answers a different question: it compares group means while adjusting for a continuous covariate. [Longer answer →](https://www.datasciencetrivia.com/questions/is-it-possible-capture-the-correlation-between-continuous-and-categorical-variable)

</details>

### 68. In a sample of 10,000 users, x and y have a correlation of r = 0.03 with a p-value below 0.01. What does that tell you?

- A. A sample this large makes the p-value meaningless
- B. There is good evidence it is not zero, but it is tiny
- C. The two variables are strongly related, but maybe not causally
- D. x explains about 3% of the variance in y

<details>
<summary>Answer</summary>

**B. There is good evidence it is not zero, but it is tiny**. That there is good evidence the population correlation is not zero, and that it is tiny: r² = 0.0009, so x accounts for less than 0.1% of the variance in y. Significant does not mean strong. [Longer answer →](https://www.datasciencetrivia.com/questions/statistically-significant-but-weak-correlation)

</details>

### 69. A company hires its top interview scorers. Among them, scores barely correlate with job performance. Why might scores still predict it for all applicants?

- A. The two measures use different units, which lowers r
- B. Hiring by score narrows the range, which lowers r
- C. The hired are a random sample of applicants, which lowers r
- D. Scores were recorded before performance, which lowers r

<details>
<summary>Answer</summary>

**B. Hiring by score narrows the range, which lowers r**. Range restriction. Only high scorers were hired, so the sample covers a narrow band of scores, and a correlation shrinks when the range of either variable is cut. [Longer answer →](https://www.datasciencetrivia.com/questions/restriction-of-range-and-correlation)

</details>

### 70. Across countries, average income and life expectancy have a correlation of 0.8. What does that say about the correlation among individual people?

- A. It is usually much weaker, since averaging hides variation
- B. It has the opposite sign, since averaging reverses trends
- C. It is usually stronger, since individuals outnumber countries
- D. It is about the same, since group averages are unbiased

<details>
<summary>Answer</summary>

**A. It is usually much weaker, since averaging hides variation**. Very little. The correlation among individuals is usually much weaker and can even have the opposite sign. Reading a group-level correlation as if it held for individuals is the ecological fallacy. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-ecological-fallacy)

</details>

### 71. Why do two unrelated time series often show a strong correlation?

- A. Seasonal swings cancel out when two series are compared
- B. Measurement error is larger in data collected over time
- C. Both trend over time, and any two trends correlate
- D. Longer series always produce stronger correlations

<details>
<summary>Answer</summary>

**C. Both trend over time, and any two trends correlate**. Because both trend over time. Any two series that drift steadily up or down correlate strongly, whether or not they have anything to do with each other. Correlate their period-to-period changes instead. [Longer answer →](https://www.datasciencetrivia.com/questions/spurious-correlation-between-time-series)

</details>

### 72. What is a partial correlation?

- A. The correlation of two variables after controlling for other variables
- B. The share of the variance that two variables have in common
- C. The correlation computed on only one part of the sample
- D. The correlation of one variable with the best linear combination of others

<details>
<summary>Answer</summary>

**A. The correlation of two variables after controlling for other variables**. The correlation between two variables after the linear effect of one or more other variables has been removed from both. It shows how much of their association is left once those controls are accounted for. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-partial-correlation)

</details>

### 73. Why doesn't correlation imply causation?

- A. A confounder or reverse causation can produce a correlation
- B. A real causal effect would give a correlation close to 1
- C. Correlation picks up non-linear links but misses linear ones
- D. Correlation coefficients become unreliable in large samples

<details>
<summary>Answer</summary>

**A. A confounder or reverse causation can produce a correlation**. Because an association can come from a confounder that drives both variables, from causation running the other way, from how the data were selected, or from chance. Only an experiment, or careful causal analysis of observational data, shows that changing one changes the other. [Longer answer →](https://www.datasciencetrivia.com/questions/why-doesnt-correlation-imply-causation)

</details>

## Experiments, bias and causal inference

### 74. What is a confounding variable?

- A. A variable with too many missing values to be used
- B. A variable that influences both the cause and the outcome
- C. A variable that is affected by both the cause and the outcome
- D. A variable on the causal path between cause and outcome

<details>
<summary>Answer</summary>

**B. A variable that influences both the cause and the outcome**. A variable that influences both the independent and the dependent variable, distorting the association between them: it can create a spurious link, hide a real effect or even reverse it. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-confounding-variable)

</details>

### 75. What is Simpson's paradox?

- A. A trend in each subgroup reverses once they are pooled
- B. Two variables correlate although neither causes the other
- C. The average of a sample drifts away from the expected value
- D. A larger sample gives a less accurate estimate

<details>
<summary>Answer</summary>

**A. A trend in each subgroup reverses once they are pooled**. A trend that shows up in every subgroup of the data reverses, or disappears, when the groups are combined. It happens when a third variable is unevenly spread across the groups, so the right answer depends on the causal story, not the arithmetic. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-simpsons-paradox)

</details>

### 76. What is selection bias?

- A. A sample made unrepresentative by how units got into it
- B. A survey question worded to push people toward one answer
- C. An observer whose expectations shape what gets recorded
- D. A model that favors the features chosen first

<details>
<summary>Answer</summary>

**A. A sample made unrepresentative by how units got into it**. Distortion that occurs when the data you analyze are not representative of the population you want to draw conclusions about, because of how units ended up in the sample. Survivorship bias, non-response bias and self-selection are common forms. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-selection-bias)

</details>

### 77. What is survivorship bias?

- A. Giving too much weight to the most recent observations
- B. Trusting the first number you see when estimating a value
- C. Favoring evidence that confirms what you already believe
- D. Drawing conclusions only from the cases that passed a filter

<details>
<summary>Answer</summary>

**D. Drawing conclusions only from the cases that passed a filter**. Survivorship bias is drawing conclusions only from the people or things that made it through some selection process, while ignoring those that didn't. Because the failures are invisible, the survivors look more typical, or more successful, than they really are. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-survivorship-bias)

</details>

### 78. Probability sampling technique in which each sampling unit is a cluster, a group of population elements, rather than a single element.

- A. Systematic sampling
- B. Cluster sampling
- C. Simple random sampling
- D. Stratified sampling

<details>
<summary>Answer</summary>

**B. Cluster sampling**. [Longer answer →](https://www.datasciencetrivia.com/questions/technique-used-to-sample-based-on-a-probability-where-each-sample-unit-is-a-collection-of)

</details>

### 79. What is CUPED in A/B testing?

- A. Reducing variance with pre-experiment data
- B. Stopping an experiment early once the result is significant
- C. Splitting traffic unevenly between control and treatment
- D. Correcting p-values when many metrics are tested at once

<details>
<summary>Answer</summary>

**A. Reducing variance with pre-experiment data**. Controlled-experiment Using Pre-Experiment Data: a variance reduction method that adjusts each user's metric with a covariate measured before the test, usually the same metric from the pre-period. Less variance means narrower confidence intervals, so a test reaches the same power with fewer users. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-cuped-in-a-b-testing)

</details>

### 80. What is difference-in-differences?

- A. Comparing the change over time in treated and control groups
- B. Comparing users just above and just below an assignment cutoff
- C. Differencing a time series twice to make it stationary
- D. Comparing two models by the difference in their error rates

<details>
<summary>Answer</summary>

**A. Comparing the change over time in treated and control groups**. A method that estimates a causal effect by comparing the change over time in a treated group with the change in an untreated group over the same period. Subtracting the control group's change removes trends that affect both groups, such as seasonality. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-difference-in-differences)

</details>

### 81. What is an instrumental variable?

- A. A variable that directly affects both the treatment and the outcome
- B. A variable that the treatment changes on the way to the outcome
- C. A variable that is caused by both the treatment and the outcome
- D. A variable that affects the outcome only through the treatment

<details>
<summary>Answer</summary>

**D. A variable that affects the outcome only through the treatment**. A variable that changes the treatment but affects the outcome only through the treatment, used to estimate a causal effect when unmeasured confounders make a direct comparison biased. The effect is the instrument's effect on the outcome divided by its effect on the treatment. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-an-instrumental-variable)

</details>

### 82. What is regression discontinuity design?

- A. Removing the rows where the regression line has a break
- B. Fitting separate regressions to each cluster of the data
- C. Comparing changes over time in treated and untreated groups
- D. Comparing units just above and just below an assignment cutoff

<details>
<summary>Answer</summary>

**D. Comparing units just above and just below an assignment cutoff**. A causal method for treatments assigned by a cutoff on a score, such as a scholarship for test scores above a threshold. Units just above and just below the cutoff are nearly identical, so a jump in the outcome right at the cutoff estimates the treatment's effect there. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-regression-discontinuity-design)

</details>

## Regression and time series

### 83. What is a residual?

- A. The predicted value minus the mean of the target
- B. The model's intercept when every feature is zero
- C. A data point that lies far from all of the others
- D. The observed value minus the model's predicted value

<details>
<summary>Answer</summary>

**D. The observed value minus the model's predicted value**. It is the difference between the observed value and the value estimated by the model: eᵢ = yᵢ − ŷᵢ. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-residual)

</details>

### 84. What is R-squared?

- A. The share of predictions that fall within one standard deviation
- B. The average squared difference between predictions and targets
- C. The squared correlation between two of the input features
- D. The share of the target's variance that the model explains

<details>
<summary>Answer</summary>

**D. The share of the target's variance that the model explains**. R-squared, the coefficient of determination, is the proportion of variance in the target that the model explains: R² = 1 − SS\_res / SS\_tot. 1 is a perfect fit, 0 is no better than predicting the mean, and on new data it can even be negative. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-r-squared)

</details>

### 85. What is adjusted R-squared?

- A. R-squared penalized for the number of predictors
- B. R-squared computed on the test set instead of the training set
- C. R-squared rescaled so that it lies between −1 and 1
- D. R-squared after outliers have been removed

<details>
<summary>Answer</summary>

**A. R-squared penalized for the number of predictors**. R-squared corrected for the number of predictors: 1 − (1 − R²)(n − 1)/(n − p − 1), with n rows and p predictors. Unlike R², it rises only when a new predictor improves the fit by more than chance would on average, so it can fall when you add a useless one. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-adjusted-r-squared)

</details>

### 86. What is heteroscedasticity?

- A. The regression's errors are correlated with one another over time
- B. Two or more of the predictors are strongly correlated
- C. The errors do not follow a normal distribution
- D. The spread of a regression's errors changes across the inputs

<details>
<summary>Answer</summary>

**D. The spread of a regression's errors changes across the inputs**. When the spread of a regression's errors changes across the range of the inputs instead of staying constant, which is called homoscedasticity. The coefficient estimates stay unbiased, but the usual standard errors, and so the p-values and confidence intervals, become unreliable. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-heteroscedasticity)

</details>

### 87. What is multicollinearity?

- A. A target with several columns instead of one
- B. Predictors that are strongly correlated with one another
- C. Errors that are correlated with one another over time
- D. Predictors that are strongly correlated with the target

<details>
<summary>Answer</summary>

**B. Predictors that are strongly correlated with one another**. When two or more predictors in a regression are strongly correlated, so the model can't separate their individual effects. Their coefficients get large standard errors and can swing or flip sign between samples, though the predictions are often fine. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-multicollinearity)

</details>

### 88. What is autocorrelation?

- A. The correlation between two different features
- B. The correlation of a series with a lagged copy of itself
- C. The correlation between predictions and their residuals
- D. The correlation of a feature with the target variable

<details>
<summary>Answer</summary>

**B. The correlation of a series with a lagged copy of itself**. It is the correlation of a signal with a delayed copy of itself, as a function of the delay (lag). [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-autocorrelation)

</details>

### 89. What does stationarity in a dataset mean?

- A. Its values never change from one row to the next
- B. Its distribution stays the same, usually over time
- C. Its rows were all collected at the same place
- D. Its features have all been scaled to the same range

<details>
<summary>Answer</summary>

**B. Its distribution stays the same, usually over time**. A property of data in a dataset, in which the data distribution stays constant across one or more dimensions. Most commonly, that dimension is time. [Longer answer →](https://www.datasciencetrivia.com/questions/what-does-stationarity-in-a-dataset-means)

</details>

## Model errors and metrics

### 90. What is the difference between a false positive and a false negative?

- A. FP: a positive called negative. FN: a negative called positive
- B. FP: a negative called positive. FN: a positive called negative
- C. FP: a correct positive. FN: a correct negative
- D. FP: an error in training. FN: an error in testing

<details>
<summary>Answer</summary>

**B. FP: a negative called positive. FN: a positive called negative**. A false positive is a negative case predicted as positive, like a legitimate email sent to spam. A false negative is a positive case predicted as negative, like a missed tumor. In hypothesis testing they are Type I and Type II errors. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-a-false-positive-and-a-false-negative)

</details>

### 91. Precision is the ratio between which two quantities?

- A. True positives over all actual positives
- B. Correct predictions over all predictions
- C. True negatives over all actual negatives
- D. True positives over all predicted positives

<details>
<summary>Answer</summary>

**D. True positives over all predicted positives**. True positives over predicted positives, TP / (TP + FP): of the cases you flagged, how many were right. It says nothing about the positives you missed, so it is read alongside recall, and it is the metric to favour when a false alarm is the costly error. [Longer answer →](https://www.datasciencetrivia.com/questions/precision-is-the-rate-between)

</details>

### 92. What is precision and recall at k?

- A. Precision and recall after k training epochs
- B. Precision and recall of a k-nearest-neighbors classifier
- C. Precision and recall averaged over k cross-validation folds
- D. Precision and recall computed on the top k ranked results

<details>
<summary>Answer</summary>

**D. Precision and recall computed on the top k ranked results**. Ranking metrics. Precision at k is the share of the top k results that are relevant; recall at k is the share of all relevant items that make it into the top k. Both ignore the order inside the top k. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-precision-and-recall-at-k)

</details>

### 93. What is MSE?

- A. The average of the absolute prediction errors
- B. The largest single prediction error in the dataset
- C. The square root of the average squared error
- D. The average of the squared prediction errors

<details>
<summary>Answer</summary>

**D. The average of the squared prediction errors**. Mean squared error: the average of the squared differences between predicted and actual values. Squaring makes every error positive and lets large misses dominate, so MSE is the standard regression loss and is sensitive to outliers. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-mse)

</details>

### 94. What is RMSE?

- A. The mean squared error divided by the variance
- B. The mean of the square roots of the errors
- C. The square root of the mean squared error
- D. The squared value of the mean absolute error

<details>
<summary>Answer</summary>

**C. The square root of the mean squared error**. Root mean squared error: the square root of MSE, which puts the error back in the target's units. Squaring first lets large misses dominate, so RMSE is always at least as large as MAE and more sensitive to outliers; report MAE too when a few extreme rows drive the number. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-rmse)

</details>

## PCA, clustering and divergences

### 95. What is dimensionality reduction?

- A. Representing the data with fewer variables
- B. Removing rows until the dataset fits in memory
- C. Rounding numeric values to fewer decimal places
- D. Grouping similar data points into a small number of clusters

<details>
<summary>Answer</summary>

**A. Representing the data with fewer variables**. It means representing data with fewer variables while keeping most of its useful structure, either by keeping a subset of the original features or by building a few new ones from them. Common techniques are PCA, SVD, LDA, autoencoders, t-SNE and UMAP. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-dimensionality-reduction)

</details>

### 96. Is rotation necessary in PCA?

- A. Yes: rotation is what centers and scales the data
- B. No: PCA components can never be rotated
- C. No: PCA is itself a rotation; a further one is optional
- D. Yes: without varimax the components are not orthogonal

<details>
<summary>Answer</summary>

**C. No: PCA is itself a rotation; a further one is optional**. Not as an extra step: PCA is itself an orthogonal rotation of the axes onto the directions of maximum variance. A further rotation such as varimax is optional and only aids interpretation; it keeps the total explained variance but loses the variance-maximizing order. [Longer answer →](https://www.datasciencetrivia.com/questions/is-rotation-necessary-in-pca)

</details>

### 97. How can we select K for K-means?

- A. Use the elbow method or the silhouette score
- B. Set k to the number of features in the dataset
- C. Let gradient descent learn k along with the centroids
- D. Pick whichever k gives the lowest inertia

<details>
<summary>Answer</summary>

**A. Use the elbow method or the silhouette score**. Start with domain knowledge, then compare a range of k: look for the elbow where inertia stops falling fast, the k with the highest average silhouette score, or the k picked by the gap statistic. If a downstream use defines the segments, let that set k. [Longer answer →](https://www.datasciencetrivia.com/questions/how-can-we-select-k-for-k-means)

</details>

### 98. What is KL divergence?

- A. An asymmetric measure of how one distribution differs from another
- B. The correlation between two probability distributions
- C. The largest vertical gap between two cumulative distribution functions
- D. A symmetric distance between two distributions, bounded by 1

<details>
<summary>Answer</summary>

**A. An asymmetric measure of how one distribution differs from another**. The Kullback-Leibler divergence, KL(P ‖ Q) = Σ P(x) log(P(x) / Q(x)), measures how much information is lost when Q is used to approximate P. It is never negative, is zero only when P = Q, and is not symmetric, so it is not a distance. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-kl-divergence)

</details>

### 99. What is the Jensen-Shannon divergence?

- A. The KL divergence with its two arguments swapped
- B. An asymmetric divergence that is infinite when supports differ
- C. A symmetric, bounded version of KL divergence
- D. A test statistic for comparing two sample means

<details>
<summary>Answer</summary>

**C. A symmetric, bounded version of KL divergence**. A symmetric, bounded measure of the difference between two distributions: the average KL divergence of each from their mixture M = (P + Q) / 2. It is 0 for identical distributions, at most ln 2 (1 bit), and stays finite even when the distributions don't overlap. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-jensen-shannon-divergence)

</details>

---

Spotted a mistake? Open an issue or a pull request against [content/questions.json](../content/questions.json) for a question or its answer, or [content/choices.json](../content/choices.json) for the options.
