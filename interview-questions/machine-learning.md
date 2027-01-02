# Machine Learning interview questions and answers

<!-- Generated from content/questions.json by `npm run export:questions`. Edit the JSON, not this file. -->

69 machine learning questions with short answers, from [Data Science Trivia](https://www.datasciencetrivia.com), free flashcards for data science and machine learning interviews. Models, metrics and the tradeoffs that decide whether a model survives contact with real data.

Every question links to its page on the site, with a longer answer. To test yourself instead of reading, [flip through them as flashcards](https://www.datasciencetrivia.com/categories/machine-learning), or answer them with options to pick from: [Machine Learning Quiz](../quizzes/machine-learning-quiz.md).

[All categories](README.md)

## Topics

- [Learning paradigms](#learning-paradigms) (7)
- [Linear models, SVMs and naive Bayes](#linear-models-svms-and-naive-bayes) (7)
- [Trees and ensembles](#trees-and-ensembles) (9)
- [Overfitting, bias and variance](#overfitting-bias-and-variance) (8)
- [Regularization](#regularization) (6)
- [Classification metrics](#classification-metrics) (13)
- [Losses and regression metrics](#losses-and-regression-metrics) (7)
- [Features, data and validation](#features-data-and-validation) (12)

## Learning paradigms

Interviews often open by checking the map of the field: supervised learning learns from labeled examples, unsupervised learning finds structure such as clusters without labels, data can arrive all at once or as a stream, and causal modeling asks what would change under an intervention.

### What is unsupervised learning, and what are some examples?

> **Flashcard:** What is unsupervised learning?

Machine learning on data without labels: the algorithm finds structure in the inputs alone, through clustering, dimensionality reduction or anomaly detection. Examples include k-means, PCA, DBSCAN, hierarchical clustering, Gaussian mixture models and isolation forest.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-unsupervised-learning)

### What is supervised learning, and what are some examples?

> **Flashcard:** What is supervised learning?

Machine learning that learns from labeled data: examples paired with the correct output. Classification predicts a category and regression a number; common algorithms include linear and logistic regression, decision trees, random forests, gradient boosting, SVMs, k-nearest neighbors and neural networks.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-supervised-learning)

### What is clustering?

Clustering algorithms group objects such that similar feature points are put into the same groups (clusters).

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-clustering)

### How many centroids would a k-means algorithm with k = 3 find?

3

[Read the longer answer →](https://www.datasciencetrivia.com/questions/how-many-centroids-a-k-means-algorithm-with-k-3-would-find)

### Is KNN a clustering algorithm, and how is it different from k-means?

> **Flashcard:** Is KNN a clustering algorithm?

No. KNN (k-nearest neighbors) is a supervised algorithm for classification and regression that predicts from the labels of the k closest training points. The clustering algorithm with a k is k-means, which groups unlabeled data into k clusters.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/is-knn-a-clustering-algorithm)

### What is the difference between online and batch learning?

Batch (offline) learning trains on the whole dataset at once and must be retrained to absorb new data. Online learning updates the model incrementally as each new example, or small group of examples, arrives.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-online-and-batch-learning)

### What is the main data structure used in causal modelling?

Graphs! More specifically, directed acyclic graphs.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-main-data-structure-used-in-causal-modelling)

## Linear models, SVMs and naive Bayes

Expect to defend the simple models before the fancy ones: why logistic regression counts as a linear model and whether it needs scaled features, what a perfectly collinear column does to a regression, which kernels an SVM uses, and what makes naive Bayes naive.

### Is logistic regression a linear model, even with the sigmoid?

> **Flashcard:** Is logistic regression a linear model? Why?

Yes. It is a generalized linear model: it computes a linear score w·x + b and passes it through a sigmoid, so the log-odds are linear in the inputs and the decision boundary is a straight line or flat hyperplane.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/is-logistic-regression-a-linear-model-why)

### Is logistic regression useful for estimating continuous variables?

No. Logistic regression models a categorical, usually binary, outcome: its output is the probability, between 0 and 1, that an example is in the positive class, not an estimate of a continuous target such as a price.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/logistic-regression-is-useful-for-estimating-continuous-variables)

### Is standardization of features required before training a logistic regression?

No — rescaling a feature just rescales its coefficient, so the predictions are unchanged. It still matters in practice: gradient descent converges far faster when features share a scale, and any L1 or L2 penalty is scale-dependent, so unscaled features get penalised unevenly.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/standardization-of-features-is-required-before-training-a-logistic-regression)

### What happens to our linear regression if we have columns x, y and z, and z is the sum of x and y?

The coefficients are no longer unique: z is a linear combination of x and y (perfect multicollinearity), so XᵀX is singular and infinitely many coefficient sets give the same fit. Predictions still work; drop z or use ridge regression.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-happens-to-our-linear-regression-if-we-have-columns-x-y-z-and-z-is-a-sum-of-x-and-y)

### Is it possible to design a linear regression algorithm using a neural network?

Yes. A single output unit with no hidden layer, no activation function and a squared error loss is linear regression.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/it-is-possible-to-design-a-linear-regression-algorithm-using-a-neural-network)

