# Data Science Quiz: 168 multiple-choice questions with answers

<!-- Generated from content/questions.json and content/choices.json by `npm run export:questions`. Edit the JSON, not this file. -->

All 168 multiple-choice questions of the Data Science Quiz from [Data Science Trivia](https://www.datasciencetrivia.com), each with the answer explained. Machine learning and statistics, mixed the way interviews mix them.

[Take the quiz on the site](https://www.datasciencetrivia.com/quiz/data-science) to be scored: ten questions a round, free, no sign-up.

[All quizzes](README.md)

## Topics

**Machine Learning**

- [Learning paradigms](#learning-paradigms) (7)
- [Linear models, SVMs and naive Bayes](#linear-models-svms-and-naive-bayes) (7)
- [Trees and ensembles](#trees-and-ensembles) (9)
- [Overfitting, bias and variance](#overfitting-bias-and-variance) (8)
- [Regularization](#regularization) (6)
- [Classification metrics](#classification-metrics) (13)
- [Losses and regression metrics](#losses-and-regression-metrics) (7)
- [Features, data and validation](#features-data-and-validation) (12)

**Statistics**

- [Describing data](#describing-data) (11)
- [Probability and distributions](#probability-and-distributions) (13)
- [Probability puzzles](#probability-puzzles) (12)
- [Hypothesis testing](#hypothesis-testing) (17)
- [Correlation](#correlation) (20)
- [Experiments, bias and causal inference](#experiments-bias-and-causal-inference) (9)
- [Regression and time series](#regression-and-time-series) (7)
- [Model errors and metrics](#model-errors-and-metrics) (5)
- [PCA, clustering and divergences](#pca-clustering-and-divergences) (5)

## Learning paradigms

### 1. What is unsupervised learning?

- A. Finding structure in data that has no labels
- B. Learning from examples paired with the correct output
- C. Training a model without a validation set
- D. Learning from rewards for actions in an environment

<details>
<summary>Answer</summary>

**A. Finding structure in data that has no labels.** Machine learning on data without labels: the algorithm finds structure in the inputs alone, through clustering, dimensionality reduction or anomaly detection. Examples include k-means, PCA, DBSCAN, hierarchical clustering, Gaussian mixture models and isolation forest. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-unsupervised-learning)

</details>

### 2. What is supervised learning?

- A. Finding structure, such as clusters, in data that has no labels at all
- B. Training a model on its own earlier predictions
- C. Learning from examples labeled with the correct output
- D. Learning by trial and error, guided by rewards and penalties

<details>
<summary>Answer</summary>

**C. Learning from examples labeled with the correct output.** Machine learning that learns from labeled data: examples paired with the correct output. Classification predicts a category and regression a number; common algorithms include linear and logistic regression, decision trees, random forests, gradient boosting, SVMs, k-nearest neighbors and neural networks. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-supervised-learning)

</details>

### 3. What is clustering?

- A. Reducing the number of features while keeping the signal
- B. Grouping similar points without using labels
- C. Predicting a category for new points from labeled examples
- D. Ranking items by their relevance to a search query

<details>
<summary>Answer</summary>

**B. Grouping similar points without using labels.** Clustering algorithms group objects such that similar feature points are put into the same groups (clusters). [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-clustering)

</details>

### 4. How many centroids would a k-means algorithm with k = 3 find?

- A. One per data point
- B. 3
- C. 9
- D. 2

<details>
<summary>Answer</summary>

**B. 3.** [Longer answer →](https://www.datasciencetrivia.com/questions/how-many-centroids-a-k-means-algorithm-with-k-3-would-find)

</details>

### 5. Is KNN a clustering algorithm?

- A. No: it is supervised and predicts from labeled neighbors
- B. No: it is a method for reducing the number of dimensions
- C. Yes: KNN is simply another name for the k-means algorithm
- D. Yes: it repeatedly assigns each point to the nearest of k cluster centers

<details>
<summary>Answer</summary>

**A. No: it is supervised and predicts from labeled neighbors.** No. KNN (k-nearest neighbors) is a supervised algorithm for classification and regression that predicts from the labels of the k closest training points. The clustering algorithm with a k is k-means, which groups unlabeled data into k clusters. [Longer answer →](https://www.datasciencetrivia.com/questions/is-knn-a-clustering-algorithm)

</details>

### 6. What is the difference between online and batch learning?

- A. Batch needs labeled data; online learns from unlabeled data
- B. Batch trains in the cloud; online trains on the user's own device
- C. Batch trains on all data at once; online updates as data arrives
- D. Batch trains on GPUs in parallel; online trains on a single CPU

<details>
<summary>Answer</summary>

**C. Batch trains on all data at once; online updates as data arrives.** Batch (offline) learning trains on the whole dataset at once and must be retrained to absorb new data. Online learning updates the model incrementally as each new example, or small group of examples, arrives. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-online-and-batch-learning)

</details>

### 7. What is the main data structure used in causal modelling?

- A. Markov chains
- B. Correlation matrices
- C. Decision trees
- D. Directed acyclic graphs

<details>
<summary>Answer</summary>

**D. Directed acyclic graphs.** Graphs! More specifically, directed acyclic graphs. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-main-data-structure-used-in-causal-modelling)

</details>

## Linear models, SVMs and naive Bayes

### 8. Is logistic regression a linear model? Why?

- A. No: the sigmoid makes the decision boundary curved
- B. Yes: the log-odds are linear in the inputs
- C. No: it outputs probabilities, not numbers
- D. Yes: it fits a straight line to the 0 and 1 labels

<details>
<summary>Answer</summary>

**B. Yes: the log-odds are linear in the inputs.** Yes. It is a generalized linear model: it computes a linear score w·x + b and passes it through a sigmoid, so the log-odds are linear in the inputs and the decision boundary is a straight line or flat hyperplane. [Longer answer →](https://www.datasciencetrivia.com/questions/is-logistic-regression-a-linear-model-why)

</details>

### 9. Is logistic regression useful for estimating continuous variables?

- A. No: its target is a category, not a number
- B. No: it only accepts categorical input features
- C. Yes, once the target variable has been standardized
- D. Yes: its output can be any real number, like linear regression's

<details>
<summary>Answer</summary>

**A. No: its target is a category, not a number.** No. Logistic regression models a categorical, usually binary, outcome: its output is the probability, between 0 and 1, that an example is in the positive class, not an estimate of a continuous target such as a price. [Longer answer →](https://www.datasciencetrivia.com/questions/logistic-regression-is-useful-for-estimating-continuous-variables)

</details>

### 10. Is standardization of features required before training a logistic regression?

- A. No, but it speeds up convergence and keeps penalties even
- B. Yes: the model fails on unscaled features
- C. No, and it never changes anything
- D. Yes: the sigmoid only accepts inputs between 0 and 1

<details>
<summary>Answer</summary>

**A. No, but it speeds up convergence and keeps penalties even.** No — rescaling a feature just rescales its coefficient, so the predictions are unchanged. It still matters in practice: gradient descent converges far faster when features share a scale, and any L1 or L2 penalty is scale-dependent, so unscaled features get penalised unevenly. [Longer answer →](https://www.datasciencetrivia.com/questions/standardization-of-features-is-required-before-training-a-logistic-regression)

</details>

### 11. What happens to our linear regression if we have columns x, y and z, and z is the sum of x and y?

- A. Nothing: least squares still finds one unique solution
- B. The coefficients are no longer unique
- C. The predictions become biased
- D. The model overfits because z leaks the target

<details>
<summary>Answer</summary>

**B. The coefficients are no longer unique.** The coefficients are no longer unique: z is a linear combination of x and y (perfect multicollinearity), so XᵀX is singular and infinitely many coefficient sets give the same fit. Predictions still work; drop z or use ridge regression. [Longer answer →](https://www.datasciencetrivia.com/questions/what-happens-to-our-linear-regression-if-we-have-columns-x-y-z-and-z-is-a-sum-of-x-and-y)

</details>

### 12. Is it possible to design a linear regression algorithm using a neural network?

- A. Yes: a single neuron with no activation function
- B. No: a network always needs a nonlinear activation
- C. Yes, but only if the network has at least one hidden layer with ReLU
- D. No: neural networks can only solve classification problems

<details>
<summary>Answer</summary>

**A. Yes: a single neuron with no activation function.** Yes. [Longer answer →](https://www.datasciencetrivia.com/questions/it-is-possible-to-design-a-linear-regression-algorithm-using-a-neural-network)

</details>

### 13. Name three types of kernels in SVM.

- A. Euclidean, Manhattan and cosine
- B. Gini, entropy and log loss
- C. ReLU, softmax and GELU
- D. Linear, polynomial and RBF

<details>
<summary>Answer</summary>

**D. Linear, polynomial and RBF.** Linear, polynomial and RBF (radial basis function), with sigmoid a fourth. A kernel computes inner products in a higher-dimensional space without ever building that space, so linear is the default for wide sparse text and RBF for low-dimensional, curved boundaries. [Longer answer →](https://www.datasciencetrivia.com/questions/name-three-types-of-kernels-in-svm)

</details>

### 14. Why is naive Bayes 'naive'?

- A. It assumes features are independent given the class
- B. It can only handle binary features
- C. It assumes every class is equally likely before seeing the data
- D. It ignores the prior probabilities of the classes entirely

<details>
<summary>Answer</summary>

**A. It assumes features are independent given the class.** Because it assumes the features are independent of each other given the class, so an example's likelihood is simply the product of each feature's likelihood. [Longer answer →](https://www.datasciencetrivia.com/questions/why-is-naive-bayes-naive)

</details>

## Trees and ensembles

### 15. Explain the basic concept of random forest.

- A. One deep tree grown on randomly shuffled data
- B. Many trees, each on a bootstrap sample with random features, voting
- C. Trees trained one after another, each fixing the previous one's errors
- D. A single tree whose features and split thresholds are picked at random

<details>
<summary>Answer</summary>

**B. Many trees, each on a bootstrap sample with random features, voting.** An ensemble of many decision trees, each trained on a bootstrap sample of the rows and choosing each split from a random subset of features. It predicts by majority vote or by averaging the trees' outputs; it doesn't pick one best tree. [Longer answer →](https://www.datasciencetrivia.com/questions/explain-the-basic-concept-of-random-forest)

</details>

### 16. What does "random" mean in the term random forest?

- A. Random rows per tree and random features per split
- B. Randomly initialized weights for every tree
- C. A randomly chosen depth for every tree in the forest
- D. A prediction picked at random from one of the trees in the forest

<details>
<summary>Answer</summary>

**A. Random rows per tree and random features per split.** Two sources of randomness: each tree is trained on a bootstrap sample of the rows, and each split considers only a random subset of the features, drawn afresh at every split. Averaging these decorrelated trees reduces variance. [Longer answer →](https://www.datasciencetrivia.com/questions/what-does-random-means-in-the-random-forest-term)

</details>

### 17. What is pruning in a decision tree?

- A. Cutting back branches that add little predictive power
- B. Choosing the best feature and threshold for each new split
- C. Averaging the predictions of many trees
- D. Growing the tree until every leaf holds examples of a single class only

<details>
<summary>Answer</summary>

**A. Cutting back branches that add little predictive power.** Removing sub-nodes that do not earn their keep, so a fully grown tree stops fitting noise. Pre-pruning caps growth up front with max depth or minimum samples per leaf; post-pruning grows the tree, then collapses branches whose removal does not hurt held-out error. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-pruning-in-a-decision-tree)

</details>

### 18. Imagine you are applying a decision-tree-based model to a numerical dataset and you run an experiment where you scale the features. Which model would give better results, the original or the scaled one?

- A. The scaled one, but only for deep trees
- B. Neither: tree splits don't depend on feature scale
- C. The scaled one: its splits are more balanced
- D. The original, because scaling loses information

<details>
<summary>Answer</summary>

**B. Neither: tree splits don't depend on feature scale.** They should give the same result because tree-based models are scale invariant. [Longer answer →](https://www.datasciencetrivia.com/questions/imagine-you-are-applying-a-decision-tree-based-model-to-a-numerical-dataset-and-you-run-a)

</details>

### 19. What is ensemble learning?

- A. Training one model on several datasets, one after another
- B. Combining several models into one better predictor
- C. Tuning a single model's hyperparameters by grid search
- D. Keeping only the single best model found by cross-validation and tuning

<details>
<summary>Answer</summary>

**B. Combining several models into one better predictor.** Combining individual models together with the purpose of improving the predictive power of the model. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-ensemble-learning)

</details>

### 20. What is bagging?

- A. Training models on bootstrap samples and averaging them
- B. Grouping the values of a continuous feature into a few bins
- C. Stacking different model types under a trained meta-model
- D. Training weak learners in sequence, each on the previous one's errors

<details>
<summary>Answer</summary>

**A. Training models on bootstrap samples and averaging them.** Bootstrap aggregating: train the same model on many bootstrap samples of the data, drawn with replacement, and average or vote their predictions. It mainly cuts variance, which is why it suits deep, unstable trees. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-bagging)

</details>

### 21. What is boosting when referring to machine learning algorithms?

- A. Training models independently on bootstrap samples, then averaging them
- B. Duplicating minority-class examples until the classes are balanced
- C. Raising the learning rate each time the training loss stops falling
- D. Training weak learners in turn, each fixing the last one's errors

<details>
<summary>Answer</summary>

**D. Training weak learners in turn, each fixing the last one's errors.** A family of ensemble methods that trains weak learners in sequence, each one focusing on the examples the previous ones got wrong, and combines them in a weighted vote or sum to form a strong learner. AdaBoost and gradient boosting are the best-known examples. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-boosting-when-referring-to-machine-learning-algorithms)

</details>

### 22. What is the difference between boosting and bagging?

- A. Bagging uses trees; boosting uses linear models
- B. Bagging: sequential, cuts bias. Boosting: parallel, cuts variance
- C. Bagging: parallel, cuts variance. Boosting: sequential, cuts bias
- D. Bagging samples features; boosting samples rows

<details>
<summary>Answer</summary>

**C. Bagging: parallel, cuts variance. Boosting: sequential, cuts bias.** Bagging trains models independently on bootstrap samples and averages or votes their predictions, which mainly reduces variance. Boosting trains weak learners one after another, each focusing on the errors of the ensemble so far, and combines them in a weighted sum, which mainly reduces bias. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-boosting-and-bagging)

</details>

### 23. How is random forest different from gradient boosting algorithm?

- A. Random forest bags independent trees; boosting builds them in sequence
- B. Random forest builds trees in sequence; boosting bags them
- C. Random forest is for regression; boosting is for classification
- D. Random forest uses linear models; boosting uses trees

<details>
<summary>Answer</summary>

**A. Random forest bags independent trees; boosting builds them in sequence.** The fundamental difference is, random forest uses bagging technique to make predictions. GBM uses boosting techniques to make predictions. [Longer answer →](https://www.datasciencetrivia.com/questions/how-is-random-forest-different-from-gradient-boosting-algorithm)

</details>

## Overfitting, bias and variance

### 24. What is the bias-variance tradeoff?

- A. Raising a model's precision always lowers its recall
- B. More training data lowers bias but raises variance, so you cap the data
- C. A model that predicts faster is always a less accurate one
- D. Lowering a model's bias tends to raise its variance

<details>
<summary>Answer</summary>

**D. Lowering a model's bias tends to raise its variance.** The tension between underfitting and overfitting. Expected squared error splits into bias² (a model too simple for the truth), variance (sensitivity to the training sample) and irreducible noise. More complexity lowers bias and raises variance, so you tune it to minimize the sum. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-bias-variance-tradeoff)

</details>

### 25. What is overfitting?

- A. Strong on new data, weak on training data
- B. Strong on training data, weak on new data: the model fit the noise
- C. Training stopped before the loss had converged
- D. Weak on training and new data alike: the model is too simple

<details>
<summary>Answer</summary>

**B. Strong on training data, weak on new data: the model fit the noise.** When a model performs very well on its training set but poorly on new data, such as a test set, because it has fit the noise and quirks of the training data instead of only the underlying pattern. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-overfitting)

</details>

### 26. Creating a model that matches the training data so closely that the model fails to make correct predictions on new data.

- A. Data drift
- B. Underfitting
- C. Overfitting
- D. Regularization

<details>
<summary>Answer</summary>

**C. Overfitting.** Overfitting: the model has memorised noise particular to the training set, so training error keeps falling while validation error turns back up. The fixes matter as much as the name: more data, regularization, early stopping, a simpler model, and cross-validation to detect it. [Longer answer →](https://www.datasciencetrivia.com/questions/creating-a-model-that-matches-the-training-data-so-closely-that-the-model-fails-to-make)

</details>

### 27. Producing a model with poor predictive ability because the model hasn't captured the complexity of the training data.

- A. Data leakage
- B. High variance
- C. Underfitting
- D. Overfitting

<details>
<summary>Answer</summary>

**C. Underfitting.** Underfitting: high bias, a model too simple for the signal, so training and validation error are both high and close to each other. Add capacity or better features, weaken the regularization, or train longer. More data will not rescue a model that cannot fit what it already has. [Longer answer →](https://www.datasciencetrivia.com/questions/producing-a-model-with-poor-predictive-ability-because-the-model-hasnt-captured-the)

</details>

### 28. What is variance in the context of machine learning?

- A. Error from a model that is too simple to capture the real pattern
- B. The share of a model's predictions that are wrong
- C. Noise in the data that no model can remove
- D. Error from sensitivity to small changes in the training set

<details>
<summary>Answer</summary>

**D. Error from sensitivity to small changes in the training set.** Variance is the error that comes from a model's sensitivity to small fluctuations in the training set: trained on a different sample, a high-variance model makes noticeably different predictions. High variance can cause an algorithm to model the random noise in the training data, which is overfitting. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-variance-in-the-context-of-machine-learning)

</details>

### 29. High bias can cause an algorithm to underfit? True or False?

- A. True
- B. False

<details>
<summary>Answer</summary>

**A. True.** [Longer answer →](https://www.datasciencetrivia.com/questions/high-bias-can-cause-an-algorithm-to-underfit-true-or-false)

</details>

### 30. High variance can cause an algorithm to overfit. True or False?

- A. True
- B. False

<details>
<summary>Answer</summary>

**A. True.** [Longer answer →](https://www.datasciencetrivia.com/questions/high-variance-can-cause-an-algorithm-to-overfit-true-of-false)

</details>

### 31. Does feature selection tend to increase overfitting?

- A. Yes: the model memorizes the features that are kept
- B. It has no effect on overfitting either way
- C. Yes: removing features always adds variance
- D. No: fewer features usually reduce overfitting

<details>
<summary>Answer</summary>

**D. No: fewer features usually reduce overfitting.** No. It actually could help to reduce overfitting. [Longer answer →](https://www.datasciencetrivia.com/questions/does-feature-selection-tends-to-increase-overfitting)

</details>

## Regularization

### 32. What is the process of adding tuning parameters to a model to induce smoothness in order to prevent overfitting?

- A. Gradient clipping
- B. Cross-validation
- C. Regularization
- D. Normalization

<details>
<summary>Answer</summary>

**C. Regularization.** Regularization: a penalty on parameter size added to the loss, so the fit stays smooth rather than chasing every training point. L1 (lasso) zeroes weights outright and selects features, L2 (ridge) shrinks them all. Its strength is tuned on validation data, never training loss. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-process-of-adding-tuning-parameters-to-a-model-to-induce-smoothness-in-order)

</details>

### 33. What is the difference between L1 (Lasso) and L2 (Ridge) regularization?

- A. L1 is for classification; L2 is for regression
- B. L1 penalizes squared weights and zeroes some; L2 penalizes absolutes
- C. L1 applies to the bias term; L2 applies to the weights
- D. L1 penalizes absolute weights and zeroes some; L2 penalizes squares

<details>
<summary>Answer</summary>

**D. L1 penalizes absolute weights and zeroes some; L2 penalizes squares.** L1 (lasso) adds the sum of the weights' absolute values to the loss and drives some weights exactly to zero. L2 (ridge, also called weight decay) adds the sum of their squares and shrinks every weight without zeroing any. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-l1-lasso-and-l2-ridge-regularization)

</details>

### 34. Can we use L1 regularization for feature selection?

- A. Yes: it drives weak features' coefficients to exactly zero
- B. No: it only works for neural networks
- C. Yes: it ranks features by correlation with the target
- D. No: it only shrinks coefficients toward zero

<details>
<summary>Answer</summary>

**A. Yes: it drives weak features' coefficients to exactly zero.** Yes. The L1 penalty drives the coefficients of weak features to exactly zero, so fitting a Lasso and keeping the features with non-zero coefficients selects a subset of them. Stronger regularization keeps fewer features. [Longer answer →](https://www.datasciencetrivia.com/questions/can-we-use-l1-regularization-for-feature-selection)

</details>

### 35. What is Elastic net regularization?

- A. A penalty that combines L1 (lasso) and L2 (ridge)
- B. A penalty on the count of non-zero weights
- C. Dropout combined with early stopping
- D. L2 with a different strength for each layer

<details>
<summary>Answer</summary>

**A. A penalty that combines L1 (lasso) and L2 (ridge).** A regularization that adds both the L1 (lasso) and L2 (ridge) penalties to the loss, so one linear model gets both: L1 sets some weights to zero and L2 keeps that selection stable when features are correlated. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-elastic-net-regularization)

</details>

### 36. Which regularization would you use if your model is underfitting?

- A. L2, to shrink the weights toward zero
- B. None: it would make underfitting worse
- C. L1, to zero out the features that add noise
- D. Dropout, to add noise during training

<details>
<summary>Answer</summary>

**B. None: it would make underfitting worse.** None: regularization fights overfitting, and adding it to an underfitting model makes things worse. If the model is already regularized, weaken or remove it, and add capacity or better features. [Longer answer →](https://www.datasciencetrivia.com/questions/which-regularization-would-you-use-if-your-model-is-underfitting)

</details>

### 37. What is early stopping?

- A. Ending training when validation loss starts to rise
- B. Cutting the learning rate when validation loss plateaus
- C. Ending training once training loss reaches zero
- D. Halting a hyperparameter search after a time budget

<details>
<summary>Answer</summary>

**A. Ending training when validation loss starts to rise.** A method for regularization that involves ending model training before training loss finishes decreasing. In early stopping, you end model training when the loss on a validation dataset starts to increase. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-early-stopping)

</details>

## Classification metrics

### 38. What is a confusion matrix?

- A. A plot of recall against false positive rate
- B. A matrix of correlations between the features
- C. A table of predicted classes against actual classes
- D. A table of feature importances for each class

<details>
<summary>Answer</summary>

**C. A table of predicted classes against actual classes.** A table that shows how a classifier's predicted classes compare with the actual classes. For binary classification it is a 2x2 grid of true positives, false positives, true negatives and false negatives; with k classes it is a k × k grid with correct predictions on the diagonal. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-confusion-matrix)

</details>

### 39. Should a confusion matrix be used for supervised or unsupervised learning problems?

- A. Both: it needs no labels
- B. Unsupervised: it shows how clusters overlap
- C. Supervised: it compares predictions with true labels
- D. Reinforcement learning: it tallies rewards per action

<details>
<summary>Answer</summary>

**C. Supervised: it compares predictions with true labels.** Supervised, specifically classification: it compares predicted classes with true labels. [Longer answer →](https://www.datasciencetrivia.com/questions/confusion-matrix-should-be-used-for-supervised-or-unsupervised-learning-problems)

</details>

### 40. Accuracy, Precision, Recall, F1 score, ... are metrics to evaluate which types of models?

- A. Forecasting models
- B. Clustering models
- C. Regression models
- D. Classification models

<details>
<summary>Answer</summary>

**D. Classification models.** [Longer answer →](https://www.datasciencetrivia.com/questions/accuracy-precision-recall-f1-score-are-metrics-to-evaluate-which-types-of-models)

</details>

### 41. What is the difference between precision and recall?

- A. Precision: TP / (TP + FP). Recall: TP / (TP + FN)
- B. Precision: TP / (TP + FN). Recall: TP / (TP + FP)
- C. Precision: (TP + TN) / all. Recall: TP / (TP + FP)
- D. Precision: TN / (TN + FP). Recall: TP / (TP + FN)

<details>
<summary>Answer</summary>

**A. Precision: TP / (TP + FP). Recall: TP / (TP + FN).** Precision is the share of predicted positives that are correct, TP / (TP + FP). Recall is the share of actual positives the model finds, TP / (TP + FN). [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-precision-and-recall)

</details>

### 42. What is the F1 score?

- A. The area under the ROC curve
- B. The arithmetic mean of precision and recall
- C. The harmonic mean of precision and recall
- D. The share of all predictions that are correct

<details>
<summary>Answer</summary>

**C. The harmonic mean of precision and recall.** The harmonic mean of precision and recall: F1 = 2 · precision · recall / (precision + recall). It runs from 0 to 1, where 1 is best, and accuracy plays no part in it. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-f1-score)

</details>

### 43. What is the difference between sensitivity and specificity?

- A. Sensitivity: TP / (TP + FN). Specificity: TP / (TP + FP)
- B. Sensitivity: TN / (TN + FP). Specificity: TP / (TP + FN)
- C. Sensitivity: TP / (TP + FN). Specificity: TN / (TN + FP)
- D. Sensitivity: TP / (TP + FP). Specificity: TN / (TN + FN)

<details>
<summary>Answer</summary>

**C. Sensitivity: TP / (TP + FN). Specificity: TN / (TN + FP).** Sensitivity is the share of actual positives a test catches, TP / (TP + FN), the same as recall. Specificity is the share of actual negatives it correctly clears, TN / (TN + FP). Moving the decision threshold trades one for the other. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-sensitivity-and-specificity)

</details>

### 44. Which graph plots the true positive rate against the false positive rate at various classification thresholds?

- A. Learning curve
- B. Calibration curve
- C. Precision-recall curve
- D. ROC curve

<details>
<summary>Answer</summary>

**D. ROC curve.** [Longer answer →](https://www.datasciencetrivia.com/questions/graphical-representation-of-the-contrast-between-true-positives-and-false-positives-rates)

</details>

### 45. What is the precision-recall curve?

- A. Precision and recall against the number of training epochs
- B. Precision against recall, one point per classification threshold
- C. True positive rate against false positive rate, per threshold
- D. Observed frequency against predicted probability

<details>
<summary>Answer</summary>

**B. Precision against recall, one point per classification threshold.** A plot of precision (y-axis) against recall (x-axis) across classification thresholds, one point per threshold. Its area, usually reported as average precision, summarizes it, and it shows more than a ROC curve when positives are rare. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-precision-recall-curve)

</details>

### 46. What is log loss?

- A. The logarithm of the number of misclassified examples
- B. The sum of the logarithms of all the model's weights
- C. Mean squared difference between predicted probabilities and outcomes
- D. Average negative log-probability of the true class

<details>
<summary>Answer</summary>

**D. Average negative log-probability of the true class.** The average negative log of the probability the model gave to the true class: −(1/N) Σ \[yᵢ log pᵢ + (1 − yᵢ) log(1 − pᵢ)\] for binary labels. It rewards confident correct predictions and punishes confident wrong ones heavily. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-log-loss)

</details>

### 47. What is the Brier score?

- A. Share of predictions whose predicted class differs from the actual outcome
- B. Average negative log of the probability given to the true class
- C. Mean squared error of the predicted probabilities
- D. The area under the classifier's precision-recall curve

<details>
<summary>Answer</summary>

**C. Mean squared error of the predicted probabilities.** The mean squared difference between predicted probabilities and actual outcomes coded as 0 or 1: (1/N) Σ (pᵢ − yᵢ)². Lower is better: 0 is perfect, and always predicting 0.5 scores 0.25. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-brier-score)

</details>

### 48. What does it mean for a classifier to be well calibrated?

- A. Its decision threshold is set at 0.5
- B. Its accuracy is the same on the training set and on the test set
- C. Its predicted probabilities match the observed frequencies
- D. It predicts each class about equally often across the test set

<details>
<summary>Answer</summary>

**C. Its predicted probabilities match the observed frequencies.** Its predicted probabilities match observed frequencies: of all the cases it scores 0.8, about 80% turn out positive. A calibration curve, or reliability diagram, plots the observed positive rate against the predicted probability; a calibrated model follows the diagonal. [Longer answer →](https://www.datasciencetrivia.com/questions/what-does-it-mean-for-a-classifier-to-be-well-calibrated)

</details>

### 49. What is Cohen's kappa?

- A. The linear correlation between two continuous variables
- B. Agreement between two raters, corrected for chance
- C. The share of cases on which the two raters give the same answer
- D. A test of whether two samples have the same mean value

<details>
<summary>Answer</summary>

**B. Agreement between two raters, corrected for chance.** A measure of agreement between two raters, or between a classifier and the truth, that corrects for agreement expected by chance: κ = (p\_o − p\_e) / (1 − p\_e). A value of 1 is perfect agreement and 0 is what chance alone would give. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-cohens-kappa)

</details>

### 50. What is the Matthews correlation coefficient?

- A. The share of all predictions that are correct
- B. The correlation between a model's precision and its recall
- C. The correlation between predicted and actual classes
- D. The harmonic mean of a classifier's precision and recall

<details>
<summary>Answer</summary>

**C. The correlation between predicted and actual classes.** A single score for a binary classifier that uses all four cells of the confusion matrix: MCC = (TP·TN − FP·FN) / √((TP+FP)(TP+FN)(TN+FP)(TN+FN)). It runs from −1 to 1, with 0 for random guessing, and stays honest on imbalanced data. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-matthews-correlation-coefficient)

</details>

## Losses and regression metrics

### 51. Mean Squared Error, Root Mean Squared Error, Mean Absolute Error, R-squared are metrics for evaluation which type of models?

- A. Classification models
- B. Clustering models
- C. Regression models
- D. Ranking models

<details>
<summary>Answer</summary>

**C. Regression models.** [Longer answer →](https://www.datasciencetrivia.com/questions/mean-squared-error-root-mean-squared-error-mean-absolute-error-r-squared-are-metrics-for)

</details>

### 52. What is MAPE?

- A. Mean absolute percentage error: the average of \|error\| / \|actual\|
- B. Total \|error\| divided by total \|actual\|
- C. Maximum absolute percentage error: the largest \|error\| / \|actual\|
- D. Median absolute percentage error: the median of \|error\| / \|actual\|

<details>
<summary>Answer</summary>

**A. Mean absolute percentage error: the average of \|error\| / \|actual\|.** Mean absolute percentage error: the average of \|actual − forecast\| / \|actual\|, as a percentage. It is easy to explain, but it is undefined when an actual value is 0, explodes near 0, and penalizes over-forecasts more than under-forecasts. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-mape)

</details>

### 53. What is WAPE?

- A. The plain average of each period's \|error\| / \|actual\|
- B. Total absolute error divided by total actual volume
- C. The square root of the mean squared percentage error
- D. Absolute error weighted by the length of the forecast horizon

<details>
<summary>Answer</summary>

**B. Total absolute error divided by total actual volume.** Weighted absolute percentage error: total absolute error divided by total actual volume, Σ\|actual − forecast\| / Σ\|actual\|. Unlike MAPE it doesn't blow up on small or zero actuals, because each error counts in proportion to volume. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-wape)

</details>

### 54. What is Huber loss?

- A. Squared error plus an L2 penalty on the weights
- B. Zero inside a margin and squared outside it
- C. Squared for small errors and linear for large ones
- D. Linear for small errors and squared for large ones

<details>
<summary>Answer</summary>

**C. Squared for small errors and linear for large ones.** A regression loss that is squared for small errors and linear for large ones, with a threshold δ between the two. It behaves like squared error near zero and like absolute error for outliers, so a few extreme points can't dominate the fit. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-huber-loss)

</details>

### 55. What is pinball loss?

- A. A loss that ignores errors smaller than a margin and is linear beyond it
- B. The loss for predicting a quantile rather than a mean
- C. Squared error averaged over bootstrap samples
- D. A ranking loss that discounts results by position

<details>
<summary>Answer</summary>

**B. The loss for predicting a quantile rather than a mean.** The loss used to predict a quantile instead of a mean: for quantile τ, an under-prediction costs τ × error and an over-prediction costs (1 − τ) × error. Minimizing it with τ = 0.9 gives a forecast that actual values fall below 90% of the time. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-pinball-loss)

</details>

### 56. What is hinge loss?

- A. −log(p) of the true class, the loss of logistic regression
- B. max(0, 1 − y·f(x)), the loss behind support vector machines
- C. \|y − f(x)\|, the loss behind median regression
- D. (y − f(x))², the loss behind least squares

<details>
<summary>Answer</summary>

**B. max(0, 1 − y·f(x)), the loss behind support vector machines.** The loss behind support vector machines: max(0, 1 − y·f(x)) with labels y = ±1 and raw score f(x). It is zero for points on the correct side of the margin and grows linearly as a point moves into the margin or past the boundary. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-hinge-loss)

</details>

### 57. What is NDCG?

- A. A ranking metric: discounted gain over the ideal ordering's gain
- B. A classification metric: correct predictions over all predictions
- C. A clustering metric: how tight and well separated the clusters are
- D. A regression metric: error divided by the target's range

<details>
<summary>Answer</summary>

**A. A ranking metric: discounted gain over the ideal ordering's gain.** Normalized discounted cumulative gain, a ranking metric: add up each result's relevance, discounted by the log of its position, then divide by the same sum for the ideal ordering. It runs from 0 to 1 and rewards putting the most relevant items at the top. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-ndcg)

</details>

## Features, data and validation

### 58. What is one hot encoding?

- A. Replacing each category with the mean of the target for that category
- B. Mapping each category to an integer according to its rank
- C. Replacing each category with how often it appears in the data
- D. Giving each category its own binary column of 0s and 1s

<details>
<summary>Answer</summary>

**D. Giving each category its own binary column of 0s and 1s.** Encoding a categorical feature as one binary column per category: each row gets a 1 in the column for its own category and 0 in all the others, so every encoded vector is sparse with exactly one 1. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-one-hot-encoding)

</details>

### 59. What is count encoding?

- A. Replacing each category with the mean of the target for that category
- B. Giving each category its own binary column
- C. Replacing each category with how often it appears in the data
- D. Numbering the categories in alphabetical order

<details>
<summary>Answer</summary>

**C. Replacing each category with how often it appears in the data.** Count encoding replaces each categorical value with the number of times it appears in the dataset. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-count-encoding)

</details>

### 60. What is target encoding?

- A. Replacing each category with its count
- B. Encoding the target variable as integers
- C. Giving each category its own binary column
- D. Replacing each category with the target's mean for it

<details>
<summary>Answer</summary>

**D. Replacing each category with the target's mean for it.** Target encoding replaces a categorical value with the average value of the target for that value of the feature. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-target-encoding)

</details>

### 61. Explain what bucketing is.

- A. Clipping extreme values to a fixed percentile
- B. Splitting the data into training, validation and test sets by row
- C. Replacing missing values with the column's median
- D. Turning a continuous feature into bins based on value ranges

<details>
<summary>Answer</summary>

**D. Turning a continuous feature into bins based on value ranges.** Converting a (usually continuous) feature into multiple binary features called buckets or bins, typically based on value range. [Longer answer →](https://www.datasciencetrivia.com/questions/explain-what-is-bucketing)

</details>

### 62. What is the difference between a dense and a sparse feature?

- A. Dense: strongly predictive. Sparse: weakly predictive
- B. Dense: mostly non-zero values. Sparse: mostly zero or missing
- C. Dense: highly correlated. Sparse: uncorrelated
- D. Dense: values packed in a narrow range. Sparse: values spread widely

<details>
<summary>Answer</summary>

**B. Dense: mostly non-zero values. Sparse: mostly zero or missing.** A dense feature has a meaningful, mostly non-zero value in almost every row, like age or an embedding. A sparse feature is zero or missing in most rows, like a one-hot encoded category or a bag-of-words count. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-a-dense-and-a-sparse-feature)

</details>

### 63. What is bag of words?

- A. Text as a sequence of word embeddings, kept in their original order
- B. Text as word counts, with word order ignored
- C. A vocabulary of subword tokens learned from a corpus
- D. The list of stop words to strip out of a text

<details>
<summary>Answer</summary>

**B. Text as word counts, with word order ignored.** Bag of Words is a representation of text that describes the occurrence of words within a document. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-bag-of-words)

</details>

### 64. What is TF-IDF?

- A. A dense vector that a neural network learns for every word in a corpus
- B. A count of how many documents in the whole corpus contain each word
- C. The share of a document's words that are stop words
- D. A word's count in a document, scaled down if it is common overall

<details>
<summary>Answer</summary>

**D. A word's count in a document, scaled down if it is common overall.** TF-IDF weights a word in a document by its term frequency (how often it appears there) times its inverse document frequency, log(N / df), which is high for words few documents contain. Words frequent in one document but rare across the corpus score highest. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-tf-idf)

</details>

### 65. When building your vocabulary, is it OK to use the tokens from the entire dataset to shrink your out-of-vocabulary list?

- A. Yes, as long as the labels of the test set are never used
- B. Yes: a larger vocabulary always makes for a better model
- C. No: a vocabulary must always be taken from a pretrained language model
- D. No: use the training split only, or test data leaks in

<details>
<summary>Answer</summary>

**D. No: use the training split only, or test data leaks in.** No. Build the vocabulary from the training split only (or from an external corpus, such as a pretrained model's vocabulary); tokens seen only in validation or test data map to UNK, or are split into known subword pieces by a subword tokenizer. [Longer answer →](https://www.datasciencetrivia.com/questions/when-building-your-vocabulary-set-its-ok-to-use-the-tokens-from-the-entire-dataset-to)

</details>

### 66. What is downsampling in the context of class-imbalanced dataset?

- A. Dropping the features that have the lowest variance
- B. Lowering the resolution of the inputs to speed up training
- C. Training on a smaller share of the majority class
- D. Duplicating minority-class examples until classes balance

<details>
<summary>Answer</summary>

**C. Training on a smaller share of the majority class.** Training on a disproportionately low percentage of over-represented class examples in order to improve model training on under-represented classes. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-downsampling-in-the-context-of-class-imbalanced-dataset)

</details>

### 67. What is data leakage?

- A. Rows of training data are silently lost when the dataset is split in two
- B. The model gradually forgets old data as new data arrives
- C. One class in the data heavily outnumbers all of the others
- D. The model trains on data it won't have at prediction time

<details>
<summary>Answer</summary>

**D. The model trains on data it won't have at prediction time.** Data leakage is when a model learns from information it won't have at prediction time, such as a feature that is only known after the outcome or statistics computed on the test set. It makes validation scores look better than the model really is. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-data-leakage)

</details>

### 68. What is a time series?

- A. Observations ordered in time, often at regular intervals
- B. Any dataset whose rows include a date or a time column
- C. Independent samples drawn at randomly chosen moments in time
- D. A model that predicts future values

<details>
<summary>Answer</summary>

**A. Observations ordered in time, often at regular intervals.** A time series is a set of observations ordered in time usually collected at regular intervals. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-time-series)

</details>

### 69. Would you use k-fold cross validation on time series data? Explain.

- A. Yes: shuffled folds give the least biased estimate
- B. No: time series models cannot be cross-validated
- C. Yes, as long as every fold is stratified by the target variable
- D. No: use time-ordered splits, so training never sees the future

<details>
<summary>Answer</summary>

**D. No: use time-ordered splits, so training never sees the future.** Not standard shuffled k-fold: time series rows are ordered and autocorrelated, so random folds train on the future to predict the past. Use time-ordered splits instead, such as walk-forward validation (scikit-learn's TimeSeriesSplit). [Longer answer →](https://www.datasciencetrivia.com/questions/would-you-use-k-fold-cross-validation-on-time-series-data-explain)

</details>

## Describing data

### 70. What is the difference between a nominal and an ordinal feature?

- A. Nominal features are text; ordinal features are numbers
- B. Nominal categories have no order; ordinal categories do
- C. Nominal features have two values; ordinal features have more
- D. Nominal categories have an order; ordinal categories do not

<details>
<summary>Answer</summary>

**B. Nominal categories have no order; ordinal categories do.** Nominal data names categories with no natural order, ex: eye color, city or payment method. Ordinal data has categories with a meaningful order but no fixed spacing between them, ex: grades A, B, C, D, E and F. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-of-and-nominal-and-ordinal-feature)

</details>

### 71. What does high and low cardinality mean?

- A. High: many missing values. Low: few missing values
- B. High: many distinct values. Low: few distinct values
- C. High: values with a wide range. Low: values with a narrow range
- D. High: many columns in the table. Low: few columns in the table

<details>
<summary>Answer</summary>

**B. High: many distinct values. Low: few distinct values.** Cardinality is the number of distinct values in a column. High cardinality means many unique values, often close to one per row, like user IDs or email addresses; low cardinality means a few values that repeat, like order status or a yes/no flag. [Longer answer →](https://www.datasciencetrivia.com/questions/what-does-high-and-low-cardinality-mean)

</details>

### 72. What is the difference between "long" and "wide" format data?

- A. Wide: one row per subject. Long: one row per observation
- B. Wide: before aggregation. Long: after aggregation
- C. Wide: one row per observation. Long: one row per subject
- D. Wide: numeric columns only. Long: text columns only

<details>
<summary>Answer</summary>

**A. Wide: one row per subject. Long: one row per observation.** Wide format has one row per subject, with repeated measurements in separate columns. Long format has one row per observation, with one column naming the measurement and another holding its value. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-long-and-wide-format-data)

</details>

### 73. What is the generalization of the median?

- A. The interquartile range
- B. The quantile
- C. The harmonic mean
- D. The mode

<details>
<summary>Answer</summary>

**B. The quantile.** [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-generalization-of-the-median)

</details>

### 74. How is the interquartile range calculated?

- A. (Q1 + Q3) / 2
- B. Q2 − Q1
- C. Q3 − Q1
- D. Maximum − minimum

<details>
<summary>Answer</summary>

**C. Q3 − Q1.** Q3 - Q1 [Longer answer →](https://www.datasciencetrivia.com/questions/how-interquartile-range-is-calculated)

</details>

### 75. What values could you infer from a boxplot?

- A. The median, the quartiles, the whisker ends and any outliers
- B. The mode, the variance and the number of observations
- C. The mean, the median, the mode and the full histogram
- D. The mean, the standard deviation and the total number of points

<details>
<summary>Answer</summary>

**A. The median, the quartiles, the whisker ends and any outliers.** The median (the line inside the box, not the mean), the first and third quartiles (the box edges, whose gap is the IQR), the whisker ends and any outliers. Whiskers stop at the most extreme point within 1.5 × IQR of the box, so they show the minimum and maximum only when no outliers are drawn. [Longer answer →](https://www.datasciencetrivia.com/questions/what-values-could-you-infer-from-a-boxplot)

</details>

### 76. Measures how far a set of (random) numbers is spread out from their average value.

- A. Variance
- B. Expected value
- C. Covariance
- D. Skewness

<details>
<summary>Answer</summary>

**A. Variance.** Variance: the average squared deviation from the mean. Its square root, the standard deviation, measures the same spread in the original units. [Longer answer →](https://www.datasciencetrivia.com/questions/measures-how-far-a-set-of-random-numbers-are-spread-out-from-their-average-value)

</details>

### 77. What do skewness and kurtosis measure?

- A. Skewness: asymmetry. Kurtosis: how heavy the tails are
- B. Skewness: the number of peaks. Kurtosis: the width of each peak
- C. Skewness: spread. Kurtosis: central tendency
- D. Skewness: tail weight. Kurtosis: asymmetry

<details>
<summary>Answer</summary>

**A. Skewness: asymmetry. Kurtosis: how heavy the tails are.** Skewness measures a distribution's asymmetry: positive when the right tail is longer, negative when the left one is. Kurtosis measures how heavy the tails are compared with a normal distribution, which has kurtosis 3, or excess kurtosis 0. [Longer answer →](https://www.datasciencetrivia.com/questions/what-do-skewness-and-kurtosis-measure)

</details>

### 78. Values distant from most other values are?

- A. Residuals
- B. Quantiles
- C. Centroids
- D. Outliers

<details>
<summary>Answer</summary>

**D. Outliers.** [Longer answer →](https://www.datasciencetrivia.com/questions/values-distant-from-most-other-values-are)

</details>

### 79. Give 3 techniques for handling missing values.

- A. Min-max scaling, standardization, log transformation
- B. Bagging, boosting and stacking several models
- C. Deletion, mean imputation, model-based imputation
- D. One-hot encoding, count encoding, target encoding

<details>
<summary>Answer</summary>

**C. Deletion, mean imputation, model-based imputation.** Delete rows (or columns) with missing data; impute with a simple statistic such as the mean, median or mode; or predict the missing values from the other features with a model such as k-NN or regression imputation. [Longer answer →](https://www.datasciencetrivia.com/questions/give-3-techniques-for-handling-missing-values)

</details>

### 80. Does mean imputation take feature correlation into account?

- A. No: each column is filled in on its own
- B. Yes, but only for numeric features
- C. No: it drops the correlated features first
- D. Yes: it uses the most correlated feature's mean

<details>
<summary>Answer</summary>

**A. No: each column is filled in on its own.** No. [Longer answer →](https://www.datasciencetrivia.com/questions/does-mean-imputation-takes-into-account-feature-correlation)

</details>

## Probability and distributions

### 81. What is conditional probability?

- A. The probability of A before anything about B is known
- B. The probability of A given that B has happened
- C. The probability that at least one of A and B happens
- D. The probability that A and B both happen together

<details>
<summary>Answer</summary>

**B. The probability of A given that B has happened.** The probability of an event given that another event has happened: P(A \| B) = P(A and B) / P(B). Knowing that B happened shrinks the outcomes to those where B holds, and A's probability is recomputed within them. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-conditional-probability)

</details>

### 82. What is the law of total probability?

- A. P(A or B) equals P(A) + P(B) − P(A and B)
- B. P(A and B) equals P(A) P(B) for any two events
- C. P(A \| B) equals P(B \| A) P(A) / P(B)
- D. P(A) is the sum of P(A \| Bᵢ) P(Bᵢ) over a partition Bᵢ

<details>
<summary>Answer</summary>

**D. P(A) is the sum of P(A \| Bᵢ) P(Bᵢ) over a partition Bᵢ.** A way to get an overall probability by splitting into cases: if B₁, …, Bₙ partition the possible outcomes, P(A) = Σ P(A \| Bᵢ) P(Bᵢ). The overall probability is a weighted average of the conditional ones, weighted by how common each case is. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-law-of-total-probability)

</details>

### 83. What is Bayes' theorem?

- A. P(A \| B) = 1 − P(B \| A)
- B. P(A \| B) = P(A) P(B)
- C. P(A \| B) = P(B \| A) P(A) / P(B)
- D. P(A \| B) = P(B \| A) P(B) / P(A)

<details>
<summary>Answer</summary>

**C. P(A \| B) = P(B \| A) P(A) / P(B).** A rule for reversing a conditional probability: P(A \| B) = P(B \| A) P(A) / P(B). It updates a prior belief P(A) with evidence B into a posterior P(A \| B), and it is why a positive test for a rare condition can still be more likely wrong than right. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-bayes-theorem)

</details>

### 84. What is the difference between Bayesian and frequentist statistics?

- A. Bayesians fix the parameters; frequentists put a prior on them
- B. Frequentists fix the parameters; Bayesians put a prior on them
- C. Bayesians use probability; frequentists avoid it
- D. Frequentists need large samples; Bayesians need none at all

<details>
<summary>Answer</summary>

**B. Frequentists fix the parameters; Bayesians put a prior on them.** Frequentists treat parameters as fixed and probability as a long-run frequency, so they reason about how the data would vary over repeated samples. Bayesians treat parameters as uncertain, start from a prior distribution and update it with the data into a posterior. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-bayesian-and-frequentist-statistics)

</details>

### 85. What is a probability density function?

- A. A curve whose area over an interval gives the probability
- B. A function giving the probability that X is at most x
- C. A table of how often each value occurred in a sample
- D. A function giving the probability of each discrete value

<details>
<summary>Answer</summary>

**A. A curve whose area over an interval gives the probability.** A function that describes a continuous random variable: the probability of landing in an interval is the area under the curve over that interval. Its value at a point is a density, not a probability, so it can exceed 1. The cumulative distribution function (CDF) gives P(X ≤ x). [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-probability-density-function)

</details>

### 86. What two parameters define a normal distribution?

- A. Its mean and its standard deviation
- B. Its skewness and its kurtosis
- C. Its median and its range
- D. Its minimum and its maximum

<details>
<summary>Answer</summary>

**A. Its mean and its standard deviation.** [Longer answer →](https://www.datasciencetrivia.com/questions/what-two-parameters-defined-a-normal-distribution)

</details>

### 87. In a normal distribution which parameter indicates where the bell is centered?

- A. The standard deviation
- B. The kurtosis
- C. The variance
- D. The mean

<details>
<summary>Answer</summary>

**D. The mean.** [Longer answer →](https://www.datasciencetrivia.com/questions/in-a-normal-distribution-which-parameter-indicates-where-the-bell-is-centered)

</details>

### 88. In a normal distribution, which parameter indicates how wide the bell is?

- A. The degrees of freedom
- B. The standard deviation
- C. The mean
- D. The coefficient of skewness

<details>
<summary>Answer</summary>

**B. The standard deviation.** [Longer answer →](https://www.datasciencetrivia.com/questions/in-a-normal-distribution-which-parameter-indicates-how-wide-is-the-bell)

</details>

### 89. What is the binomial distribution?

- A. The number of events in a fixed interval of time
- B. The number of trials needed to get the first success
- C. The number of successes in n draws without replacement
- D. The number of successes in n independent trials

<details>
<summary>Answer</summary>

**D. The number of successes in n independent trials.** The distribution of the number of successes in n independent trials that each succeed with the same probability p: P(k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ. Its mean is np and its variance np(1 − p). [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-binomial-distribution)

</details>

### 90. What is the Poisson distribution?

- A. The sum of many independent random variables
- B. The waiting time between two consecutive events
- C. The number of independent events in a fixed interval
- D. The number of successes in n independent yes/no trials

<details>
<summary>Answer</summary>

**C. The number of independent events in a fixed interval.** The distribution of the number of events in a fixed interval when events happen independently at a constant average rate λ: P(k) = λᵏ e^(−λ) / k!. Its mean and its variance are both λ. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-poisson-distribution)

</details>

### 91. What is maximum likelihood estimation?

- A. Picking the parameters under which the data is most probable
- B. Picking the parameters with the highest prior probability
- C. Picking the most likely class for each new observation
- D. Picking the parameters that keep the fewest features in the model

<details>
<summary>Answer</summary>

**A. Picking the parameters under which the data is most probable.** A way to fit a model's parameters by choosing the values that make the observed data most probable: maximize the likelihood L(θ) = Π p(xᵢ \| θ), in practice its logarithm. Least squares and logistic regression's log loss are both maximum likelihood under particular assumptions. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-maximum-likelihood-estimation)

</details>

### 92. What is the Law of Large Numbers?

- A. A run of tails makes heads more likely, so results even out
- B. The average of many independent trials nears the expected value
- C. Larger datasets always produce more accurate models
- D. The mean of many independent draws is approximately normal in shape

<details>
<summary>Answer</summary>

**B. The average of many independent trials nears the expected value.** A theorem stating that as the number of independent trials increases, the average of the results gets closer to the expected value. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-law-of-large-numbers)

</details>

### 93. The normal distribution derives its importance from which famous theorem?

- A. The Central Limit Theorem
- B. The Law of Large Numbers
- C. Bayes' theorem
- D. The Gauss-Markov theorem

<details>
<summary>Answer</summary>

**A. The Central Limit Theorem.** The Central Limit Theorem: the mean of n independent draws from a distribution with finite variance is approximately normal for large n, whatever the population's shape. That is what justifies normal-based confidence intervals and t-tests on non-normal data, provided the sample is large enough for the data's skew. [Longer answer →](https://www.datasciencetrivia.com/questions/the-normal-distribution-derives-its-importance-from-which-famous-theorem)

</details>

## Probability puzzles

### 94. You roll two fair six-sided dice. What is the probability that they sum to 7?

- A. 1/11
- B. 1/12
- C. 1/6
- D. 7/36

<details>
<summary>Answer</summary>

**C. 1/6.** Of the 36 equally likely outcomes, six sum to 7: (1,6), (2,5), (3,4), (4,3), (5,2) and (6,1). [Longer answer →](https://www.datasciencetrivia.com/questions/probability-two-dice-sum-to-7)

</details>

### 95. You roll a fair six-sided die four times. What is the probability of getting at least one six?

- A. About 67%
- B. About 17%
- C. About 48%
- D. About 52%

<details>
<summary>Answer</summary>

**D. About 52%.** About 52%: 1 − (5/6)⁴ = 671/1296 ≈ 0.518. Take the complement, the chance of no six in four rolls. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-at-least-one-six-in-four-rolls)

</details>

### 96. You flip a fair coin three times. What is the probability of getting exactly two heads?

- A. 1/4
- B. 1/2
- C. 3/8
- D. 1/8

<details>
<summary>Answer</summary>

**C. 3/8.** Three of the eight equally likely sequences have exactly two heads: HHT, HTH and THH. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-exactly-two-heads-in-three-coin-flips)

</details>

### 97. You draw two cards from a shuffled standard 52-card deck without replacement. What is the probability that both are aces?

- A. 1/221
- B. 1/663
- C. 1/169
- D. 1/26

<details>
<summary>Answer</summary>

**A. 1/221.** The first card is an ace with probability 4/52 and, given that, the second with probability 3/51: (4/52) × (3/51) = 12/2652 = 1/221. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-drawing-two-aces-without-replacement)

</details>

### 98. A fair coin has landed heads five times in a row. What is the probability that the next flip is heads?

- A. 1/2
- B. 1/64
- C. 1/32
- D. 1/6

<details>
<summary>Answer</summary>

**A. 1/2.** The flips are independent, so the coin has no memory of the streak. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-heads-after-five-heads-in-a-row)

</details>

### 99. A disease affects 1% of people. A test catches 99% of cases and wrongly flags 5% of healthy people. A randomly chosen person tests positive. How likely are they to have it?

- A. About 95%
- B. About 99%
- C. About 1%
- D. About 17%

<details>
<summary>Answer</summary>

**D. About 17%.** About 17%, or 1 in 6. Of 10,000 people, 99 of the 100 who are sick test positive and so do 495 of the 9,900 who are healthy, so only 99 of the 594 positives are sick. [Longer answer →](https://www.datasciencetrivia.com/questions/probability-of-disease-given-a-positive-test)

</details>

### 100. A jar holds 999 fair coins and one two-headed coin. You draw a coin at random and flip it 10 times: all heads. What is the probability that it is the two-headed coin?

- A. About 99.9%
- B. About 1%
- C. About 51%
- D. About 0.1%

<details>
<summary>Answer</summary>

**C. About 51%.** The two-headed coin always gives ten heads; a fair coin does so once in 1,024 tries. Weighing 1 two-headed coin against 999 fair ones gives 1 / (1 + 999/1024) = 1024/2023 ≈ 0.506. [Longer answer →](https://www.datasciencetrivia.com/questions/two-headed-coin-ten-heads-in-a-row-probability)

</details>

### 101. What is the smallest group in which the chance that at least two people share a birthday is over 50%?

- A. 19
- B. 23
- C. 366
- D. 183

<details>
<summary>Answer</summary>

**B. 23.** With 23 people the chance that at least two share a birthday is about 50.7%, assuming 365 equally likely birthdays. [Longer answer →](https://www.datasciencetrivia.com/questions/birthday-problem-how-many-people-for-a-50-percent-chance)

</details>

### 102. You pick one of three doors; one hides a car. The host knows where it is and always opens another door to show a goat. How likely are you to win the car if you switch?

- A. 1/3
- B. 1/2
- C. 3/4
- D. 2/3

<details>
<summary>Answer</summary>

**D. 2/3.** Your first pick is right 1/3 of the time. The other 2/3 of the time the car is behind one of the two other doors, and the host has just removed the wrong one. [Longer answer →](https://www.datasciencetrivia.com/questions/monty-hall-problem-probability-of-winning-if-you-switch)

</details>

### 103. On average, how many flips of a fair coin does it take to get two heads in a row?

- A. 4
- B. 8
- C. 3
- D. 6

<details>
<summary>Answer</summary>

**D. 6.** Any two given flips are both heads with probability 1/4, but a tail after the first head sends you back to the start, so the wait is longer than 4. [Longer answer →](https://www.datasciencetrivia.com/questions/expected-coin-flips-to-get-two-heads-in-a-row)

</details>

### 104. On average, about how many rolls of a fair six-sided die does it take to see all six faces?

- A. 11
- B. 15
- C. 6
- D. 36

<details>
<summary>Answer</summary>

**B. 15.** About 15 (14.7 exactly). The waits for each new face average 6/6, 6/5, 6/4, 6/3, 6/2 and 6/1 rolls, which add up to 14.7. [Longer answer →](https://www.datasciencetrivia.com/questions/expected-die-rolls-to-see-all-six-faces)

</details>

### 105. You roll a fair six-sided die and win its value in dollars. You may reroll once, but must then keep the second roll. Playing optimally, what do you win on average?

- A. $4.17
- B. $4.25
- C. $4.47
- D. $3.50

<details>
<summary>Answer</summary>

**B. $4.25.** A single roll is worth $3.50 on average, so keep a 4, 5 or 6 and reroll a 1, 2 or 3: (1/2)(5) + (1/2)(3.5) = 4.25. [Longer answer →](https://www.datasciencetrivia.com/questions/expected-value-of-a-die-roll-with-one-reroll)

</details>

## Hypothesis testing

### 106. What is a p-value?

- A. The probability that the null hypothesis is true, given the data
- B. The probability that the result will replicate
- C. The probability of data at least this extreme if the null is true
- D. The probability that the observed effect is due to chance alone

<details>
<summary>Answer</summary>

**C. The probability of data at least this extreme if the null is true.** The probability, if the null hypothesis were true, of getting a result at least as extreme as the one observed. A small p-value means the data would be surprising if there were no effect; it is not the probability that the null hypothesis is true. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-p-value)

</details>

### 107. What does it mean for a result to be statistically significant?

- A. Its p-value is below the chosen threshold α
- B. The effect is large enough to matter in practice
- C. The null hypothesis has been proven false
- D. The result is certain to hold up in a replication

<details>
<summary>Answer</summary>

**A. Its p-value is below the chosen threshold α.** That the result would be unlikely if there were no real effect: its p-value is below a threshold, the significance level α, chosen before the test, usually 0.05. It does not mean the effect is large, important or certain. [Longer answer →](https://www.datasciencetrivia.com/questions/what-does-it-mean-for-a-result-to-be-statistically-significant)

</details>

### 108. What is a confidence interval?

- A. A range that has a 95% chance of containing the next observation
- B. A range built so that 95% of such ranges contain the true value
- C. A range that contains 95% of the values in the sample
- D. The range between the smallest and the largest value in the sample

<details>
<summary>Answer</summary>

**B. A range built so that 95% of such ranges contain the true value.** A range computed from a sample by a method that, over repeated samples, captures the true parameter a stated share of the time, such as 95%. The 95% describes the method, not the chance that this particular interval contains the true value. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-confidence-interval)

</details>

### 109. What is a Type I and a Type II error?

- A. Type I: an error in the data. Type II: an error in the model
- B. Type I: a random error. Type II: a systematic error
- C. Type I: a false negative. Type II: a false positive
- D. Type I: a false positive. Type II: a false negative

<details>
<summary>Answer</summary>

**D. Type I: a false positive. Type II: a false negative.** Type I errors are false positives (rejecting a true null hypothesis) and Type II errors are false negatives (missing a real effect). [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-type-i-and-a-type-ii-error)

</details>

### 110. What is statistical power?

- A. The probability of rejecting a null hypothesis that is true
- B. The probability that the null hypothesis is false
- C. The size of the effect divided by its standard error
- D. The probability of detecting a real effect

<details>
<summary>Answer</summary>

**D. The probability of detecting a real effect.** The probability that a test rejects the null hypothesis when a real effect of a given size exists, 1 − β. It grows with sample size, effect size and the significance level; 80% is the usual target when planning an experiment. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-statistical-power)

</details>

### 111. What is a t-test?

- A. A test of whether a sample follows a given distribution
- B. A test of whether a mean differs from a value, or two means differ
- C. A test of whether two categorical variables are independent
- D. A test of whether three or more variances are equal

<details>
<summary>Answer</summary>

**B. A test of whether a mean differs from a value, or two means differ.** A test of whether a mean differs from a given value, or whether two means differ, when the population standard deviation is unknown and estimated from the sample. The statistic is the difference divided by its standard error, which follows a t distribution under the null hypothesis. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-t-test)

</details>

### 112. What is a z-test?

- A. A test that compares the medians of two skewed samples
- B. A test whose statistic follows a chi-square distribution
- C. A test whose statistic is standard normal under the null
- D. A rank-based test that makes no use of the raw values

<details>
<summary>Answer</summary>

**C. A test whose statistic is standard normal under the null.** A hypothesis test whose statistic follows a standard normal distribution under the null hypothesis: the difference divided by its standard error, compared with ±1.96 for a two-sided test at 5%. It applies when the standard error is known or the sample is large, as with conversion rates. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-z-test)

</details>

### 113. What is a chi-square test?

- A. A test comparing the means of three or more groups
- B. A test comparing the medians of paired samples
- C. A test comparing observed counts with expected counts
- D. A test comparing the means of two small independent samples

<details>
<summary>Answer</summary>

**C. A test comparing observed counts with expected counts.** A test that compares observed counts with the counts expected under a null hypothesis: χ² = Σ (O − E)² / E. The test of independence checks whether two categorical variables are related; the goodness-of-fit test checks whether counts follow an expected distribution. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-chi-square-test)

</details>

### 114. What is ANOVA?

- A. A test of whether a sample comes from a normal distribution
- B. A test of whether two paired samples share a median
- C. A test of whether two categorical variables are independent
- D. A test of whether several group means are equal

<details>
<summary>Answer</summary>

**D. A test of whether several group means are equal.** Analysis of variance: a test of whether three or more group means are all equal. It compares the variation between the group means with the variation within the groups; a large ratio, the F statistic, says at least one mean differs, but not which. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-anova)

</details>

### 115. What is Fisher's exact test?

- A. An exact test of whether a proportion equals a given value
- B. A rank-based test for comparing two medians
- C. A test of equal variances across several groups
- D. An exact test of association in a 2 × 2 table of counts

<details>
<summary>Answer</summary>

**D. An exact test of association in a 2 × 2 table of counts.** A test of association in a 2 × 2 table that computes the p-value exactly, from the hypergeometric distribution, instead of relying on the chi-square approximation. It is the standard choice when counts are small, for example when any expected cell count is below 5. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-fishers-exact-test)

</details>

### 116. What is the Mann-Whitney U test?

- A. A rank-based test for paired before-and-after data
- B. A rank-based test comparing two independent groups
- C. A test comparing the means of three or more groups
- D. A test of association between two categorical variables

<details>
<summary>Answer</summary>

**B. A rank-based test comparing two independent groups.** A non-parametric test that compares two independent groups using ranks instead of raw values. It asks whether a value drawn from one group tends to be larger than a value drawn from the other, so it holds up with skewed data and outliers where a t-test struggles. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-mann-whitney-u-test)

</details>

### 117. What is the Wilcoxon signed-rank test?

- A. A test of normality based on ordered values
- B. A rank-based test for paired data
- C. A rank-based test for two independent groups
- D. An exact test for a 2 × 2 table of counts

<details>
<summary>Answer</summary>

**B. A rank-based test for paired data.** A non-parametric test for paired data, such as before-and-after measurements on the same users. It ranks the absolute differences, then compares the total rank of the positive differences with that of the negative ones. It is the rank-based alternative to the paired t-test. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-wilcoxon-signed-rank-test)

</details>

### 118. What is the Kolmogorov-Smirnov test?

- A. A test of whether two groups have the same mean
- B. A test comparing two cumulative distribution functions
- C. A test of independence between two categorical variables
- D. A test for whether a regression's residuals are autocorrelated

<details>
<summary>Answer</summary>

**B. A test comparing two cumulative distribution functions.** A nonparametric test of whether a sample follows a given distribution, or whether two samples come from the same one. Its statistic D is the largest vertical gap between the two cumulative distribution functions. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-kolmogorov-smirnov-test)

</details>

### 119. What is bootstrapping in statistics?

- A. Starting a model from pretrained weights
- B. Resampling the data with replacement
- C. Training models in sequence, each on the previous one's errors
- D. Splitting the data into k folds to estimate test error

<details>
<summary>Answer</summary>

**B. Resampling the data with replacement.** Estimating the uncertainty of a statistic by resampling the data with replacement many times, recomputing the statistic on each resample, and using the spread of those values as its sampling distribution. It gives standard errors and confidence intervals without needing a formula. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-bootstrapping-in-statistics)

</details>

### 120. What is the Bonferroni correction?

- A. Report only the smallest of the m p-values
- B. Compare each of m p-values with α / m instead of α
- C. Multiply the significance level by the number of tests
- D. Average the m p-values before comparing with α

<details>
<summary>Answer</summary>

**B. Compare each of m p-values with α / m instead of α.** A fix for multiple comparisons: when you run m tests, compare each p-value with α/m instead of α. It keeps the probability of any false positive, the family-wise error rate, at or below α, at the cost of power. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-bonferroni-correction)

</details>

### 121. What is the Benjamini-Hochberg procedure?

- A. A correction that controls the false discovery rate
- B. A test for whether two samples have equal variances
- C. A method for choosing the sample size before an experiment
- D. A correction that divides α by the number of tests

<details>
<summary>Answer</summary>

**A. A correction that controls the false discovery rate.** A multiple-testing correction that controls the false discovery rate, the expected share of false positives among the results called significant. Sort the m p-values, find the largest rank k with p₍ₖ₎ ≤ (k / m) × q, and reject the k smallest. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-benjamini-hochberg-procedure)

</details>

### 122. What is p-hacking?

- A. Computing p-values with a fast approximation instead of exactly
- B. Rounding every p-value to two decimal places
- C. Trying many analyses and reporting only the significant ones
- D. Adjusting each p-value for the total number of tests that were run

<details>
<summary>Answer</summary>

**C. Trying many analyses and reporting only the significant ones.** Trying many analyses, such as different metrics, subgroups, outlier rules or stopping points, and reporting only those that reach p \< 0.05. Each extra try is another chance for a false positive, so the reported p-value overstates the evidence. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-p-hacking)

</details>

## Correlation

### 123. Which correlation is the strongest: r = 0.60, r = −0.85, r = 0.10 or r = −0.30?

- A. r = 0.10
- B. r = 0.60
- C. r = −0.85
- D. r = −0.30

<details>
<summary>Answer</summary>

**C. r = −0.85.** Strength is how close r is to 1 or −1, so compare absolute values; the sign only gives the direction. [Longer answer →](https://www.datasciencetrivia.com/questions/which-correlation-coefficient-is-the-strongest)

</details>

### 124. What is the difference between covariance and correlation?

- A. Correlation is covariance scaled to a unitless range of −1 to 1
- B. Correlation measures causation; covariance measures association
- C. Covariance is correlation scaled to a unitless range of 0 to 1
- D. Covariance is for samples; correlation is for populations

<details>
<summary>Answer</summary>

**A. Correlation is covariance scaled to a unitless range of −1 to 1.** Correlation is covariance divided by the two standard deviations, so it is unitless and bounded in \[-1, 1\], while covariance carries the units of both variables and has no fixed scale. That is what makes correlation comparable across pairs; both only capture linear association. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-covariance-and-correlation)

</details>

### 125. The covariance of X and Y is 13, and their standard deviations are 4 and 5. What is their correlation?

- A. 0.65
- B. 0.81
- C. 0.52
- D. 0.03

<details>
<summary>Answer</summary>

**A. 0.65.** Divide the covariance by the product of the two standard deviations: 13 / (4 × 5) = 0.65. [Longer answer →](https://www.datasciencetrivia.com/questions/correlation-from-covariance-and-standard-deviations)

</details>

### 126. Two variables have a correlation of 0.7. What is the correlation after you multiply every x by −3 and add 10?

- A. −2.1
- B. −0.7
- C. 0.7
- D. −0.23

<details>
<summary>Answer</summary>

**B. −0.7.** Adding a constant changes nothing, and multiplying by a negative number flips the sign of r without changing its size. [Longer answer →](https://www.datasciencetrivia.com/questions/correlation-after-rescaling-or-shifting-a-variable)

</details>

### 127. Every point in a dataset lies exactly on the line y = −2x + 5. What is the correlation between x and y?

- A. −0.5
- B. −2
- C. 1
- D. −1

<details>
<summary>Answer</summary>

**D. −1.** Points that all sit on a downward-sloping line have a perfect negative correlation, however steep the line is. [Longer answer →](https://www.datasciencetrivia.com/questions/correlation-when-every-point-lies-on-a-line)

</details>

### 128. Does a correlation of 0.5 mean that y rises by 0.5 units for every one-unit increase in x?

- A. No: the slope is r times the ratio of the standard deviations
- B. Yes: whenever the relationship between x and y is linear
- C. No: r is the share of the variance in y that x explains
- D. Yes: r is the slope of the least-squares line

<details>
<summary>Answer</summary>

**A. No: the slope is r times the ratio of the standard deviations.** No. That would be the slope, and the slope is r multiplied by the ratio of the standard deviations: b = r · (σy / σx). The two match when x and y have the same standard deviation. [Longer answer →](https://www.datasciencetrivia.com/questions/is-the-correlation-coefficient-the-regression-slope)

</details>

### 129. x and y have a correlation of 0.6. If you fit a simple linear regression of y on x, what is its R²?

- A. 0.60
- B. 0.30
- C. 0.36
- D. 0.77

<details>
<summary>Answer</summary>

**C. 0.36.** In a simple linear regression, R² is the square of the correlation: 0.6² = 0.36, so the line explains 36% of the variance in y. [Longer answer →](https://www.datasciencetrivia.com/questions/r-squared-from-the-correlation-coefficient)

</details>

### 130. Fathers' and sons' heights are linearly related with a correlation of 0.5. How tall, on average, are the sons of fathers who are 2 standard deviations above the mean?

- A. 0.25 standard deviations above the mean
- B. 1 standard deviation above the mean
- C. 2 standard deviations above the mean
- D. 0.5 standard deviations above the mean

<details>
<summary>Answer</summary>

**B. 1 standard deviation above the mean.** The predicted z-score is r times the father's: 0.5 × 2 = 1. That pull toward the average is regression to the mean. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-regression-to-the-mean)

</details>

### 131. If the Pearson correlation between two variables is 0, can we assume there is no relationship between them?

- A. No: it only rules out a linear relationship
- B. Yes, as long as both variables are continuous
- C. Yes: zero correlation means the variables are independent
- D. No: Pearson correlation cannot be exactly zero

<details>
<summary>Answer</summary>

**A. No: it only rules out a linear relationship.** No. A Pearson correlation of 0 only rules out a linear relationship. Two variables can be strongly related in a non-linear way, like y = x² with x symmetric around zero, and still have a correlation of exactly 0. [Longer answer →](https://www.datasciencetrivia.com/questions/if-pearson-correlation-is-0-between-two-variables-can-we-assume-that-there-isnt-any)

</details>

### 132. How can a single outlier affect Pearson's correlation coefficient?

- A. It changes the regression slope but leaves r as it was
- B. It always pulls r toward 0, whatever its position
- C. It can weaken a correlation but cannot create one
- D. It can create, hide or reverse a correlation

<details>
<summary>Answer</summary>

**D. It can create, hide or reverse a correlation.** It can change r a lot in either direction. One extreme point can create a strong correlation where there is none, hide a real one, or flip the sign. [Longer answer →](https://www.datasciencetrivia.com/questions/how-outliers-affect-the-correlation-coefficient)

</details>

### 133. What does Anscombe's quartet demonstrate?

- A. Small samples often show strong correlations by chance alone
- B. Correlation and regression give different answers on the same data
- C. Summary statistics are more reliable than plots for small datasets
- D. Datasets with near-identical statistics can look nothing alike

<details>
<summary>Answer</summary>

**D. Datasets with near-identical statistics can look nothing alike.** That datasets with nearly identical summary statistics, including the same correlation, can look completely different when plotted. Always graph the data. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-anscombes-quartet)

</details>

### 134. When should you use Spearman's rank correlation instead of Pearson's?

- A. When the relationship is monotonic but not linear
- B. When both variables are roughly normally distributed
- C. When the relationship is linear and both variables are continuous
- D. When one of the two variables is binary

<details>
<summary>Answer</summary>

**A. When the relationship is monotonic but not linear.** When the relationship is monotonic but not linear, when the data are ranks or ordinal, or when outliers would distort Pearson's r. Spearman's is Pearson's correlation computed on the ranks. [Longer answer →](https://www.datasciencetrivia.com/questions/spearman-vs-pearson-correlation)

</details>

### 135. For x = 1, 2, 3, 4, 5 and y = x², what are the Pearson and Spearman correlations?

- A. Pearson's is 1; Spearman's is about 0.98
- B. Both are about 0.98
- C. Spearman's is 1; Pearson's is about 0.98
- D. Both are exactly 1

<details>
<summary>Answer</summary>

**C. Spearman's is 1; Pearson's is about 0.98.** Spearman's is exactly 1 and Pearson's is about 0.98. y always rises with x, so the ranks agree perfectly, but the points curve away from a straight line. [Longer answer →](https://www.datasciencetrivia.com/questions/pearson-and-spearman-correlation-of-a-curve)

</details>

### 136. Is it possible to capture the correlation between a continuous and a categorical variable?

- A. No: correlation is only defined for two continuous variables
- B. Only after binning the continuous variable into categories
- C. Yes: with the Durbin-Watson statistic
- D. Yes: point-biserial correlation, or eta squared from ANOVA

<details>
<summary>Answer</summary>

**D. Yes: point-biserial correlation, or eta squared from ANOVA.** Yes. Use the point-biserial correlation when the category has two levels, or one-way ANOVA with eta squared (the squared correlation ratio) for more levels; Kruskal-Wallis if the data are skewed. ANCOVA answers a different question: it compares group means while adjusting for a continuous covariate. [Longer answer →](https://www.datasciencetrivia.com/questions/is-it-possible-capture-the-correlation-between-continuous-and-categorical-variable)

</details>

### 137. In a sample of 10,000 users, x and y have a correlation of r = 0.03 with a p-value below 0.01. What does that tell you?

- A. A sample this large makes the p-value meaningless
- B. There is good evidence it is not zero, but it is tiny
- C. The two variables are strongly related, but maybe not causally
- D. x explains about 3% of the variance in y

<details>
<summary>Answer</summary>

**B. There is good evidence it is not zero, but it is tiny.** That there is good evidence the population correlation is not zero, and that it is tiny: r² = 0.0009, so x accounts for less than 0.1% of the variance in y. Significant does not mean strong. [Longer answer →](https://www.datasciencetrivia.com/questions/statistically-significant-but-weak-correlation)

</details>

### 138. A company hires its top interview scorers. Among them, scores barely correlate with job performance. Why might scores still predict it for all applicants?

- A. The two measures use different units, which lowers r
- B. Hiring by score narrows the range, which lowers r
- C. The hired are a random sample of applicants, which lowers r
- D. Scores were recorded before performance, which lowers r

<details>
<summary>Answer</summary>

**B. Hiring by score narrows the range, which lowers r.** Range restriction. Only high scorers were hired, so the sample covers a narrow band of scores, and a correlation shrinks when the range of either variable is cut. [Longer answer →](https://www.datasciencetrivia.com/questions/restriction-of-range-and-correlation)

</details>

### 139. Across countries, average income and life expectancy have a correlation of 0.8. What does that say about the correlation among individual people?

- A. It is usually much weaker, since averaging hides variation
- B. It has the opposite sign, since averaging reverses trends
- C. It is usually stronger, since individuals outnumber countries
- D. It is about the same, since group averages are unbiased

<details>
<summary>Answer</summary>

**A. It is usually much weaker, since averaging hides variation.** Very little. The correlation among individuals is usually much weaker and can even have the opposite sign. Reading a group-level correlation as if it held for individuals is the ecological fallacy. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-ecological-fallacy)

</details>

### 140. Why do two unrelated time series often show a strong correlation?

- A. Seasonal swings cancel out when two series are compared
- B. Measurement error is larger in data collected over time
- C. Both trend over time, and any two trends correlate
- D. Longer series always produce stronger correlations

<details>
<summary>Answer</summary>

**C. Both trend over time, and any two trends correlate.** Because both trend over time. Any two series that drift steadily up or down correlate strongly, whether or not they have anything to do with each other. Correlate their period-to-period changes instead. [Longer answer →](https://www.datasciencetrivia.com/questions/spurious-correlation-between-time-series)

</details>

### 141. What is a partial correlation?

- A. The correlation of two variables after controlling for other variables
- B. The share of the variance that two variables have in common
- C. The correlation computed on only one part of the sample
- D. The correlation of one variable with the best linear combination of others

<details>
<summary>Answer</summary>

**A. The correlation of two variables after controlling for other variables.** The correlation between two variables after the linear effect of one or more other variables has been removed from both. It shows how much of their association is left once those controls are accounted for. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-partial-correlation)

</details>

### 142. Why doesn't correlation imply causation?

- A. A confounder or reverse causation can produce a correlation
- B. A real causal effect would give a correlation close to 1
- C. Correlation picks up non-linear links but misses linear ones
- D. Correlation coefficients become unreliable in large samples

<details>
<summary>Answer</summary>

**A. A confounder or reverse causation can produce a correlation.** Because an association can come from a confounder that drives both variables, from causation running the other way, from how the data were selected, or from chance. Only an experiment, or careful causal analysis of observational data, shows that changing one changes the other. [Longer answer →](https://www.datasciencetrivia.com/questions/why-doesnt-correlation-imply-causation)

</details>

## Experiments, bias and causal inference

### 143. What is a confounding variable?

- A. A variable with too many missing values to be used
- B. A variable that influences both the cause and the outcome
- C. A variable that is affected by both the cause and the outcome
- D. A variable on the causal path between cause and outcome

<details>
<summary>Answer</summary>

**B. A variable that influences both the cause and the outcome.** A variable that influences both the independent and the dependent variable, distorting the association between them: it can create a spurious link, hide a real effect or even reverse it. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-confounding-variable)

</details>

### 144. What is Simpson's paradox?

- A. A trend in each subgroup reverses once they are pooled
- B. Two variables correlate although neither causes the other
- C. The average of a sample drifts away from the expected value
- D. A larger sample gives a less accurate estimate

<details>
<summary>Answer</summary>

**A. A trend in each subgroup reverses once they are pooled.** A trend that shows up in every subgroup of the data reverses, or disappears, when the groups are combined. It happens when a third variable is unevenly spread across the groups, so the right answer depends on the causal story, not the arithmetic. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-simpsons-paradox)

</details>

### 145. What is selection bias?

- A. A sample made unrepresentative by how units got into it
- B. A survey question worded to push people toward one answer
- C. An observer whose expectations shape what gets recorded
- D. A model that favors the features chosen first

<details>
<summary>Answer</summary>

**A. A sample made unrepresentative by how units got into it.** Distortion that occurs when the data you analyze are not representative of the population you want to draw conclusions about, because of how units ended up in the sample. Survivorship bias, non-response bias and self-selection are common forms. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-selection-bias)

</details>

### 146. What is survivorship bias?

- A. Giving too much weight to the most recent observations
- B. Trusting the first number you see when estimating a value
- C. Favoring evidence that confirms what you already believe
- D. Drawing conclusions only from the cases that passed a filter

<details>
<summary>Answer</summary>

**D. Drawing conclusions only from the cases that passed a filter.** Survivorship bias is drawing conclusions only from the people or things that made it through some selection process, while ignoring those that didn't. Because the failures are invisible, the survivors look more typical, or more successful, than they really are. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-survivorship-bias)

</details>

### 147. Probability sampling technique in which each sampling unit is a cluster, a group of population elements, rather than a single element.

- A. Systematic sampling
- B. Cluster sampling
- C. Simple random sampling
- D. Stratified sampling

<details>
<summary>Answer</summary>

**B. Cluster sampling.** [Longer answer →](https://www.datasciencetrivia.com/questions/technique-used-to-sample-based-on-a-probability-where-each-sample-unit-is-a-collection-of)

</details>

### 148. What is CUPED in A/B testing?

- A. Reducing variance with pre-experiment data
- B. Stopping an experiment early once the result is significant
- C. Splitting traffic unevenly between control and treatment
- D. Correcting p-values when many metrics are tested at once

<details>
<summary>Answer</summary>

**A. Reducing variance with pre-experiment data.** Controlled-experiment Using Pre-Experiment Data: a variance reduction method that adjusts each user's metric with a covariate measured before the test, usually the same metric from the pre-period. Less variance means narrower confidence intervals, so a test reaches the same power with fewer users. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-cuped-in-a-b-testing)

</details>

### 149. What is difference-in-differences?

- A. Comparing the change over time in treated and control groups
- B. Comparing users just above and just below an assignment cutoff
- C. Differencing a time series twice to make it stationary
- D. Comparing two models by the difference in their error rates

<details>
<summary>Answer</summary>

**A. Comparing the change over time in treated and control groups.** A method that estimates a causal effect by comparing the change over time in a treated group with the change in an untreated group over the same period. Subtracting the control group's change removes trends that affect both groups, such as seasonality. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-difference-in-differences)

</details>

### 150. What is an instrumental variable?

- A. A variable that directly affects both the treatment and the outcome
- B. A variable that the treatment changes on the way to the outcome
- C. A variable that is caused by both the treatment and the outcome
- D. A variable that affects the outcome only through the treatment

<details>
<summary>Answer</summary>

**D. A variable that affects the outcome only through the treatment.** A variable that changes the treatment but affects the outcome only through the treatment, used to estimate a causal effect when unmeasured confounders make a direct comparison biased. The effect is the instrument's effect on the outcome divided by its effect on the treatment. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-an-instrumental-variable)

</details>

### 151. What is regression discontinuity design?

- A. Removing the rows where the regression line has a break
- B. Fitting separate regressions to each cluster of the data
- C. Comparing changes over time in treated and untreated groups
- D. Comparing units just above and just below an assignment cutoff

<details>
<summary>Answer</summary>

**D. Comparing units just above and just below an assignment cutoff.** A causal method for treatments assigned by a cutoff on a score, such as a scholarship for test scores above a threshold. Units just above and just below the cutoff are nearly identical, so a jump in the outcome right at the cutoff estimates the treatment's effect there. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-regression-discontinuity-design)

</details>

## Regression and time series

### 152. What is a residual?

- A. The predicted value minus the mean of the target
- B. The model's intercept when every feature is zero
- C. A data point that lies far from all of the others
- D. The observed value minus the model's predicted value

<details>
<summary>Answer</summary>

**D. The observed value minus the model's predicted value.** It is the difference between the observed value and the value estimated by the model: eᵢ = yᵢ − ŷᵢ. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-residual)

</details>

### 153. What is R-squared?

- A. The share of predictions that fall within one standard deviation
- B. The average squared difference between predictions and targets
- C. The squared correlation between two of the input features
- D. The share of the target's variance that the model explains

<details>
<summary>Answer</summary>

**D. The share of the target's variance that the model explains.** R-squared, the coefficient of determination, is the proportion of variance in the target that the model explains: R² = 1 − SS\_res / SS\_tot. 1 is a perfect fit, 0 is no better than predicting the mean, and on new data it can even be negative. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-r-squared)

</details>

### 154. What is adjusted R-squared?

- A. R-squared penalized for the number of predictors
- B. R-squared computed on the test set instead of the training set
- C. R-squared rescaled so that it lies between −1 and 1
- D. R-squared after outliers have been removed

<details>
<summary>Answer</summary>

**A. R-squared penalized for the number of predictors.** R-squared corrected for the number of predictors: 1 − (1 − R²)(n − 1)/(n − p − 1), with n rows and p predictors. Unlike R², it only rises when a new predictor improves the fit by more than chance would, so it can fall when you add a useless one. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-adjusted-r-squared)

</details>

### 155. What is heteroscedasticity?

- A. The regression's errors are correlated with one another over time
- B. Two or more of the predictors are strongly correlated
- C. The errors do not follow a normal distribution
- D. The spread of a regression's errors changes across the inputs

<details>
<summary>Answer</summary>

**D. The spread of a regression's errors changes across the inputs.** When the spread of a regression's errors changes across the range of the inputs instead of staying constant, which is called homoscedasticity. The coefficient estimates stay unbiased, but the usual standard errors, and so the p-values and confidence intervals, become unreliable. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-heteroscedasticity)

</details>

### 156. What is multicollinearity?

- A. A target with several columns instead of one
- B. Predictors that are strongly correlated with one another
- C. Errors that are correlated with one another over time
- D. Predictors that are strongly correlated with the target

<details>
<summary>Answer</summary>

**B. Predictors that are strongly correlated with one another.** When two or more predictors in a regression are strongly correlated, so the model can't separate their individual effects. Their coefficients get large standard errors and can swing or flip sign between samples, though the predictions are often fine. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-multicollinearity)

</details>

### 157. What is autocorrelation?

- A. The correlation between two different features
- B. The correlation of a series with a lagged copy of itself
- C. The correlation between predictions and their residuals
- D. The correlation of a feature with the target variable

<details>
<summary>Answer</summary>

**B. The correlation of a series with a lagged copy of itself.** It is the correlation of a signal with a delayed copy of itself, as a function of the delay (lag). [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-autocorrelation)

</details>

### 158. What does stationarity in a dataset mean?

- A. Its values never change from one row to the next
- B. Its distribution stays the same, usually over time
- C. Its rows were all collected at the same place
- D. Its features have all been scaled to the same range

<details>
<summary>Answer</summary>

**B. Its distribution stays the same, usually over time.** A property of data in a dataset, in which the data distribution stays constant across one or more dimensions. Most commonly, that dimension is time. [Longer answer →](https://www.datasciencetrivia.com/questions/what-does-stationarity-in-a-dataset-means)

</details>

## Model errors and metrics

### 159. What is the difference between a false positive and a false negative?

- A. FP: a positive called negative. FN: a negative called positive
- B. FP: a negative called positive. FN: a positive called negative
- C. FP: a correct positive. FN: a correct negative
- D. FP: an error in training. FN: an error in testing

<details>
<summary>Answer</summary>

**B. FP: a negative called positive. FN: a positive called negative.** A false positive is a negative case predicted as positive, like a legitimate email sent to spam. A false negative is a positive case predicted as negative, like a missed tumor. In hypothesis testing they are Type I and Type II errors. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-a-false-positive-and-a-false-negative)

</details>

### 160. Precision is the ratio between which two quantities?

- A. True positives over all actual positives
- B. Correct predictions over all predictions
- C. True negatives over all actual negatives
- D. True positives over all predicted positives

<details>
<summary>Answer</summary>

**D. True positives over all predicted positives.** True positives over predicted positives, TP / (TP + FP): of the cases you flagged, how many were right. It says nothing about the positives you missed, so it is read alongside recall, and it is the metric to favour when a false alarm is the costly error. [Longer answer →](https://www.datasciencetrivia.com/questions/precision-is-the-rate-between)

</details>

### 161. What is precision and recall at k?

- A. Precision and recall after k training epochs
- B. Precision and recall of a k-nearest-neighbors classifier
- C. Precision and recall averaged over k cross-validation folds
- D. Precision and recall computed on the top k ranked results

<details>
<summary>Answer</summary>

**D. Precision and recall computed on the top k ranked results.** Ranking metrics. Precision at k is the share of the top k results that are relevant; recall at k is the share of all relevant items that make it into the top k. Both ignore the order inside the top k. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-precision-and-recall-at-k)

</details>

### 162. What is MSE?

- A. The average of the absolute prediction errors
- B. The largest single prediction error in the dataset
- C. The square root of the average squared error
- D. The average of the squared prediction errors

<details>
<summary>Answer</summary>

**D. The average of the squared prediction errors.** Mean squared error: the average of the squared differences between predicted and actual values. Squaring makes every error positive and lets large misses dominate, so MSE is the standard regression loss and is sensitive to outliers. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-mse)

</details>

### 163. What is RMSE?

- A. The mean squared error divided by the variance
- B. The mean of the square roots of the errors
- C. The square root of the mean squared error
- D. The squared value of the mean absolute error

<details>
<summary>Answer</summary>

**C. The square root of the mean squared error.** Root mean squared error: the square root of MSE, which puts the error back in the target's units. Squaring first lets large misses dominate, so RMSE is always at least as large as MAE and more sensitive to outliers; report MAE too when a few extreme rows drive the number. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-rmse)

</details>

## PCA, clustering and divergences

### 164. What is dimensionality reduction?

- A. Representing the data with fewer variables
- B. Removing rows until the dataset fits in memory
- C. Rounding numeric values to fewer decimal places
- D. Grouping similar data points into a small number of clusters

<details>
<summary>Answer</summary>

**A. Representing the data with fewer variables.** It means representing data with fewer variables while keeping most of its useful structure, either by keeping a subset of the original features or by building a few new ones from them. Common techniques are PCA, SVD, LDA, autoencoders, t-SNE and UMAP. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-dimensionality-reduction)

</details>

### 165. Is rotation necessary in PCA?

- A. Yes: rotation is what centers and scales the data
- B. No: PCA components can never be rotated
- C. No: PCA is itself a rotation; a further one is optional
- D. Yes: without varimax the components are not orthogonal

<details>
<summary>Answer</summary>

**C. No: PCA is itself a rotation; a further one is optional.** Not as an extra step: PCA is itself an orthogonal rotation of the axes onto the directions of maximum variance. A further rotation such as varimax is optional and only aids interpretation; it keeps the total explained variance but loses the variance-maximizing order. [Longer answer →](https://www.datasciencetrivia.com/questions/is-rotation-necessary-in-pca)

</details>

### 166. How can we select K for K-means?

- A. Use the elbow method or the silhouette score
- B. Set k to the number of features in the dataset
- C. Let gradient descent learn k along with the centroids
- D. Pick whichever k gives the lowest inertia

<details>
<summary>Answer</summary>

**A. Use the elbow method or the silhouette score.** Start with domain knowledge, then compare a range of k: look for the elbow where inertia stops falling fast, the k with the highest average silhouette score, or the k picked by the gap statistic. If a downstream use defines the segments, let that set k. [Longer answer →](https://www.datasciencetrivia.com/questions/how-can-we-select-k-for-k-means)

</details>

### 167. What is KL divergence?

- A. An asymmetric measure of how one distribution differs from another
- B. The correlation between two probability distributions
- C. The largest vertical gap between two cumulative distribution functions
- D. A symmetric distance between two distributions, bounded by 1

<details>
<summary>Answer</summary>

**A. An asymmetric measure of how one distribution differs from another.** The Kullback-Leibler divergence, KL(P ‖ Q) = Σ P(x) log(P(x) / Q(x)), measures how much information is lost when Q is used to approximate P. It is never negative, is zero only when P = Q, and is not symmetric, so it is not a distance. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-kl-divergence)

</details>

### 168. What is the Jensen-Shannon divergence?

- A. The KL divergence with its two arguments swapped
- B. An asymmetric divergence that is infinite when supports differ
- C. A symmetric, bounded version of KL divergence
- D. A test statistic for comparing two sample means

<details>
<summary>Answer</summary>

**C. A symmetric, bounded version of KL divergence.** A symmetric, bounded measure of the difference between two distributions: the average KL divergence of each from their mixture M = (P + Q) / 2. It is 0 for identical distributions, at most ln 2 (1 bit), and stays finite even when the distributions don't overlap. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-jensen-shannon-divergence)

</details>

---

Spotted a mistake? Open an issue or a pull request against [content/questions.json](../content/questions.json) for a question or its answer, or [content/choices.json](../content/choices.json) for the options.
