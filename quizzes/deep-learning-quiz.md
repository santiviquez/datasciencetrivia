# Deep Learning Quiz: 49 multiple-choice questions with answers

<!-- Generated from content/questions.json and content/choices.json by `npm run export:questions`. Edit the JSON, not this file. -->

All 49 multiple-choice questions of the Deep Learning Quiz from [Data Science Trivia](https://www.datasciencetrivia.com), each with the answer explained. Activations, gradient descent, regularization and architectures.

[Take the quiz on the site](https://www.datasciencetrivia.com/quiz/deep-learning) to be scored: ten questions a round, free, no sign-up.

[All quizzes](README.md). The same questions with short answers and no options: [Deep Learning questions](../interview-questions/deep-learning.md).

## Topics

- [Training with gradient descent](#training-with-gradient-descent) (11)
- [Activation functions](#activation-functions) (9)
- [Dropout, normalization and capacity](#dropout-normalization-and-capacity) (6)
- [CNNs, RNNs, GANs and autoencoders](#cnns-rnns-gans-and-autoencoders) (9)
- [Transformers, attention and decoding](#transformers-attention-and-decoding) (5)
- [Vision metrics and training methods](#vision-metrics-and-training-methods) (4)
- [Rapid-fire basics](#rapid-fire-basics) (5)

## Training with gradient descent

### 1. What does gradient descent try to minimize?

- A. The training time
- B. The learning rate
- C. The number of weights
- D. The loss function

<details>
<summary>Answer</summary>

**D. The loss function**. A loss function. [Longer answer →](https://www.datasciencetrivia.com/questions/what-does-gradient-descent-tries-to-minimize)

</details>

### 2. What is the difference between batch, mini-batch and stochastic gradient descent?

- A. How the learning rate changes over the course of training
- B. How many examples each weight update uses
- C. How many layers are updated at each step
- D. How the weights are initialized before training

<details>
<summary>Answer</summary>

**B. How many examples each weight update uses**. How many examples each update uses: batch gradient descent uses the whole training set, stochastic gradient descent (SGD) one example, and mini-batch gradient descent a small batch, typically 32 to 512. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-batch-mini-batch-and-stochastic-gradient-descent)

</details>

### 3. What is an epoch?

- A. One complete round of hyperparameter tuning
- B. One weight update computed from a single mini-batch
- C. One full pass over the entire training set
- D. One forward pass through a single layer of the network

<details>
<summary>Answer</summary>

**C. One full pass over the entire training set**. A full training pass over the entire dataset such that each example has been seen once. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-an-epoch)

</details>

### 4. What is a batch?

- A. The examples held out to tune the hyperparameters
- B. The examples processed together for one weight update
- C. A group of layers that share the same weights
- D. A full pass over the entire training set

<details>
<summary>Answer</summary>

**B. The examples processed together for one weight update**. The set of training examples processed together in one forward and one backward pass, producing one weight update. The number of examples in it is the batch size. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-batch)

</details>

### 5. Stochastic Gradient Descent is the proper technique to use when the full dataset doesn’t fit in memory.

- A. False: it must load the full dataset to shuffle it each epoch
- B. False: each update still needs the gradient over the full dataset
- C. True: each update needs only one example or one small batch
- D. True: it compresses the dataset until it fits in memory

<details>
<summary>Answer</summary>

**C. True: each update needs only one example or one small batch**. [Longer answer →](https://www.datasciencetrivia.com/questions/stochastic-gradient-descent-is-the-proper-technique-to-use-when-the-full-dataset-doesnt)

</details>

### 6. Gradient Descent is an algorithm used to minimize overfitting in neural networks.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**. [Longer answer →](https://www.datasciencetrivia.com/questions/gradient-descent-is-an-algorithm-used-to-minimize-overfitting-in-neural-networks)

</details>

### 7. What is AdaGrad?

- A. A scheduler that halves the learning rate every epoch
- B. A regularizer that randomly drops units during each training step
- C. An optimizer that gives each parameter its own learning rate
- D. An optimizer that adds a momentum term to plain gradient descent

<details>
<summary>Answer</summary>

**C. An optimizer that gives each parameter its own learning rate**. A sophisticated gradient descent algorithm that rescales the gradients of each parameter, effectively giving each parameter an independent learning rate. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-adagrad)

</details>

### 8. What is the learning rate?

- A. The step size of each gradient descent update
- B. The fraction of the previous update carried into the next one
- C. The number of passes over the training set
- D. The number of examples used in each update

<details>
<summary>Answer</summary>

**A. The step size of each gradient descent update**. The step size of gradient descent: each update moves the weights by the learning rate times the gradient. Too high and the loss oscillates or diverges; too low and training crawls. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-learning-rate)

</details>

### 9. What if we set all the weights of a neural network to 0?

- A. The network trains normally, only a little more slowly
- B. The gradients explode within the first few updates
- C. The units in each layer all learn the same thing
- D. The network memorizes the training set right away

<details>
<summary>Answer</summary>

**C. The units in each layer all learn the same thing**. The network can't learn useful features: every unit in a layer computes the same output and gets the same gradient, so the symmetry never breaks. With tanh or ReLU the weights don't move at all; with sigmoid they move in lockstep. Use small random weights instead. [Longer answer →](https://www.datasciencetrivia.com/questions/what-if-we-set-all-the-weights-of-a-neural-network-to-0)

</details>

### 10. Initializing a neural network’s weights with zero is our best bet to allow the network to converge.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**: with zero weights every unit in a layer computes the same thing and receives the same gradient, so the symmetry never breaks and the layer behaves like a single neuron. Use small random values scaled to the layer's size: He (variance 2/fan\_in) for ReLU, Xavier (variance 2/(fan\_in + fan\_out)) for tanh. Biases can start at zero. [Longer answer →](https://www.datasciencetrivia.com/questions/initializing-a-neural-networks-weights-with-zero-is-our-best-bet-to-allow-the-network-to)

</details>

### 11. Name three different deep learning frameworks.

- A. NumPy, pandas and Matplotlib
- B. PyTorch, TensorFlow and JAX
- C. scikit-learn, XGBoost and LightGBM
- D. Docker, Kubernetes and Airflow

<details>
<summary>Answer</summary>

**B. PyTorch, TensorFlow and JAX**. Keras is a popular high-level API that runs on top of them; older frameworks include Caffe and Theano. [Longer answer →](https://www.datasciencetrivia.com/questions/name-three-different-deep-learning-frameworks)

</details>

## Activation functions

### 12. Why do we need activation functions?

- A. Without them, the network could not process batches
- B. Without them, the weights would grow without bound
- C. Without them, the gradients could not be computed at all
- D. Without them, stacked layers collapse into one linear map

<details>
<summary>Answer</summary>

**D. Without them, stacked layers collapse into one linear map**. Without a nonlinear activation, stacked layers collapse into one linear map: W₂(W₁x + b₁) + b₂ is just another linear function of x. Activation functions add the nonlinearity that lets a neural network learn complex functions, such as XOR, that no linear model can represent. [Longer answer →](https://www.datasciencetrivia.com/questions/why-do-we-need-activation-functions)

</details>

### 13. In neural networks, an activation function’s most essential role is to decide whether a unit or neuron should fire.

- A. True: each unit either fires fully or stays silent
- B. False: its essential role is to keep outputs between 0 and 1
- C. False: its essential role is to add nonlinearity
- D. True: the firing decision is what lets gradient descent work

<details>
<summary>Answer</summary>

**C. False: its essential role is to add nonlinearity**. The fire-or-not idea comes from early step-function neurons. An activation function's essential role is to add nonlinearity, without which stacked layers collapse into one linear map. [Longer answer →](https://www.datasciencetrivia.com/questions/in-neural-networks-an-activation-functions-most-essential-role-is-to-decide-whether-a)

</details>

### 14. Which activation function follows these rules: If input is negative or zero, output is 0 and if input is positive, output is equal to input.

- A. ReLU
- B. Sigmoid
- C. Tanh
- D. Softmax

<details>
<summary>Answer</summary>

**A. ReLU**, the rectified linear unit, max(0, x). It is cheap and its gradient is exactly 1 on the positive side, so it does not saturate as sigmoid and tanh do, which is much of why deep stacks became trainable. Its failure mode is dead units stuck at zero. [Longer answer →](https://www.datasciencetrivia.com/questions/which-activation-function-follows-these-rules-if-input-is-negative-or-zero-output-is-0)

</details>

### 15. What is ReLU? How is it better than sigmoid?

- A. max(0, x): bounded between 0 and 1, so outputs act as probabilities
- B. max(0, x): no saturation for positive inputs, and cheap to compute
- C. max(0, x): differentiable everywhere, unlike sigmoid
- D. max(0, x): zero-centered outputs, so training converges faster

<details>
<summary>Answer</summary>

**B. max(0, x): no saturation for positive inputs, and cheap to compute**. ReLU, max(0, x), zeroes negative inputs and passes positive ones through. Unlike sigmoid it doesn't saturate for positive inputs, where its gradient is 1, so it greatly reduces vanishing gradients in deep networks, and it is cheaper to compute. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-relu-how-is-it-better-than-sigmoid)

</details>

### 16. What are the problems with sigmoid as an activation function?

- A. It outputs zero for all negative inputs, so units can die
- B. It is unbounded, so activations explode in deep networks
- C. It saturates at both ends, so gradients vanish
- D. It is not differentiable, so backpropagation cannot use it

<details>
<summary>Answer</summary>

**C. It saturates at both ends, so gradients vanish**. It saturates: for large positive or negative inputs its gradient is nearly zero, which causes vanishing gradients in deep networks. Its outputs are also always positive rather than zero-centered. Tanh fixes the centering but still saturates, which is why ReLU took over. [Longer answer →](https://www.datasciencetrivia.com/questions/what-are-the-problems-with-sigmoid-as-an-activation-function)

</details>

### 17. Sigmoid squishes values to be between?

- A. −1 and 1
- B. 0 and 1
- C. 0 and infinity
- D. −1 and 0

<details>
<summary>Answer</summary>

**B. 0 and 1**, which is what makes it the right output layer for a binary probability. Inside a deep network it is a poor choice: gradients vanish once inputs saturate at either tail, and its output is not zero-centered, so ReLU-family activations replaced it in hidden layers. [Longer answer →](https://www.datasciencetrivia.com/questions/sigmoid-squishes-values-to-be-between)

</details>

### 18. Explain what a softmax function does.

- A. Squashes each score independently into the range 0 to 1
- B. Returns the index of the largest score
- C. Turns scores into class probabilities that sum to 1
- D. Sets negative scores to zero and keeps positive ones

<details>
<summary>Answer</summary>

**C. Turns scores into class probabilities that sum to 1**. Provides probabilities for each possible class in a multi-class classification model. The probabilities add up to exactly 1. [Longer answer →](https://www.datasciencetrivia.com/questions/explain-what-a-softmax-function-does)

</details>

### 19. Softmax is an activation function that always returns the input value if it’s positive and zeroes otherwise.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**. [Longer answer →](https://www.datasciencetrivia.com/questions/softmax-is-an-activation-function-that-always-returns-the-input-value-if-its-positive-and)

</details>

### 20. ReLU is an activation function that, given an input vector, generates an output where the sum of the values in the vector is equal to one.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**. [Longer answer →](https://www.datasciencetrivia.com/questions/relu-is-an-activation-function-that-given-an-input-vector-generates-an-output-where-the)

</details>

## Dropout, normalization and capacity

### 21. How does dropout regularization work in deep learning?

- A. Each layer's activations are standardized over the mini-batch
- B. The smallest weights are permanently removed after training
- C. Training stops when the validation loss stops improving
- D. Each unit is zeroed at random during training

<details>
<summary>Answer</summary>

**D. Each unit is zeroed at random during training**. During training, each unit in a layer is set to zero independently with probability p on every forward pass, so each gradient step trains a different random sub-network. At inference no units are dropped. [Longer answer →](https://www.datasciencetrivia.com/questions/how-does-dropout-regularization-works-in-deep-learning)

</details>

### 22. As the dropout ratio used in a neural network increases, the network’s capacity also increases.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**. [Longer answer →](https://www.datasciencetrivia.com/questions/as-the-dropout-ratio-used-in-a-neural-network-increases-the-networks-capacity-also)

</details>

### 23. Dropout is an excellent regularization technique that speeds the training process.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**. [Longer answer →](https://www.datasciencetrivia.com/questions/dropout-is-an-excellent-regularization-technique-that-speeds-the-training-process)

</details>

### 24. Batch Normalization is an efficient backpropagation technique that allows neural networks to learn.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**: it is a normalization layer, not a backpropagation technique. It standardizes each activation across the mini-batch, then rescales with learned parameters, which smooths optimization and allows higher learning rates. Batch statistics also add noise, so it regularizes mildly. [Longer answer →](https://www.datasciencetrivia.com/questions/batch-normalization-is-an-efficient-backpropagation-technique-that-allows-neural-networks)

</details>

### 25. As the number of hidden layers increases in a neural network, its capacity also increases.

- A. True
- B. False

<details>
<summary>Answer</summary>

**A. True**. [Longer answer →](https://www.datasciencetrivia.com/questions/as-the-number-of-hidden-layers-increases-in-a-neural-network-its-capacity-also-increases)

</details>

### 26. A neural network with a single hidden layer is capable of approximating any function.

- A. True: for any function, given a hidden layer as wide as the input
- B. True: for continuous functions, given a wide enough hidden layer
- C. False: universal approximation needs two or more hidden layers
- D. False: a network with one hidden layer cannot represent XOR

<details>
<summary>Answer</summary>

**B. True: for continuous functions, given a wide enough hidden layer**. True with conditions: by the universal approximation theorem, one hidden layer with enough units and a non-polynomial activation can approximate any continuous function on a closed, bounded domain. With no hidden layer, a network only draws linear boundaries and can't even fit XOR. [Longer answer →](https://www.datasciencetrivia.com/questions/a-neural-network-with-a-single-layer-is-capable-of-approximating-any-function)

</details>

## CNNs, RNNs, GANs and autoencoders

### 27. What are the two actors in a convolution operation?

- A. A hidden state and the input at the current step
- B. A filter and a slice of the input matrix
- C. A query vector and a key vector
- D. A pooling window and the feature map under it

<details>
<summary>Answer</summary>

**B. A filter and a slice of the input matrix**. Convolutional filter and a slice of an input matrix. [Longer answer →](https://www.datasciencetrivia.com/questions/which-ones-are-two-actors-in-a-convolutional-operation)

</details>

### 28. What’s pooling in a CNN? Why do we need it?

- A. Downsampling feature maps by summarizing small windows
- B. Padding the input so that filters fit at the borders
- C. Sliding a learned filter across the input
- D. Flattening the feature maps into one long vector

<details>
<summary>Answer</summary>

**A. Downsampling feature maps by summarizing small windows**. Pooling downsamples each feature map by summarizing small windows, usually with the max or the average. It reduces spatial size and computation, lets deeper layers cover a larger part of the input, and makes features somewhat robust to small shifts. It has no learned weights. [Longer answer →](https://www.datasciencetrivia.com/questions/whats-pooling-in-cnn-why-do-we-need-it)

</details>

### 29. Convolutional neural networks are translation invariant.

- A. True: weight sharing strips position information from the features
- B. False: CNNs are invariant to rotation, not to translation
- C. False: convolution is translation equivariant, not invariant
- D. True: the feature maps stay the same when the object moves

<details>
<summary>Answer</summary>

**C. False: convolution is translation equivariant, not invariant**. False as stated: convolution layers are translation equivariant, and pooling makes a CNN only approximately invariant to small shifts. [Longer answer →](https://www.datasciencetrivia.com/questions/convolutional-neural-networks-are-translation-invariant)

</details>

### 30. What is an LSTM?

- A. A feed-forward network that attends over all tokens at once
- B. A recurrent network cell with two gates and no cell state
- C. A convolutional network with skip connections
- D. A recurrent network with a cell state and three gates

<details>
<summary>Answer</summary>

**D. A recurrent network with a cell state and three gates**. A Long Short-Term Memory network: a recurrent neural network with a cell state and three gates (forget, input and output) that decide what to erase, write and expose at each step, which lets it learn dependencies across long sequences. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-lstm)

</details>

### 31. What is a GRU?

- A. An attention layer with several heads run in parallel
- B. A convolutional block with a residual connection
- C. A recurrent cell with two gates and no separate cell state
- D. A recurrent cell with three gates and a separate cell state

<details>
<summary>Answer</summary>

**C. A recurrent cell with two gates and no separate cell state**. A Gated Recurrent Unit: a recurrent neural network cell with two gates, reset and update, and no separate cell state. It is a simpler alternative to the LSTM, with about 25% fewer parameters, and it usually performs about as well. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-gru)

</details>

### 32. Which are the two components of a Generative Adversarial Network?

- A. An encoder and a decoder
- B. A generator and a discriminator
- C. An actor and a critic
- D. A teacher and a student

<details>
<summary>Answer</summary>

**B. A generator and a discriminator**. A generator that turns noise into samples and a discriminator that judges them real or fake, trained against each other in a minimax game. The tension is the point and also the difficulty: unstable training and mode collapse, where the generator serves one convincing output. [Longer answer →](https://www.datasciencetrivia.com/questions/which-are-the-two-components-of-a-generative-adversarial-network)

</details>

### 33. What is the function of the generator in a GAN?

- A. It adds noise to real examples step by step
- B. It creates new examples from random noise
- C. It compresses examples into a small code
- D. It labels each example as real or generated

<details>
<summary>Answer</summary>

**B. It creates new examples from random noise**. It creates new examples. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-function-of-the-generator-in-a-gan)

</details>

### 34. What is the function of the discriminator in a GAN?

- A. It picks the training examples the generator sees
- B. It measures the distance between two embeddings
- C. It creates new examples from random noise
- D. It tells real examples from generated ones

<details>
<summary>Answer</summary>

**D. It tells real examples from generated ones**. Determine whether examples are real or fake. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-function-of-the-discriminator-in-a-gan)

</details>

### 35. What is an autoencoder?

- A. A network that predicts the next token from earlier ones
- B. A network that translates text from one language into another
- C. A network that generates samples to fool a discriminator
- D. A network that learns to reproduce its input through a small code

<details>
<summary>Answer</summary>

**D. A network that learns to reproduce its input through a small code**. A neural network trained to reproduce its input: an encoder compresses it into a small code and a decoder rebuilds it. The input is its own target, so it needs no labels and counts as unsupervised, or self-supervised, learning. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-an-autoencoder)

</details>

## Transformers, attention and decoding

### 36. What is self-attention?

- A. Each token is combined with its nearest neighbors by a filter
- B. Each token is replaced by the plain average of all tokens
- C. Each token is rebuilt as a weighted mix of every token's values
- D. Each token is updated from the previous hidden state only

<details>
<summary>Answer</summary>

**C. Each token is rebuilt as a weighted mix of every token's values**. A layer in which each token builds its new representation as a weighted average of every token's value vector, with the weights set by how well its query matches their keys: softmax(QKᵀ / √dₖ)V. Each token can draw on any other token directly, whatever the distance between them. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-self-attention)

</details>

### 37. What is multi-head attention?

- A. Several attention operations run in parallel, then combined
- B. Several attention layers stacked one after another
- C. One attention operation applied to several sequences
- D. Several copies of the model whose outputs are averaged

<details>
<summary>Answer</summary>

**A. Several attention operations run in parallel, then combined**. Running several attention operations in parallel, each with its own learned projections of the queries, keys and values into a smaller subspace, then concatenating the results and projecting them back. Different heads can track different relationships, such as nearby words, syntax or what a pronoun refers to, within the same layer. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-multi-head-attention)

</details>

### 38. What is positional encoding in transformers?

- A. Information about which sentence each token belongs to
- B. Information about each token's position in the vocabulary
- C. A mask that hides later tokens from each position
- D. Information about each token's position in the sequence

<details>
<summary>Answer</summary>

**D. Information about each token's position in the sequence**. Information about each token's position, added to or mixed into its representation, because self-attention on its own treats the input as an unordered set. The original Transformer added fixed sine and cosine waves of different frequencies; most current LLMs use rotary position embeddings (RoPE) instead. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-positional-encoding-in-transformers)

</details>

### 39. Why did the embedding layers and all sub-layers of the original Transformer (Attention Is All You Need, 2017) need the same output dimension?

- A. Because of the dropout applied to each sub-layer
- B. Because of the softmax in the attention weights
- C. Because of the residual connections
- D. Because of the fixed length of the input

<details>
<summary>Answer</summary>

**C. Because of the residual connections**. [Longer answer →](https://www.datasciencetrivia.com/questions/why-did-the-output-dimension-of-all-the-embedding-and-sublayers-of-original-transformer)

</details>

### 40. What is beam search?

- A. Decoding that samples from the k most probable tokens
- B. Decoding that keeps the k best partial sequences at each step
- C. Decoding that picks the single most probable token at each step
- D. Decoding that samples from the smallest set with probability p

<details>
<summary>Answer</summary>

**B. Decoding that keeps the k best partial sequences at each step**. A decoding method that keeps the k most probable partial sequences, the beam, at each step instead of only the single best next token. It usually finds higher-probability outputs than greedy decoding, which can commit early to a token that leads nowhere, at roughly k times the cost. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-beam-search)

</details>

## Vision metrics and training methods

### 41. What is intersection over union (IoU)?

- A. Area of overlap divided by area of union
- B. Area of overlap divided by area of the prediction
- C. Distance between the centers of the two boxes
- D. Area of union divided by area of overlap

<details>
<summary>Answer</summary>

**A. Area of overlap divided by area of union**. A measure of overlap between a predicted region and the ground truth: the area of their intersection divided by the area of their union. It runs from 0 for no overlap to 1 for a perfect match and is the standard score for detection boxes and segmentation masks. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-intersection-over-union-iou)

</details>

### 42. What is focal loss?

- A. Cross-entropy averaged over the classes instead of the examples
- B. Squared error that turns linear for large errors
- C. Cross-entropy that up-weights easy examples
- D. Cross-entropy that down-weights easy examples

<details>
<summary>Answer</summary>

**D. Cross-entropy that down-weights easy examples**. A version of cross-entropy that down-weights easy examples: FL = −(1 − p\_t)^γ log(p\_t), where p\_t is the probability given to the true class. With γ \> 0, well-classified examples contribute little, so training concentrates on the hard ones; γ = 0 gives back cross-entropy. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-focal-loss)

</details>

### 43. What is contrastive learning?

- A. Pulling related pairs together and pushing unrelated ones apart
- B. Training a small student model to match a larger teacher's outputs
- C. Rebuilding the input from a compressed code
- D. Predicting masked tokens from their context

<details>
<summary>Answer</summary>

**A. Pulling related pairs together and pushing unrelated ones apart**. Learning representations by pulling the embeddings of related pairs together and pushing unrelated ones apart, for example two augmented crops of the same photo, or an image and its caption. It needs no class labels, only a way to say which examples belong together. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-contrastive-learning)

</details>

### 44. What is knowledge distillation?

- A. Training a small student to match a larger teacher's outputs
- B. Removing the weights with the smallest magnitudes
- C. Fine-tuning a pretrained model on a new task
- D. Storing each weight with fewer bits

<details>
<summary>Answer</summary>

**A. Training a small student to match a larger teacher's outputs**. Training a smaller student model to imitate a larger teacher by matching the teacher's full output probabilities, not just the hard labels. The soft probabilities carry extra information, such as which wrong classes are close to the right one, so the student learns more from each example. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-knowledge-distillation)

</details>

## Rapid-fire basics

### 45. A categorical feature is a feature that can only take a limited number of possible values.

- A. True
- B. False

<details>
<summary>Answer</summary>

**A. True**. [Longer answer →](https://www.datasciencetrivia.com/questions/a-categorical-feature-is-a-feature-that-can-only-take-a-limited-number-of-possible-values)

</details>

### 46. One-hot encoding is an excellent solution to transform categorical features with high cardinality.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**. [Longer answer →](https://www.datasciencetrivia.com/questions/one-hot-encoding-is-an-excellent-solution-to-transform-categorical-features-with-high)

</details>

### 47. The type of problem where you need to classify the input into a single class is called multi-class classification.

- A. False: one class per input is multi-label classification
- B. False: one class per input is called one-vs-rest classification
- C. True: though each input may also receive several classes
- D. True: each input gets exactly one of three or more classes

<details>
<summary>Answer</summary>

**D. True: each input gets exactly one of three or more classes**. True, when there are three or more classes: each input gets exactly one label. With two classes it's binary classification; when an input can carry several labels at once, it's multi-label classification. [Longer answer →](https://www.datasciencetrivia.com/questions/the-type-of-problem-where-you-need-to-classify-the-input-into-a-single-class-is-called)

</details>

### 48. Precision is a performance metric that defines a classification model's ability to identify only relevant samples.

- A. True
- B. False

<details>
<summary>Answer</summary>

**A. True**. [Longer answer →](https://www.datasciencetrivia.com/questions/precision-is-a-performance-metric-that-defines-a-classification-models-ability-to)

</details>

### 49. Recall is a performance metric that measures a classification model's ability to identify all relevant samples.

- A. True
- B. False

<details>
<summary>Answer</summary>

**A. True**. [Longer answer →](https://www.datasciencetrivia.com/questions/recall-is-a-performance-metric-that-defines-a-classification-models-ability-to-identify)

</details>

---

Spotted a mistake? Open an issue or a pull request against [content/questions.json](../content/questions.json) for a question or its answer, or [content/choices.json](../content/choices.json) for the options.