### What are the types of kernels in SVM?

> **Flashcard:** Name three types of kernels in SVM.

Linear, polynomial and RBF (radial basis function), with sigmoid a fourth. A kernel computes inner products in a higher-dimensional space without ever building that space, so linear is the default for wide sparse text and RBF for low-dimensional, curved boundaries.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/name-three-types-of-kernels-in-svm)

### Why is naive Bayes 'naive'?

Because it assumes the features are independent of each other given the class, so an example's likelihood is simply the product of each feature's likelihood.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/why-is-naive-bayes-naive)

## Trees and ensembles

Tree questions check what a split ignores, such as feature scaling, and how pruning keeps a tree from memorizing the training set. Ensemble questions come down to one contrast: bagging and random forests average independent trees to cut variance, while boosting fits trees in sequence, each correcting the last, mainly to cut bias.

### How does a random forest work?

> **Flashcard:** Explain the basic concept of random forest.

An ensemble of many decision trees, each trained on a bootstrap sample of the rows and choosing each split from a random subset of features. It predicts by majority vote or by averaging the trees' outputs; it doesn't pick one best tree.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/explain-the-basic-concept-of-random-forest)

### What does "random" mean in the term random forest?

Two sources of randomness: each tree is trained on a bootstrap sample of the rows, and each split considers only a random subset of the features, drawn afresh at every split. Averaging these decorrelated trees reduces variance.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-does-random-means-in-the-random-forest-term)

### What is pruning in a decision tree?

Removing sub-nodes that do not earn their keep, so a fully grown tree stops fitting noise. Pre-pruning caps growth up front with max depth or minimum samples per leaf; post-pruning grows the tree, then collapses branches whose removal does not hurt held-out error.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-pruning-in-a-decision-tree)

### Imagine you are applying a decision-tree-based model to a numerical dataset and you run an experiment where you scale the features. Which model would give better results, the original or the scaled one?

They should give the same result because tree-based models are scale invariant.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/imagine-you-are-applying-a-decision-tree-based-model-to-a-numerical-dataset-and-you-run-a)

### What is ensemble learning?

Combining individual models together with the purpose of improving the predictive power of the model.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-ensemble-learning)

### What is bagging (bootstrap aggregating) in machine learning?

> **Flashcard:** What is bagging?

Bootstrap aggregating: train the same model on many bootstrap samples of the data, drawn with replacement, and average or vote their predictions. It mainly cuts variance, which is why it suits deep, unstable trees.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-bagging)

### What is boosting when referring to machine learning algorithms?

A family of ensemble methods that trains weak learners in sequence, each one focusing on the examples the previous ones got wrong, and combines them in a weighted vote or sum to form a strong learner. AdaBoost and gradient boosting are the best-known examples.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-boosting-when-referring-to-machine-learning-algorithms)

### What is the difference between boosting and bagging?

Bagging trains models independently on bootstrap samples and averages or votes their predictions, which mainly reduces variance. Boosting trains weak learners one after another, each focusing on the errors of the ensemble so far, and combines them in a weighted sum, which mainly reduces bias.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-boosting-and-bagging)

### How is random forest different from gradient boosting algorithm?

The fundamental difference is, random forest uses bagging technique to make predictions. GBM uses boosting techniques to make predictions.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/how-is-random-forest-different-from-gradient-boosting-algorithm)

## Overfitting, bias and variance

Almost every machine learning interview reaches the bias-variance tradeoff. These cards cover how to spot overfitting and underfitting, what high bias and high variance mean, and which way model complexity and feature selection push each one.

### What is the bias-variance tradeoff?

The tension between underfitting and overfitting. Expected squared error splits into bias² (a model too simple for the truth), variance (sensitivity to the training sample) and irreducible noise. More complexity lowers bias and raises variance, so you tune it to minimize the sum.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-bias-variance-tradeoff)

