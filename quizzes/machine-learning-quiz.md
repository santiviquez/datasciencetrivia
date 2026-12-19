# Machine Learning Quiz: 69 multiple-choice questions with answers

<!-- Generated from content/questions.json and content/choices.json by `npm run export:questions`. Edit the JSON, not this file. -->

All 69 multiple-choice questions of the Machine Learning Quiz from [Data Science Trivia](https://www.datasciencetrivia.com), each with the answer explained. Bias and variance, regularization, metrics, ensembles and encodings.

[Take the quiz on the site](https://www.datasciencetrivia.com/quiz/machine-learning) to be scored: ten questions a round, free, no sign-up.

[All quizzes](README.md)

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

---

Spotted a mistake? Open an issue or a pull request against [content/questions.json](../content/questions.json) for a question or its answer, or [content/choices.json](../content/choices.json) for the options.
