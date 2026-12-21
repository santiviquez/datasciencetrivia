# Probability Quiz: 25 multiple-choice questions with answers

<!-- Generated from content/questions.json and content/choices.json by `npm run export:questions`. Edit the JSON, not this file. -->

All 25 multiple-choice questions of the Probability Quiz from [Data Science Trivia](https://www.datasciencetrivia.com), each with the answer explained. Dice, coins, cards and Bayes' theorem: the puzzles interviews ask.

[Take the quiz on the site](https://www.datasciencetrivia.com/quiz/probability) to be scored: ten questions a round, free, no sign-up.

[All quizzes](README.md). The same questions with short answers and no options: [Probability puzzles](../interview-questions/statistics.md#probability-puzzles) and [Probability and distributions](../interview-questions/statistics.md#probability-and-distributions).

## Topics

- [Probability puzzles](#probability-puzzles) (12)
- [Probability and distributions](#probability-and-distributions) (13)

## Probability puzzles

### 1. You roll two fair six-sided dice. What is the probability that they sum to 7?

- A. 1/11
- B. 1/12
- C. 1/6
- D. 7/36

<details>
<summary>Answer</summary>

**C. 1/6**. Of the 36 equally likely outcomes, six sum to 7: (1,6), (2,5), (3,4), (4,3), (5,2) and (6,1). [Longer answer →](https://www.datasciencetrivia.com/questions/probability-two-dice-sum-to-7)

</details>

### 2. You roll a fair six-sided die four times. What is the probability of getting at least one six?

- A. About 67%
- B. About 17%
- C. About 48%
- D. About 52%

<details>
<summary>Answer</summary>

**D. About 52%**: 1 − (5/6)⁴ = 671/1296 ≈ 0.518. Take the complement, the chance of no six in four rolls. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-at-least-one-six-in-four-rolls)

</details>

### 3. You flip a fair coin three times. What is the probability of getting exactly two heads?

- A. 1/4
- B. 1/2
- C. 3/8
- D. 1/8

<details>
<summary>Answer</summary>

**C. 3/8**. Three of the eight equally likely sequences have exactly two heads: HHT, HTH and THH. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-exactly-two-heads-in-three-coin-flips)

</details>

### 4. You draw two cards from a shuffled standard 52-card deck without replacement. What is the probability that both are aces?

- A. 1/221
- B. 1/663
- C. 1/169
- D. 1/26

<details>
<summary>Answer</summary>

**A. 1/221**. The first card is an ace with probability 4/52 and, given that, the second with probability 3/51: (4/52) × (3/51) = 12/2652 = 1/221. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-drawing-two-aces-without-replacement)

</details>

### 5. A fair coin has landed heads five times in a row. What is the probability that the next flip is heads?

- A. 1/2
- B. 1/64
- C. 1/32
- D. 1/6

<details>
<summary>Answer</summary>

**A. 1/2**. The flips are independent, so the coin has no memory of the streak. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-heads-after-five-heads-in-a-row)

</details>

### 6. A disease affects 1% of people. A test catches 99% of cases and wrongly flags 5% of healthy people. A randomly chosen person tests positive. How likely are they to have it?

- A. About 95%
- B. About 99%
- C. About 1%
- D. About 17%

<details>
<summary>Answer</summary>

**D. About 17%**, or 1 in 6. Of 10,000 people, 99 of the 100 who are sick test positive and so do 495 of the 9,900 who are healthy, so only 99 of the 594 positives are sick. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-disease-given-a-positive-test)

</details>

### 7. A jar holds 999 fair coins and one two-headed coin. You draw a coin at random and flip it 10 times: all heads. What is the probability that it is the two-headed coin?

- A. About 99.9%
- B. About 1%
- C. About 51%
- D. About 0.1%

<details>
<summary>Answer</summary>

**C. About 51%**. The two-headed coin always gives ten heads; a fair coin does so once in 1,024 tries. Weighing 1 two-headed coin against 999 fair ones gives 1 / (1 + 999/1024) = 1024/2023 ≈ 0.506. [Longer answer →](https://www.datasciencetrivia.com/questions/two-headed-coin-ten-heads-in-a-row-probability)

</details>

### 8. What is the smallest group in which the chance that at least two people share a birthday is over 50%?

- A. 19
- B. 23
- C. 366
- D. 183

<details>
<summary>Answer</summary>

**B. 23**. With 23 people the chance that at least two share a birthday is about 50.7%, assuming 365 equally likely birthdays. [Longer answer →](https://www.datasciencetrivia.com/questions/birthday-problem-how-many-people-for-a-50-percent-chance)

</details>

### 9. You pick one of three doors; one hides a car. The host knows where it is and always opens another door to show a goat. How likely are you to win the car if you switch?

- A. 1/3
- B. 1/2
- C. 3/4
- D. 2/3

<details>
<summary>Answer</summary>

**D. 2/3**. Your first pick is right 1/3 of the time. The other 2/3 of the time the car is behind one of the two other doors, and the host has just removed the wrong one. [Longer answer →](https://www.datasciencetrivia.com/questions/monty-hall-problem-probability-of-winning-if-you-switch)

</details>

### 10. On average, how many flips of a fair coin does it take to get two heads in a row?

- A. 4
- B. 8
- C. 3
- D. 6

<details>
<summary>Answer</summary>

**D. 6**. Any two given flips are both heads with probability 1/4, but a tail after the first head sends you back to the start, so the wait is longer than 4. [Longer answer →](https://www.datasciencetrivia.com/questions/expected-coin-flips-to-get-two-heads-in-a-row)

</details>

### 11. On average, about how many rolls of a fair six-sided die does it take to see all six faces?

- A. 11
- B. 15
- C. 6
- D. 36

<details>
<summary>Answer</summary>

**B. 15**. About 15 (14.7 exactly). The waits for each new face average 6/6, 6/5, 6/4, 6/3, 6/2 and 6/1 rolls, which add up to 14.7. [Longer answer →](https://www.datasciencetrivia.com/questions/expected-die-rolls-to-see-all-six-faces)

</details>

### 12. You roll a fair six-sided die and win its value in dollars. You may reroll once, but must then keep the second roll. Playing optimally, what do you win on average?

- A. $4.17
- B. $4.25
- C. $4.47
- D. $3.50

<details>
<summary>Answer</summary>

**B. $4.25**. A single roll is worth $3.50 on average, so keep a 4, 5 or 6 and reroll a 1, 2 or 3: (1/2)(5) + (1/2)(3.5) = 4.25. [Longer answer →](https://www.datasciencetrivia.com/questions/expected-value-of-a-die-roll-with-one-reroll)

</details>

## Probability and distributions

### 13. What is conditional probability?

- A. The probability of A before anything about B is known
- B. The probability of A given that B has happened
- C. The probability that at least one of A and B happens
- D. The probability that A and B both happen together

<details>
<summary>Answer</summary>

**B. The probability of A given that B has happened**. The probability of an event given that another event has happened: P(A \| B) = P(A and B) / P(B). Knowing that B happened shrinks the outcomes to those where B holds, and A's probability is recomputed within them. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-conditional-probability)

</details>

### 14. What is the law of total probability?

- A. P(A or B) equals P(A) + P(B) − P(A and B)
- B. P(A and B) equals P(A) P(B) for any two events
- C. P(A \| B) equals P(B \| A) P(A) / P(B)
- D. P(A) is the sum of P(A \| Bᵢ) P(Bᵢ) over a partition Bᵢ

<details>
<summary>Answer</summary>

**D. P(A) is the sum of P(A \| Bᵢ) P(Bᵢ) over a partition Bᵢ**. A way to get an overall probability by splitting into cases: if B₁, …, Bₙ partition the possible outcomes, P(A) = Σ P(A \| Bᵢ) P(Bᵢ). The overall probability is a weighted average of the conditional ones, weighted by how common each case is. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-law-of-total-probability)

</details>

### 15. What is Bayes' theorem?

- A. P(A \| B) = 1 − P(B \| A)
- B. P(A \| B) = P(A) P(B)
- C. P(A \| B) = P(B \| A) P(A) / P(B)
- D. P(A \| B) = P(B \| A) P(B) / P(A)

<details>
<summary>Answer</summary>

**C. P(A \| B) = P(B \| A) P(A) / P(B)**. A rule for reversing a conditional probability: P(A \| B) = P(B \| A) P(A) / P(B). It updates a prior belief P(A) with evidence B into a posterior P(A \| B), and it is why a positive test for a rare condition can still be more likely wrong than right. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-bayes-theorem)

</details>

### 16. What is the difference between Bayesian and frequentist statistics?

- A. Bayesians fix the parameters; frequentists put a prior on them
- B. Frequentists fix the parameters; Bayesians put a prior on them
- C. Bayesians use probability; frequentists avoid it
- D. Frequentists need large samples; Bayesians need none at all

<details>
<summary>Answer</summary>

**B. Frequentists fix the parameters; Bayesians put a prior on them**. Frequentists treat parameters as fixed and probability as a long-run frequency, so they reason about how the data would vary over repeated samples. Bayesians treat parameters as uncertain, start from a prior distribution and update it with the data into a posterior. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-bayesian-and-frequentist-statistics)

</details>

### 17. What is a probability density function?

- A. A curve whose area over an interval gives the probability
- B. A function giving the probability that X is at most x
- C. A table of how often each value occurred in a sample
- D. A function giving the probability of each discrete value

<details>
<summary>Answer</summary>

**A. A curve whose area over an interval gives the probability**. A function that describes a continuous random variable: the probability of landing in an interval is the area under the curve over that interval. Its value at a point is a density, not a probability, so it can exceed 1. The cumulative distribution function (CDF) gives P(X ≤ x). [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-probability-density-function)

</details>

### 18. What two parameters define a normal distribution?

- A. Its mean and its standard deviation
- B. Its skewness and its kurtosis
- C. Its median and its range
- D. Its minimum and its maximum

<details>
<summary>Answer</summary>

**A. Its mean and its standard deviation**. [Longer answer →](https://www.datasciencetrivia.com/questions/what-two-parameters-defined-a-normal-distribution)

</details>

### 19. In a normal distribution which parameter indicates where the bell is centered?

- A. The standard deviation
- B. The kurtosis
- C. The variance
- D. The mean

<details>
<summary>Answer</summary>

**D. The mean**. [Longer answer →](https://www.datasciencetrivia.com/questions/in-a-normal-distribution-which-parameter-indicates-where-the-bell-is-centered)

</details>

### 20. In a normal distribution, which parameter indicates how wide the bell is?

- A. The degrees of freedom
- B. The standard deviation
- C. The mean
- D. The coefficient of skewness

<details>
<summary>Answer</summary>

**B. The standard deviation**. [Longer answer →](https://www.datasciencetrivia.com/questions/in-a-normal-distribution-which-parameter-indicates-how-wide-is-the-bell)

</details>

### 21. What is the binomial distribution?

- A. The number of events in a fixed interval of time
- B. The number of trials needed to get the first success
- C. The number of successes in n draws without replacement
- D. The number of successes in n independent trials

<details>
<summary>Answer</summary>

**D. The number of successes in n independent trials**. The distribution of the number of successes in n independent trials that each succeed with the same probability p: P(k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ. Its mean is np and its variance np(1 − p). [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-binomial-distribution)

</details>

### 22. What is the Poisson distribution?

- A. The sum of many independent random variables
- B. The waiting time between two consecutive events
- C. The number of independent events in a fixed interval
- D. The number of successes in n independent yes/no trials

<details>
<summary>Answer</summary>

**C. The number of independent events in a fixed interval**. The distribution of the number of events in a fixed interval when events happen independently at a constant average rate λ: P(k) = λᵏ e^(−λ) / k!. Its mean and its variance are both λ. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-poisson-distribution)

</details>

### 23. What is maximum likelihood estimation?

- A. Picking the parameters under which the data is most probable
- B. Picking the parameters with the highest prior probability
- C. Picking the most likely class for each new observation
- D. Picking the parameters that keep the fewest features in the model

<details>
<summary>Answer</summary>

**A. Picking the parameters under which the data is most probable**. A way to fit a model's parameters by choosing the values that make the observed data most probable: maximize the likelihood L(θ) = Π p(xᵢ \| θ), in practice its logarithm. Least squares and logistic regression's log loss are both maximum likelihood under particular assumptions. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-maximum-likelihood-estimation)

</details>

### 24. What is the Law of Large Numbers?

- A. A run of tails makes heads more likely, so results even out
- B. The average of many independent trials nears the expected value
- C. Larger datasets always produce more accurate models
- D. The mean of many independent draws is approximately normal in shape

<details>
<summary>Answer</summary>

**B. The average of many independent trials nears the expected value**. A theorem stating that as the number of independent trials increases, the average of the results gets closer to the expected value. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-law-of-large-numbers)

</details>

### 25. The normal distribution derives its importance from which famous theorem?

- A. The Central Limit Theorem
- B. The Law of Large Numbers
- C. Bayes' theorem
- D. The Gauss-Markov theorem

<details>
<summary>Answer</summary>

**A. The Central Limit Theorem**: the mean of n independent draws from a distribution with finite variance is approximately normal for large n, whatever the population's shape. That is what justifies normal-based confidence intervals and t-tests on non-normal data, provided the sample is large enough for the data's skew. [Longer answer →](https://www.datasciencetrivia.com/questions/the-normal-distribution-derives-its-importance-from-which-famous-theorem)

</details>

---

Spotted a mistake? Open an issue or a pull request against [content/questions.json](../content/questions.json) for a question or its answer, or [content/choices.json](../content/choices.json) for the options.