### What is overfitting?

When a model performs very well on its training set but poorly on new data, such as a test set, because it has fit the noise and quirks of the training data instead of only the underlying pattern.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-overfitting)

### What is it called when a model fits the training data too closely?

> **Flashcard:** Creating a model that matches the training data so closely that the model fails to make correct predictions on new data.

Overfitting: the model has memorised noise particular to the training set, so training error keeps falling while validation error turns back up. The fixes matter as much as the name: more data, regularization, early stopping, a simpler model, and cross-validation to detect it.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/creating-a-model-that-matches-the-training-data-so-closely-that-the-model-fails-to-make)

### What is underfitting in machine learning?

> **Flashcard:** Producing a model with poor predictive ability because the model hasn't captured the complexity of the training data.

Underfitting: high bias, a model too simple for the signal, so training and validation error are both high and close to each other. Add capacity or better features, weaken the regularization, or train longer. More data will not rescue a model that cannot fit what it already has.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/producing-a-model-with-poor-predictive-ability-because-the-model-hasnt-captured-the)

### What is variance in the context of machine learning?

Variance is the error that comes from a model's sensitivity to small fluctuations in the training set: trained on a different sample, a high-variance model makes noticeably different predictions. High variance can cause an algorithm to model the random noise in the training data, which is overfitting.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-variance-in-the-context-of-machine-learning)

### High bias can cause an algorithm to underfit? True or False?

True.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/high-bias-can-cause-an-algorithm-to-underfit-true-or-false)

### High variance can cause an algorithm to overfit. True or False?

True.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/high-variance-can-cause-an-algorithm-to-overfit-true-of-false)

### Does feature selection tend to increase overfitting?

No. It actually could help to reduce overfitting.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/does-feature-selection-tends-to-increase-overfitting)

## Regularization

Regularization questions are mostly about L1 versus L2: which penalty is lasso and which is ridge, why only L1 drives weights to exactly zero and so selects features, how elastic net combines the two, and why none of it helps a model that underfits. Early stopping, which regularizes without a penalty term, is here too.

### What is the process of adding tuning parameters to a model to induce smoothness in order to prevent overfitting?

Regularization: a penalty on parameter size added to the loss, so the fit stays smooth rather than chasing every training point. L1 (lasso) zeroes weights outright and selects features, L2 (ridge) shrinks them all. Its strength is tuned on validation data, never training loss.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-process-of-adding-tuning-parameters-to-a-model-to-induce-smoothness-in-order)

### What is the difference between L1 (Lasso) and L2 (Ridge) regularization?

L1 (lasso) adds the sum of the weights' absolute values to the loss and drives some weights exactly to zero. L2 (ridge, also called weight decay) adds the sum of their squares and shrinks every weight without zeroing any.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-l1-lasso-and-l2-ridge-regularization)

### Can L1 (Lasso) regularization be used for feature selection, and how?

> **Flashcard:** Can we use L1 regularization for feature selection?

Yes. The L1 penalty drives the coefficients of weak features to exactly zero, so fitting a Lasso and keeping the features with non-zero coefficients selects a subset of them. Stronger regularization keeps fewer features.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/can-we-use-l1-regularization-for-feature-selection)

### What is Elastic net regularization?

A regularization that adds both the L1 (lasso) and L2 (ridge) penalties to the loss, so one linear model gets both: L1 sets some weights to zero and L2 keeps that selection stable when features are correlated.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-elastic-net-regularization)

### Which regularization would you use if your model is underfitting?

None: regularization fights overfitting, and adding it to an underfitting model makes things worse. If the model is already regularized, weaken or remove it, and add capacity or better features.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/which-regularization-would-you-use-if-your-model-is-underfitting)

### What is early stopping?

A method for regularization that involves ending model training before training loss finishes decreasing. In early stopping, you end model training when the loss on a validation dataset starts to increase.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-early-stopping)

## Classification metrics

Start from the confusion matrix and the rest follows: precision, recall and F1 trade false positives against false negatives, ROC and precision-recall curves sweep the decision threshold, and log loss, the Brier score and calibration curves judge the predicted probabilities. Cohen's kappa and the Matthews correlation coefficient score 0 for a classifier no better than chance, so a skewed class balance flatters them less than accuracy.

### What is a confusion matrix?

A table that shows how a classifier's predicted classes compare with the actual classes. For binary classification it is a 2x2 grid of true positives, false positives, true negatives and false negatives; with k classes it is a k × k grid with correct predictions on the diagonal.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-confusion-matrix)

### Should a confusion matrix be used for supervised or unsupervised learning problems?

Supervised, specifically classification: it compares predicted classes with true labels.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/confusion-matrix-should-be-used-for-supervised-or-unsupervised-learning-problems)

### Accuracy, Precision, Recall, F1 score, ... are metrics to evaluate which types of models?

Classification models.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/accuracy-precision-recall-f1-score-are-metrics-to-evaluate-which-types-of-models)

### What is the difference between precision and recall?

Precision is the share of predicted positives that are correct, TP / (TP + FP). Recall is the share of actual positives the model finds, TP / (TP + FN).

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-precision-and-recall)

### What is the F1 score, and how do you calculate and interpret it?

> **Flashcard:** What is the F1 score?

The harmonic mean of precision and recall: F1 = 2 · precision · recall / (precision + recall). It runs from 0 to 1, where 1 is best, and accuracy plays no part in it.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-f1-score)

### What is the difference between sensitivity and specificity?

Sensitivity is the share of actual positives a test catches, TP / (TP + FN), the same as recall. Specificity is the share of actual negatives it correctly clears, TN / (TN + FP). Moving the decision threshold trades one for the other.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-sensitivity-and-specificity)

### What is a ROC curve, and how do you interpret the AUC?

> **Flashcard:** Which graph plots the true positive rate against the false positive rate at various classification thresholds?

ROC curve.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/graphical-representation-of-the-contrast-between-true-positives-and-false-positives-rates)

### What is a precision-recall curve, and when is it better than ROC?

> **Flashcard:** What is the precision-recall curve?

A plot of precision (y-axis) against recall (x-axis) across classification thresholds, one point per threshold. Its area, usually reported as average precision, summarizes it, and it shows more than a ROC curve when positives are rare.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-precision-recall-curve)

### What is log loss (cross-entropy loss)?

> **Flashcard:** What is log loss?

The average negative log of the probability the model gave to the true class: −(1/N) Σ \[yᵢ log pᵢ + (1 − yᵢ) log(1 − pᵢ)\] for binary labels. It rewards confident correct predictions and punishes confident wrong ones heavily.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-log-loss)

### What is the Brier score?

The mean squared difference between predicted probabilities and actual outcomes coded as 0 or 1: (1/N) Σ (pᵢ − yᵢ)². Lower is better: 0 is perfect, and always predicting 0.5 scores 0.25.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-brier-score)

### What is a calibration curve in machine learning?

> **Flashcard:** What does it mean for a classifier to be well calibrated?

Its predicted probabilities match observed frequencies: of all the cases it scores 0.8, about 80% turn out positive. A calibration curve, or reliability diagram, plots the observed positive rate against the predicted probability; a calibrated model follows the diagonal.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-does-it-mean-for-a-classifier-to-be-well-calibrated)

### What is Cohen's kappa?

A measure of agreement between two raters, or between a classifier and the truth, that corrects for agreement expected by chance: κ = (p\_o − p\_e) / (1 − p\_e). A value of 1 is perfect agreement and 0 is what chance alone would give.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-cohens-kappa)

### What is the Matthews correlation coefficient?

A single score for a binary classifier that uses all four cells of the confusion matrix: MCC = (TP·TN − FP·FN) / √((TP+FP)(TP+FN)(TN+FP)(TN+FN)). It runs from −1 to 1, with 0 for random guessing, and stays honest on imbalanced data.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-matthews-correlation-coefficient)

## Losses and regression metrics

Regression models are scored with errors like MSE, MAE and R-squared, or with percentage errors such as MAPE and WAPE when series differ in scale. The loss you train on can differ from the metric you report: Huber loss resists outliers, pinball loss predicts a quantile, and hinge loss trains support vector machines. NDCG scores a ranked list.

### Mean Squared Error, Root Mean Squared Error, Mean Absolute Error, R-squared are metrics for evaluation which type of models?

Regression models.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/mean-squared-error-root-mean-squared-error-mean-absolute-error-r-squared-are-metrics-for)

### What is MAPE?

Mean absolute percentage error: the average of \|actual − forecast\| / \|actual\|, as a percentage. It is easy to explain, but it is undefined when an actual value is 0, explodes near 0, and caps an under-forecast's error at 100% while an over-forecast's has no limit, so it favors low forecasts.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-mape)

### What is WAPE?

Weighted absolute percentage error: total absolute error divided by total actual volume, Σ\|actual − forecast\| / Σ\|actual\|. Unlike MAPE it doesn't blow up on small or zero actuals, because each error counts in proportion to volume.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-wape)

### What is Huber loss?

A regression loss that is squared for small errors and linear for large ones, with a threshold δ between the two. It behaves like squared error near zero and like absolute error for outliers, so a few extreme points can't dominate the fit.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-huber-loss)

### What is pinball loss (quantile loss)?

> **Flashcard:** What is pinball loss?

The loss used to predict a quantile instead of a mean: for quantile τ, an under-prediction costs τ × error and an over-prediction costs (1 − τ) × error. Minimizing it with τ = 0.9 gives a forecast that actual values fall below 90% of the time.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-pinball-loss)

### What is hinge loss?

The loss behind support vector machines: max(0, 1 − y·f(x)) with labels y = ±1 and raw score f(x). It is zero for points on the correct side of the margin and grows linearly as a point moves into the margin or past the boundary.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-hinge-loss)

### What is NDCG?

Normalized discounted cumulative gain, a ranking metric: add up each result's relevance, discounted by the log of its position, then divide by the same sum for the ideal ordering. It runs from 0 to 1 and rewards putting the most relevant items at the top.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-ndcg)

## Features, data and validation

A model only sees what its features give it. These cards cover encoding categorical values (one-hot, count and target encoding), bucketing, dense versus sparse features, turning text into features with bag of words and TF-IDF, rebalancing classes, and the leakage traps in building a vocabulary and cross-validating a time series.

### What is one hot encoding?

Encoding a categorical feature as one binary column per category: each row gets a 1 in the column for its own category and 0 in all the others, so every encoded vector is sparse with exactly one 1.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-one-hot-encoding)

### What is count encoding?

Count encoding replaces each categorical value with the number of times it appears in the training data.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-count-encoding)

### What is target encoding?

Target encoding replaces a categorical value with the average value of the target for that value of the feature.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-target-encoding)

### What is bucketing in machine learning?

> **Flashcard:** Explain what bucketing is.

Converting a (usually continuous) feature into multiple binary features called buckets or bins, typically based on value range.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/explain-what-is-bucketing)

### What is the difference between dense and sparse features in ML?

> **Flashcard:** What is the difference between a dense and a sparse feature?

A dense feature has a meaningful, mostly non-zero value in almost every row, like age or an embedding. A sparse feature is zero or missing in most rows, like a one-hot encoded category or a bag-of-words count.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-a-dense-and-a-sparse-feature)

### What is bag of words?

Bag of Words is a representation of text that describes the occurrence of words within a document.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-bag-of-words)

### What is TF-IDF?

TF-IDF weights a word in a document by its term frequency (how often it appears there) times its inverse document frequency, log(N / df), which is high for words few documents contain. Words frequent in one document but rare across the corpus score highest.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-tf-idf)

### When building your vocabulary, is it OK to use the tokens from the entire dataset to shrink your out-of-vocabulary list?

No. Build the vocabulary from the training split only (or from an external corpus, such as a pretrained model's vocabulary); tokens seen only in validation or test data map to UNK, or are split into known subword pieces by a subword tokenizer.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/when-building-your-vocabulary-set-its-ok-to-use-the-tokens-from-the-entire-dataset-to)

### What is downsampling in the context of class-imbalanced dataset?

Training on a disproportionately low percentage of over-represented class examples in order to improve model training on under-represented classes.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-downsampling-in-the-context-of-class-imbalanced-dataset)

### What is data leakage in machine learning, and how do you prevent it?

> **Flashcard:** What is data leakage?

Data leakage is when a model learns from information it won't have at prediction time, such as a feature that is only known after the outcome or statistics computed on the test set. It makes validation scores look better than the model really is.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-data-leakage)

### What is a time series?

A time series is a set of observations ordered in time usually collected at regular intervals.

[Read the longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-time-series)

### Can you use k-fold cross-validation on time series data?

> **Flashcard:** Would you use k-fold cross validation on time series data? Explain.

Not standard k-fold: time series rows are ordered and autocorrelated, so its folds train on the future to predict the past. Use time-ordered splits instead, such as walk-forward validation (scikit-learn's TimeSeriesSplit).

[Read the longer answer →](https://www.datasciencetrivia.com/questions/would-you-use-k-fold-cross-validation-on-time-series-data-explain)

---

Spotted a mistake or have a question to add? Open an issue or a pull request against [content/questions.json](../content/questions.json).
