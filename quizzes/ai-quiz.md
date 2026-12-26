# Artificial Intelligence (AI) Quiz: 109 multiple-choice questions with answers

<!-- Generated from content/questions.json and content/choices.json by `npm run export:questions`. Edit the JSON, not this file. -->

All 109 multiple-choice questions of the AI Quiz from [Data Science Trivia](https://www.datasciencetrivia.com), each with the answer explained. Large language models, neural networks and the history of AI.

[Take the quiz on the site](https://www.datasciencetrivia.com/quiz/ai) to be scored: ten questions a round, free, no sign-up.

[All quizzes](README.md). The same questions with short answers and no options: [Generative AI questions](../interview-questions/generative-ai.md), [Deep Learning questions](../interview-questions/deep-learning.md) and [History questions](../interview-questions/history-of-ai.md).

## Topics

**Generative AI**

- [How LLMs work](#how-llms-work) (6)
- [Retrieval-augmented generation](#retrieval-augmented-generation) (5)
- [Prompting and agents](#prompting-and-agents) (5)
- [Post-training and evaluation](#post-training-and-evaluation) (5)
- [Inference efficiency](#inference-efficiency) (5)

**Deep Learning**

- [Training with gradient descent](#training-with-gradient-descent) (11)
- [Activation functions](#activation-functions) (9)
- [Dropout, normalization and capacity](#dropout-normalization-and-capacity) (6)
- [CNNs, RNNs, GANs and autoencoders](#cnns-rnns-gans-and-autoencoders) (9)
- [Transformers, attention and decoding](#transformers-attention-and-decoding) (5)
- [Vision metrics and training methods](#vision-metrics-and-training-methods) (4)
- [Rapid-fire basics](#rapid-fire-basics) (5)

**History**

- [The mathematical roots, 1763 to 1913](#the-mathematical-roots-1763-to-1913) (4)
- [Early AI and the first neural networks, 1950 to 1989](#early-ai-and-the-first-neural-networks-1950-to-1989) (7)
- [Machine learning grows up, 1990 to 2009](#machine-learning-grows-up-1990-to-2009) (11)
- [The deep learning era, 2012 to 2017](#the-deep-learning-era-2012-to-2017) (10)
- [The people](#the-people) (2)

## How LLMs work

### 1. Why did transformers replace RNNs for most NLP tasks?

- A. Transformers have no fixed context limit, unlike RNNs
- B. Attention links any two tokens directly and trains in parallel
- C. Attention costs less than recurrence as sequences get longer
- D. Transformers need far less training data than RNNs

<details>
<summary>Answer</summary>

**B. Attention links any two tokens directly and trains in parallel**. Self-attention lets every token weigh every other token in one parallel step, instead of pushing information down a recurrent chain, so long-range dependencies survive and training parallelises. The cost is attention quadratic in sequence length. [Longer answer →](https://www.datasciencetrivia.com/questions/why-did-transformers-replace-rnns-for-most-nlp-tasks)

</details>

### 2. How does BERT differ from a GPT-style model?

- A. BERT uses recurrent layers; GPT uses attention layers
- B. BERT predicts the next token; GPT fills in masked tokens
- C. BERT is a bidirectional encoder; GPT is a left-to-right decoder
- D. BERT is a left-to-right decoder; GPT is a bidirectional encoder

<details>
<summary>Answer</summary>

**C. BERT is a bidirectional encoder; GPT is a left-to-right decoder**. BERT is an encoder: bidirectional, trained by masking tokens, so every position sees both sides, which suits classification and embeddings, not generation. GPT is a causal decoder trained to predict the next token, which is what enables generation. [Longer answer →](https://www.datasciencetrivia.com/questions/how-does-bert-differ-from-a-gpt-style-model)

</details>

### 3. How does byte pair encoding tokenization work?

- A. It cuts text into fixed two-byte pairs, one token per pair
- B. It maps every character to one token, with no merging at all
- C. It repeatedly merges the most frequent adjacent pair
- D. It splits text on whitespace and keeps the most common words

<details>
<summary>Answer</summary>

**C. It repeatedly merges the most frequent adjacent pair**. Text is cut into subword tokens from a fixed vocabulary; BPE builds that vocabulary from characters up, repeatedly merging the most frequent adjacent pair. So common words are one token, rare and non-English text cost more, and letters are invisible. [Longer answer →](https://www.datasciencetrivia.com/questions/how-does-byte-pair-encoding-tokenization-work)

</details>

### 4. What is an embedding?

- A. A token id that indexes a word in the model's vocabulary
- B. A fixed-length vector placed so that similar meanings are close
- C. A probability distribution over the next token
- D. A compressed copy of a document that can be decoded back to text

<details>
<summary>Answer</summary>

**B. A fixed-length vector placed so that similar meanings are close**. A fixed-length vector for text, an image or audio, placed so similar meanings land near each other, which turns search into a nearest-neighbour lookup. Vectors only compare within one model, and closeness is not relevance, hence rerankers. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-an-embedding)

</details>

### 5. What do temperature, top-p and top-k control?

- A. How many reasoning steps the model takes
- B. How fast the weights change in fine-tuning
- C. How the next token is sampled
- D. How many tokens fit in one prompt

<details>
<summary>Answer</summary>

**C. How the next token is sampled**: temperature flattens or sharpens the distribution, top-k keeps the k likeliest tokens, top-p the smallest set whose mass reaches p. Near zero for extraction and code; raise it only when you want variety. [Longer answer →](https://www.datasciencetrivia.com/questions/what-do-temperature-top-p-and-top-k-control)

</details>

### 6. What are the Chinchilla scaling laws?

- A. Model size should grow much faster than the training tokens
- B. Model size and learning rate should grow in equal proportion
- C. Model size should stay fixed while training tokens grow
- D. Model size and training tokens should grow in equal proportion

<details>
<summary>Answer</summary>

**D. Model size and training tokens should grow in equal proportion**. For a fixed compute budget, a language model's size and its number of training tokens should grow in equal proportion, which works out to roughly 20 training tokens per parameter. Hoffmann and colleagues at DeepMind showed in 2022 that most large models of the time were too big and undertrained. [Longer answer →](https://www.datasciencetrivia.com/questions/what-are-the-chinchilla-scaling-laws)

</details>

## Retrieval-augmented generation

### 7. When do you use RAG instead of fine-tuning?

- A. When the model lacks facts that change or are private
- B. When the model needs lower latency on every request
- C. When the model must run without any external data store
- D. When the model must adopt a fixed tone or a strict output format

<details>
<summary>Answer</summary>

**A. When the model lacks facts that change or are private**. RAG when the model lacks knowledge: facts that change, are private, or need a citation. Fine-tuning when it lacks behaviour: a format, a tone, a narrow task. An index is cheaper to update than weights, so reach for RAG first. [Longer answer →](https://www.datasciencetrivia.com/questions/when-do-you-use-rag-instead-of-fine-tuning)

</details>

### 8. What are the tradeoffs in RAG chunk size?

- A. Small chunks are precise but lose context; large ones blur the match
- B. Small chunks suit long documents; large ones suit short documents
- C. Small chunks keep context but match loosely; large ones match precisely
- D. Small chunks need no overlap; large ones must overlap by half

<details>
<summary>Answer</summary>

**A. Small chunks are precise but lose context; large ones blur the match**. Small chunks retrieve precisely but strip the context that qualifies a fact; large ones keep context but dilute the embedding and spend tokens. Start near a few hundred tokens with some overlap, split on document structure, then tune against an eval set. [Longer answer →](https://www.datasciencetrivia.com/questions/what-are-the-tradeoffs-in-rag-chunk-size)

</details>

### 9. Why combine embeddings with keyword search?

- A. Embeddings match paraphrase; keywords match rare exact strings
- B. Embeddings only work in English; keywords cover other languages
- C. Embeddings cannot rank results; keywords supply the ordering
- D. Embeddings match exact strings; keywords match paraphrase

<details>
<summary>Answer</summary>

**A. Embeddings match paraphrase; keywords match rare exact strings**. Because they fail differently: embeddings match paraphrase but miss rare exact strings like error codes and part numbers, while BM25 matches those tokens and misses paraphrase. Hybrid search fuses both rankings, usually with a reranker on top. [Longer answer →](https://www.datasciencetrivia.com/questions/why-combine-embeddings-with-keyword-search)

</details>

### 10. How do you evaluate a RAG system?

- A. Score the model's perplexity on the retrieved documents
- B. Score retrieval alone and assume the answer follows from it
- C. Score the final answer for fluency and length
- D. Score retrieval and generation separately

<details>
<summary>Answer</summary>

**D. Score retrieval and generation separately**. Retrieval and generation separately. Retrieval: recall@k and nDCG on labelled question-document pairs. Generation: faithfulness (every claim supported by the context), relevance and citations. Many bad answers are retrieval failures. [Longer answer →](https://www.datasciencetrivia.com/questions/how-do-you-evaluate-a-rag-system)

</details>

### 11. Why is a bigger context window not always the answer?

- A. Long prompts make the model forget what it learned in training
- B. Long prompts are billed at the higher output-token rate
- C. Tokens cost money and latency, and mid-prompt details get missed
- D. Providers silently truncate any prompt beyond a few thousand tokens

<details>
<summary>Answer</summary>

**C. Tokens cost money and latency, and mid-prompt details get missed**. Tokens cost money and latency, and accuracy sags for material buried mid-prompt. Retrieving the 2k tokens that matter usually beats pasting 200k. Long windows are for genuinely long documents; prompt caching makes a stable prefix cheaper, not free. [Longer answer →](https://www.datasciencetrivia.com/questions/why-is-a-bigger-context-window-not-always-the-answer)

</details>

## Prompting and agents

### 12. Prompt, system prompt, tools: what does each do?

- A. System: durable rules. User: the request. Tools: code the model runs
- B. System: the request. User: durable rules. Tools: schemas it can call
- C. System: durable rules. User: the request. Tools: schemas it can call
- D. System: hidden reasoning. User: the request. Tools: stored memories

<details>
<summary>Answer</summary>

**C. System: durable rules. User: the request. Tools: schemas it can call**. The system prompt sets durable role, rules and output format; the user prompt carries the request; tool definitions are schemas the model can call so your code fetches data or acts. The model never runs a tool itself: your application does, or the provider for hosted tools like web search. [Longer answer →](https://www.datasciencetrivia.com/questions/prompt-system-prompt-tools-what-does-each-do)

</details>

### 13. When do few-shot examples beat zero-shot prompting?

- A. When the model's weights need updating for a new domain
- B. When the prompt has to stay as short and cheap as possible
- C. When the output format or rule is easier to show than to describe
- D. When the task needs facts newer than the training data

<details>
<summary>Answer</summary>

**C. When the output format or rule is easier to show than to describe**. When the output format or labelling rule is easier to show than to describe: examples let the model infer the pattern in context, with no weight updates. They cost tokens on every call and can bias style, so add them where an eval shows a gain. [Longer answer →](https://www.datasciencetrivia.com/questions/when-do-few-shot-examples-beat-zero-shot-prompting)

</details>

### 14. What is chain-of-thought prompting?

- A. Feeding one model's answer into another model as its prompt
- B. Giving the model a few example answers with no reasoning shown
- C. Letting the model call tools in a loop until the task is done
- D. Asking the model to write out its reasoning before the answer

<details>
<summary>Answer</summary>

**D. Asking the model to write out its reasoning before the answer**. Prompting a model to write out intermediate reasoning steps before its final answer, either by showing worked examples or by adding an instruction such as "Let's think step by step". It improves accuracy on multi-step problems such as arithmetic and logic, at the cost of more output tokens. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-chain-of-thought-prompting)

</details>

### 15. What actually reduces hallucinations?

- A. Raising the temperature so the model explores more answers
- B. Grounding answers in retrieved sources and tool results
- C. Instructing the model firmly not to make anything up
- D. Lengthening the system prompt with a list of banned topics

<details>
<summary>Answer</summary>

**B. Grounding answers in retrieved sources and tool results**. Grounding, not scolding: retrieval with citations, permission to answer that it does not know, tool calls for facts and arithmetic, and a verification pass. The model optimises for the likeliest next token, not for truth, so instructions alone will not. [Longer answer →](https://www.datasciencetrivia.com/questions/what-actually-reduces-hallucinations)

</details>

### 16. When should you build a workflow instead of an agent?

- A. When the steps are known ahead of time
- B. When flexibility matters more than cost and latency
- C. When the next step depends on intermediate results
- D. When the task needs more than one tool

<details>
<summary>Answer</summary>

**A. When the steps are known ahead of time**. Whenever the steps are known ahead of time. A fixed sequence of model calls and code is cheaper, faster and testable, and you can see which step broke. An agent earns its loop only when the next action depends on intermediate results. [Longer answer →](https://www.datasciencetrivia.com/questions/when-should-you-build-a-workflow-instead-of-an-agent)

</details>

## Post-training and evaluation

### 17. What does RLHF change about a base model?

- A. Its behaviour, steered toward what human raters prefer
- B. Its context window, which grows with each round of feedback
- C. Its knowledge, by adding facts published after training
- D. Its tokenizer, retrained on text written by human raters

<details>
<summary>Answer</summary>

**A. Its behaviour, steered toward what human raters prefer**. Behaviour, not knowledge. Supervised fine-tuning on demonstrations, then a reward model trained on human preference pairs, then policy optimisation against it with a KL penalty to stay near the SFT model. DPO skips the reward model. [Longer answer →](https://www.datasciencetrivia.com/questions/what-does-rlhf-change-about-a-base-model)

</details>

### 18. What is DPO?

- A. Preference fine-tuning with a reward model and PPO
- B. Preference fine-tuning with no separate reward model
- C. Prompt compression that drops the least useful tokens
- D. Distillation of a large policy into a smaller one

<details>
<summary>Answer</summary>

**B. Preference fine-tuning with no separate reward model**. Direct preference optimization: aligning a language model to human preferences by training directly on pairs of preferred and rejected answers with a simple classification-style loss. It targets the same objective as RLHF without training a separate reward model or running reinforcement learning. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-dpo)

</details>

### 19. What is LoRA?

- A. Fine-tuning that freezes the weights and learns a low-rank update
- B. Fine-tuning that updates every weight at a low learning rate
- C. Fine-tuning that freezes the weights and learns soft prompt vectors
- D. Quantization that stores each weight at a lower precision

<details>
<summary>Answer</summary>

**A. Fine-tuning that freezes the weights and learns a low-rank update**. Low-rank adaptation: a fine-tuning method that freezes a model's weights and learns a small low-rank update for chosen weight matrices, W + BA. It trains a fraction of a percent of the parameters, and the update can be merged into W afterwards, so inference costs nothing extra. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-lora)

</details>

### 20. What is LLM-as-a-judge?

- A. Using a strong model to grade other models' outputs
- B. Using human raters to grade a model's outputs
- C. Using a model to decide which tool an agent should call
- D. Using a classifier to block unsafe prompts before they run

<details>
<summary>Answer</summary>

**A. Using a strong model to grade other models' outputs**. Using a strong language model to grade outputs, either scoring one answer against a rubric or picking the better of two. It scales the evaluation of open-ended text, where exact-match metrics fail, but the judge has biases you have to measure against human labels. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-llm-as-a-judge)

</details>

### 21. What are BLEU and ROUGE scores?

- A. Human rating scales: BLEU for fluency, ROUGE for faithfulness
- B. Embedding similarity metrics: BLEU for code, ROUGE for prose
- C. N-gram overlap metrics: BLEU leans on precision, ROUGE on recall
- D. N-gram overlap metrics: BLEU leans on recall, ROUGE on precision

<details>
<summary>Answer</summary>

**C. N-gram overlap metrics: BLEU leans on precision, ROUGE on recall**. Metrics that score generated text by its n-gram overlap with reference texts. BLEU, built for machine translation, is precision-oriented: how many of the output's n-grams appear in the references. ROUGE, built for summarization, is recall-oriented: how many of the reference's n-grams the output recovers. [Longer answer →](https://www.datasciencetrivia.com/questions/what-are-bleu-and-rouge-scores)

</details>

## Inference efficiency

### 22. What is the KV cache, and why does it cap concurrency?

- A. Saved attention keys and values per request; they fill GPU memory
- B. Saved model weights per request; they fill the disk
- C. Saved embeddings of retrieved documents; they fill the index
- D. Saved key-value pairs of prompts and replies; they fill the database

<details>
<summary>Answer</summary>

**A. Saved attention keys and values per request; they fill GPU memory**. Attention keys and values for the prefix, cached per layer, so each new token attends over saved state instead of recomputing the sequence. The cache grows with batch size, sequence length and layers, so GPU memory rather than compute limits throughput. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-kv-cache-and-why-does-it-cap-concurrency)

</details>

### 23. What is grouped-query attention?

- A. Queries are batched together so they share one forward pass
- B. Groups of query heads share one key head and one value head
- C. All heads share a single query projection but keep their own keys
- D. Each head attends only to a fixed group of nearby tokens

<details>
<summary>Answer</summary>

**B. Groups of query heads share one key head and one value head**. An attention variant in which groups of query heads share one key head and one value head. It shrinks the KV cache, and the memory traffic of generating each token, by the group size while keeping quality close to full multi-head attention. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-grouped-query-attention)

</details>

### 24. What is FlashAttention?

- A. Exact attention computed in tiles, never storing the full matrix
- B. Exact attention with keys and values shared across groups of heads
- C. Attention results cached so earlier tokens are not recomputed
- D. Approximate attention that only looks at a window of nearby tokens

<details>
<summary>Answer</summary>

**A. Exact attention computed in tiles, never storing the full matrix**. An exact implementation of attention that is faster because it never writes the full n × n attention matrix to GPU memory. It computes attention in tiles that fit in fast on-chip memory, using an online softmax, so it moves far less data and its memory use grows linearly with sequence length. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-flashattention)

</details>

### 25. What is speculative decoding?

- A. A large model drafts tokens and a small model corrects them
- B. The model predicts the user's next question and caches the answer
- C. The model generates several answers and a judge picks the best
- D. A small model drafts tokens and the large model verifies them

<details>
<summary>Answer</summary>

**D. A small model drafts tokens and the large model verifies them**. A way to speed up LLM generation: a small draft model proposes several tokens, and the large model checks all of them in one forward pass, keeping the longest accepted run. With the right acceptance rule the output follows exactly the large model's distribution, so it gets faster with no loss in quality. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-speculative-decoding)

</details>

### 26. What is a mixture of experts (MoE) model?

- A. A small model drafts and a large one checks the draft
- B. A router sends each token to a few of many expert sub-networks
- C. One fine-tuned model per task, chosen by a keyword in the prompt
- D. Several expert models answer the prompt and a majority vote decides

<details>
<summary>Answer</summary>

**B. A router sends each token to a few of many expert sub-networks**. A model whose feed-forward layers are split into many expert networks, with a router that sends each token to only a few of them. Total parameters can grow without a matching rise in compute per token, so an MoE model gets more capacity for a given inference cost. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-mixture-of-experts-moe-model)

</details>

## Training with gradient descent

### 27. What does gradient descent try to minimize?

- A. The training time
- B. The learning rate
- C. The number of weights
- D. The loss function

<details>
<summary>Answer</summary>

**D. The loss function**. A loss function. [Longer answer →](https://www.datasciencetrivia.com/questions/what-does-gradient-descent-tries-to-minimize)

</details>

### 28. What is the difference between batch, mini-batch and stochastic gradient descent?

- A. How the learning rate changes over the course of training
- B. How many examples each weight update uses
- C. How many layers are updated at each step
- D. How the weights are initialized before training

<details>
<summary>Answer</summary>

**B. How many examples each weight update uses**. How many examples each update uses: batch gradient descent uses the whole training set, stochastic gradient descent (SGD) one example, and mini-batch gradient descent a small batch, typically 32 to 512. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-difference-between-batch-mini-batch-and-stochastic-gradient-descent)

</details>

### 29. What is an epoch?

- A. One complete round of hyperparameter tuning
- B. One weight update computed from a single mini-batch
- C. One full pass over the entire training set
- D. One forward pass through a single layer of the network

<details>
<summary>Answer</summary>

**C. One full pass over the entire training set**. A full training pass over the entire dataset such that each example has been seen once. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-an-epoch)

</details>

### 30. What is a batch?

- A. The examples held out to tune the hyperparameters
- B. The examples processed together for one weight update
- C. A group of layers that share the same weights
- D. A full pass over the entire training set

<details>
<summary>Answer</summary>

**B. The examples processed together for one weight update**. The set of training examples processed together in one forward and one backward pass, producing one weight update. The number of examples in it is the batch size. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-a-batch)

</details>

### 31. Stochastic Gradient Descent is the proper technique to use when the full dataset doesn’t fit in memory.

- A. False: it must load the full dataset to shuffle it each epoch
- B. False: each update still needs the gradient over the full dataset
- C. True: each update needs only one example or one small batch
- D. True: it compresses the dataset until it fits in memory

<details>
<summary>Answer</summary>

**C. True: each update needs only one example or one small batch**. [Longer answer →](https://www.datasciencetrivia.com/questions/stochastic-gradient-descent-is-the-proper-technique-to-use-when-the-full-dataset-doesnt)

</details>

### 32. Gradient Descent is an algorithm used to minimize overfitting in neural networks.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**. [Longer answer →](https://www.datasciencetrivia.com/questions/gradient-descent-is-an-algorithm-used-to-minimize-overfitting-in-neural-networks)

</details>

### 33. What is AdaGrad?

- A. A scheduler that halves the learning rate every epoch
- B. A regularizer that randomly drops units during each training step
- C. An optimizer that gives each parameter its own learning rate
- D. An optimizer that adds a momentum term to plain gradient descent

<details>
<summary>Answer</summary>

**C. An optimizer that gives each parameter its own learning rate**. A sophisticated gradient descent algorithm that rescales the gradients of each parameter, effectively giving each parameter an independent learning rate. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-adagrad)

</details>

### 34. What is the learning rate?

- A. The step size of each gradient descent update
- B. The fraction of the previous update carried into the next one
- C. The number of passes over the training set
- D. The number of examples used in each update

<details>
<summary>Answer</summary>

**A. The step size of each gradient descent update**. The step size of gradient descent: each update moves the weights by the learning rate times the gradient. Too high and the loss oscillates or diverges; too low and training crawls. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-learning-rate)

</details>

### 35. What if we set all the weights of a neural network to 0?

- A. The network trains normally, only a little more slowly
- B. The gradients explode within the first few updates
- C. The units in each layer all learn the same thing
- D. The network memorizes the training set right away

<details>
<summary>Answer</summary>

**C. The units in each layer all learn the same thing**. The network can't learn useful features: every unit in a layer computes the same output and gets the same gradient, so the symmetry never breaks. With tanh or ReLU the weights don't move at all; with sigmoid they move in lockstep. Use small random weights instead. [Longer answer →](https://www.datasciencetrivia.com/questions/what-if-we-set-all-the-weights-of-a-neural-network-to-0)

</details>

### 36. Initializing a neural network’s weights with zero is our best bet to allow the network to converge.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**: with zero weights every unit in a layer computes the same thing and receives the same gradient, so the symmetry never breaks and the layer behaves like a single neuron. Use small random values scaled to the layer's size: He (variance 2/fan\_in) for ReLU, Xavier (variance 2/(fan\_in + fan\_out)) for tanh. Biases can start at zero. [Longer answer →](https://www.datasciencetrivia.com/questions/initializing-a-neural-networks-weights-with-zero-is-our-best-bet-to-allow-the-network-to)

</details>

### 37. Name three different deep learning frameworks.

- A. NumPy, pandas and Matplotlib
- B. PyTorch, TensorFlow and JAX
- C. scikit-learn, XGBoost and LightGBM
- D. Docker, Kubernetes and Airflow

<details>
<summary>Answer</summary>

**B. PyTorch, TensorFlow and JAX**. Keras is a popular high-level API that runs on top of them; older frameworks include Caffe and Theano. [Longer answer →](https://www.datasciencetrivia.com/questions/name-three-different-deep-learning-frameworks)

</details>

## Activation functions

### 38. Why do we need activation functions?

- A. Without them, the network could not process batches
- B. Without them, the weights would grow without bound
- C. Without them, the gradients could not be computed at all
- D. Without them, stacked layers collapse into one linear map

<details>
<summary>Answer</summary>

**D. Without them, stacked layers collapse into one linear map**. Without a nonlinear activation, stacked layers collapse into one linear map: W₂(W₁x + b₁) + b₂ is just another linear function of x. Activation functions add the nonlinearity that lets a neural network learn complex functions, such as XOR, that no linear model can represent. [Longer answer →](https://www.datasciencetrivia.com/questions/why-do-we-need-activation-functions)

</details>

### 39. In neural networks, an activation function’s most essential role is to decide whether a unit or neuron should fire.

- A. True: each unit either fires fully or stays silent
- B. False: its essential role is to keep outputs between 0 and 1
- C. False: its essential role is to add nonlinearity
- D. True: the firing decision is what lets gradient descent work

<details>
<summary>Answer</summary>

**C. False: its essential role is to add nonlinearity**. The fire-or-not idea comes from early step-function neurons. An activation function's essential role is to add nonlinearity, without which stacked layers collapse into one linear map. [Longer answer →](https://www.datasciencetrivia.com/questions/in-neural-networks-an-activation-functions-most-essential-role-is-to-decide-whether-a)

</details>

### 40. Which activation function follows these rules: If input is negative or zero, output is 0 and if input is positive, output is equal to input.

- A. ReLU
- B. Sigmoid
- C. Tanh
- D. Softmax

<details>
<summary>Answer</summary>

**A. ReLU**, the rectified linear unit, max(0, x). It is cheap and its gradient is exactly 1 on the positive side, so it does not saturate as sigmoid and tanh do, which is much of why deep stacks became trainable. Its failure mode is dead units stuck at zero. [Longer answer →](https://www.datasciencetrivia.com/questions/which-activation-function-follows-these-rules-if-input-is-negative-or-zero-output-is-0)

</details>

### 41. What is ReLU? How is it better than sigmoid?

- A. max(0, x): bounded between 0 and 1, so outputs act as probabilities
- B. max(0, x): no saturation for positive inputs, and cheap to compute
- C. max(0, x): differentiable everywhere, unlike sigmoid
- D. max(0, x): zero-centered outputs, so training converges faster

<details>
<summary>Answer</summary>

**B. max(0, x): no saturation for positive inputs, and cheap to compute**. ReLU, max(0, x), zeroes negative inputs and passes positive ones through. Unlike sigmoid it doesn't saturate for positive inputs, where its gradient is 1, so it greatly reduces vanishing gradients in deep networks, and it is cheaper to compute. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-relu-how-is-it-better-than-sigmoid)

</details>

### 42. What are the problems with sigmoid as an activation function?

- A. It outputs zero for all negative inputs, so units can die
- B. It is unbounded, so activations explode in deep networks
- C. It saturates at both ends, so gradients vanish
- D. It is not differentiable, so backpropagation cannot use it

<details>
<summary>Answer</summary>

**C. It saturates at both ends, so gradients vanish**. It saturates: for large positive or negative inputs its gradient is nearly zero, which causes vanishing gradients in deep networks. Its outputs are also always positive rather than zero-centered. Tanh fixes the centering but still saturates, which is why ReLU took over. [Longer answer →](https://www.datasciencetrivia.com/questions/what-are-the-problems-with-sigmoid-as-an-activation-function)

</details>

### 43. Sigmoid squishes values to be between?

- A. −1 and 1
- B. 0 and 1
- C. 0 and infinity
- D. −1 and 0

<details>
<summary>Answer</summary>

**B. 0 and 1**, which is what makes it the right output layer for a binary probability. Inside a deep network it is a poor choice: gradients vanish once inputs saturate at either tail, and its output is not zero-centered, so ReLU-family activations replaced it in hidden layers. [Longer answer →](https://www.datasciencetrivia.com/questions/sigmoid-squishes-values-to-be-between)

</details>

### 44. Explain what a softmax function does.

- A. Squashes each score independently into the range 0 to 1
- B. Returns the index of the largest score
- C. Turns scores into class probabilities that sum to 1
- D. Sets negative scores to zero and keeps positive ones

<details>
<summary>Answer</summary>

**C. Turns scores into class probabilities that sum to 1**. Provides probabilities for each possible class in a multi-class classification model. The probabilities add up to exactly 1. [Longer answer →](https://www.datasciencetrivia.com/questions/explain-what-a-softmax-function-does)

</details>

### 45. Softmax is an activation function that always returns the input value if it’s positive and zeroes otherwise.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**. [Longer answer →](https://www.datasciencetrivia.com/questions/softmax-is-an-activation-function-that-always-returns-the-input-value-if-its-positive-and)

</details>

### 46. ReLU is an activation function that, given an input vector, generates an output where the sum of the values in the vector is equal to one.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**. [Longer answer →](https://www.datasciencetrivia.com/questions/relu-is-an-activation-function-that-given-an-input-vector-generates-an-output-where-the)

</details>

## Dropout, normalization and capacity

### 47. How does dropout regularization work in deep learning?

- A. Each layer's activations are standardized over the mini-batch
- B. The smallest weights are permanently removed after training
- C. Training stops when the validation loss stops improving
- D. Each unit is zeroed at random during training

<details>
<summary>Answer</summary>

**D. Each unit is zeroed at random during training**. During training, each unit in a layer is set to zero independently with probability p on every forward pass, so each gradient step trains a different random sub-network. At inference no units are dropped. [Longer answer →](https://www.datasciencetrivia.com/questions/how-does-dropout-regularization-works-in-deep-learning)

</details>

### 48. As the dropout ratio used in a neural network increases, the network’s capacity also increases.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**. [Longer answer →](https://www.datasciencetrivia.com/questions/as-the-dropout-ratio-used-in-a-neural-network-increases-the-networks-capacity-also)

</details>

### 49. Dropout is an excellent regularization technique that speeds the training process.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**. [Longer answer →](https://www.datasciencetrivia.com/questions/dropout-is-an-excellent-regularization-technique-that-speeds-the-training-process)

</details>

### 50. Batch Normalization is an efficient backpropagation technique that allows neural networks to learn.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**: it is a normalization layer, not a backpropagation technique. It standardizes each activation across the mini-batch, then rescales with learned parameters, which smooths optimization and allows higher learning rates. Batch statistics also add noise, so it regularizes mildly. [Longer answer →](https://www.datasciencetrivia.com/questions/batch-normalization-is-an-efficient-backpropagation-technique-that-allows-neural-networks)

</details>

### 51. As the number of hidden layers increases in a neural network, its capacity also increases.

- A. True
- B. False

<details>
<summary>Answer</summary>

**A. True**. [Longer answer →](https://www.datasciencetrivia.com/questions/as-the-number-of-hidden-layers-increases-in-a-neural-network-its-capacity-also-increases)

</details>

### 52. A neural network with a single hidden layer is capable of approximating any function.

- A. True: for any function, given a hidden layer as wide as the input
- B. True: for continuous functions, given a wide enough hidden layer
- C. False: universal approximation needs two or more hidden layers
- D. False: a network with one hidden layer cannot represent XOR

<details>
<summary>Answer</summary>

**B. True: for continuous functions, given a wide enough hidden layer**. True with conditions: by the universal approximation theorem, one hidden layer with enough units and a non-polynomial activation can approximate any continuous function on a closed, bounded domain. With no hidden layer, a network only draws linear boundaries and can't even fit XOR. [Longer answer →](https://www.datasciencetrivia.com/questions/a-neural-network-with-a-single-layer-is-capable-of-approximating-any-function)

</details>

## CNNs, RNNs, GANs and autoencoders

### 53. What are the two actors in a convolution operation?

- A. A hidden state and the input at the current step
- B. A filter and a slice of the input matrix
- C. A query vector and a key vector
- D. A pooling window and the feature map under it

<details>
<summary>Answer</summary>

**B. A filter and a slice of the input matrix**. Convolutional filter and a slice of an input matrix. [Longer answer →](https://www.datasciencetrivia.com/questions/which-ones-are-two-actors-in-a-convolutional-operation)

</details>

### 54. What’s pooling in a CNN? Why do we need it?

- A. Downsampling feature maps by summarizing small windows
- B. Padding the input so that filters fit at the borders
- C. Sliding a learned filter across the input
- D. Flattening the feature maps into one long vector

<details>
<summary>Answer</summary>

**A. Downsampling feature maps by summarizing small windows**. Pooling downsamples each feature map by summarizing small windows, usually with the max or the average. It reduces spatial size and computation, lets deeper layers cover a larger part of the input, and makes features somewhat robust to small shifts. It has no learned weights. [Longer answer →](https://www.datasciencetrivia.com/questions/whats-pooling-in-cnn-why-do-we-need-it)

</details>

### 55. Convolutional neural networks are translation invariant.

- A. True: weight sharing strips position information from the features
- B. False: CNNs are invariant to rotation, not to translation
- C. False: convolution is translation equivariant, not invariant
- D. True: the feature maps stay the same when the object moves

<details>
<summary>Answer</summary>

**C. False: convolution is translation equivariant, not invariant**. False as stated: convolution layers are translation equivariant, and pooling makes a CNN only approximately invariant to small shifts. [Longer answer →](https://www.datasciencetrivia.com/questions/convolutional-neural-networks-are-translation-invariant)

</details>

### 56. What is an LSTM?

- A. A feed-forward network that attends over all tokens at once
- B. A recurrent network cell with two gates and no cell state
- C. A convolutional network with skip connections
- D. A recurrent network with a cell state and three gates

<details>
<summary>Answer</summary>

**D. A recurrent network with a cell state and three gates**. A Long Short-Term Memory network: a recurrent neural network with a cell state and three gates (forget, input and output) that decide what to erase, write and expose at each step, which lets it learn dependencies across long sequences. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-lstm)

</details>

### 57. What is a GRU?

- A. An attention layer with several heads run in parallel
- B. A convolutional block with a residual connection
- C. A recurrent cell with two gates and no separate cell state
- D. A recurrent cell with three gates and a separate cell state

<details>
<summary>Answer</summary>

**C. A recurrent cell with two gates and no separate cell state**. A Gated Recurrent Unit: a recurrent neural network cell with two gates, reset and update, and no separate cell state. It is a simpler alternative to the LSTM, with about 25% fewer parameters, and it usually performs about as well. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-gru)

</details>

### 58. Which are the two components of a Generative Adversarial Network?

- A. An encoder and a decoder
- B. A generator and a discriminator
- C. An actor and a critic
- D. A teacher and a student

<details>
<summary>Answer</summary>

**B. A generator and a discriminator**. A generator that turns noise into samples and a discriminator that judges them real or fake, trained against each other in a minimax game. The tension is the point and also the difficulty: unstable training and mode collapse, where the generator serves one convincing output. [Longer answer →](https://www.datasciencetrivia.com/questions/which-are-the-two-components-of-a-generative-adversarial-network)

</details>

### 59. What is the function of the generator in a GAN?

- A. It adds noise to real examples step by step
- B. It creates new examples from random noise
- C. It compresses examples into a small code
- D. It labels each example as real or generated

<details>
<summary>Answer</summary>

**B. It creates new examples from random noise**. It creates new examples. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-function-of-the-generator-in-a-gan)

</details>

### 60. What is the function of the discriminator in a GAN?

- A. It picks the training examples the generator sees
- B. It measures the distance between two embeddings
- C. It creates new examples from random noise
- D. It tells real examples from generated ones

<details>
<summary>Answer</summary>

**D. It tells real examples from generated ones**. Determine whether examples are real or fake. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-function-of-the-discriminator-in-a-gan)

</details>

### 61. What is an autoencoder?

- A. A network that predicts the next token from earlier ones
- B. A network that translates text from one language into another
- C. A network that generates samples to fool a discriminator
- D. A network that learns to reproduce its input through a small code

<details>
<summary>Answer</summary>

**D. A network that learns to reproduce its input through a small code**. A neural network trained to reproduce its input: an encoder compresses it into a small code and a decoder rebuilds it. The input is its own target, so it needs no labels and counts as unsupervised, or self-supervised, learning. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-an-autoencoder)

</details>

## Transformers, attention and decoding

### 62. What is self-attention?

- A. Each token is combined with its nearest neighbors by a filter
- B. Each token is replaced by the plain average of all tokens
- C. Each token is rebuilt as a weighted mix of every token's values
- D. Each token is updated from the previous hidden state only

<details>
<summary>Answer</summary>

**C. Each token is rebuilt as a weighted mix of every token's values**. A layer in which each token builds its new representation as a weighted average of every token's value vector, with the weights set by how well its query matches their keys: softmax(QKᵀ / √dₖ)V. Each token can draw on any other token directly, whatever the distance between them. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-self-attention)

</details>

### 63. What is multi-head attention?

- A. Several attention operations run in parallel, then combined
- B. Several attention layers stacked one after another
- C. One attention operation applied to several sequences
- D. Several copies of the model whose outputs are averaged

<details>
<summary>Answer</summary>

**A. Several attention operations run in parallel, then combined**. Running several attention operations in parallel, each with its own learned projections of the queries, keys and values into a smaller subspace, then concatenating the results and projecting them back. Different heads can track different relationships, such as nearby words, syntax or what a pronoun refers to, within the same layer. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-multi-head-attention)

</details>

### 64. What is positional encoding in transformers?

- A. Information about which sentence each token belongs to
- B. Information about each token's position in the vocabulary
- C. A mask that hides later tokens from each position
- D. Information about each token's position in the sequence

<details>
<summary>Answer</summary>

**D. Information about each token's position in the sequence**. Information about each token's position, added to or mixed into its representation, because self-attention on its own treats the input as an unordered set. The original Transformer added fixed sine and cosine waves of different frequencies; most current LLMs use rotary position embeddings (RoPE) instead. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-positional-encoding-in-transformers)

</details>

### 65. Why did the embedding layers and all sub-layers of the original Transformer (Attention Is All You Need, 2017) need the same output dimension?

- A. Because of the dropout applied to each sub-layer
- B. Because of the softmax in the attention weights
- C. Because of the residual connections
- D. Because of the fixed length of the input

<details>
<summary>Answer</summary>

**C. Because of the residual connections**. [Longer answer →](https://www.datasciencetrivia.com/questions/why-did-the-output-dimension-of-all-the-embedding-and-sublayers-of-original-transformer)

</details>

### 66. What is beam search?

- A. Decoding that samples from the k most probable tokens
- B. Decoding that keeps the k best partial sequences at each step
- C. Decoding that picks the single most probable token at each step
- D. Decoding that samples from the smallest set with probability p

<details>
<summary>Answer</summary>

**B. Decoding that keeps the k best partial sequences at each step**. A decoding method that keeps the k most probable partial sequences, the beam, at each step instead of only the single best next token. It usually finds higher-probability outputs than greedy decoding, which can commit early to a token that leads nowhere, at roughly k times the cost. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-beam-search)

</details>

## Vision metrics and training methods

### 67. What is intersection over union (IoU)?

- A. Area of overlap divided by area of union
- B. Area of overlap divided by area of the prediction
- C. Distance between the centers of the two boxes
- D. Area of union divided by area of overlap

<details>
<summary>Answer</summary>

**A. Area of overlap divided by area of union**. A measure of overlap between a predicted region and the ground truth: the area of their intersection divided by the area of their union. It runs from 0 for no overlap to 1 for a perfect match and is the standard score for detection boxes and segmentation masks. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-intersection-over-union-iou)

</details>

### 68. What is focal loss?

- A. Cross-entropy averaged over the classes instead of the examples
- B. Squared error that turns linear for large errors
- C. Cross-entropy that up-weights easy examples
- D. Cross-entropy that down-weights easy examples

<details>
<summary>Answer</summary>

**D. Cross-entropy that down-weights easy examples**. A version of cross-entropy that down-weights easy examples: FL = −(1 − p\_t)^γ log(p\_t), where p\_t is the probability given to the true class. With γ \> 0, well-classified examples contribute little, so training concentrates on the hard ones; γ = 0 gives back cross-entropy. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-focal-loss)

</details>

### 69. What is contrastive learning?

- A. Pulling related pairs together and pushing unrelated ones apart
- B. Training a small student model to match a larger teacher's outputs
- C. Rebuilding the input from a compressed code
- D. Predicting masked tokens from their context

<details>
<summary>Answer</summary>

**A. Pulling related pairs together and pushing unrelated ones apart**. Learning representations by pulling the embeddings of related pairs together and pushing unrelated ones apart, for example two augmented crops of the same photo, or an image and its caption. It needs no class labels, only a way to say which examples belong together. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-contrastive-learning)

</details>

### 70. What is knowledge distillation?

- A. Training a small student to match a larger teacher's outputs
- B. Removing the weights with the smallest magnitudes
- C. Fine-tuning a pretrained model on a new task
- D. Storing each weight with fewer bits

<details>
<summary>Answer</summary>

**A. Training a small student to match a larger teacher's outputs**. Training a smaller student model to imitate a larger teacher by matching the teacher's full output probabilities, not just the hard labels. The soft probabilities carry extra information, such as which wrong classes are close to the right one, so the student learns more from each example. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-knowledge-distillation)

</details>

## Rapid-fire basics

### 71. A categorical feature is a feature that can only take a limited number of possible values.

- A. True
- B. False

<details>
<summary>Answer</summary>

**A. True**. [Longer answer →](https://www.datasciencetrivia.com/questions/a-categorical-feature-is-a-feature-that-can-only-take-a-limited-number-of-possible-values)

</details>

### 72. One-hot encoding is an excellent solution to transform categorical features with high cardinality.

- A. True
- B. False

<details>
<summary>Answer</summary>

**B. False**. [Longer answer →](https://www.datasciencetrivia.com/questions/one-hot-encoding-is-an-excellent-solution-to-transform-categorical-features-with-high)

</details>

### 73. The type of problem where you need to classify the input into a single class is called multi-class classification.

- A. False: one class per input is multi-label classification
- B. False: one class per input is called one-vs-rest classification
- C. True: though each input may also receive several classes
- D. True: each input gets exactly one of three or more classes

<details>
<summary>Answer</summary>

**D. True: each input gets exactly one of three or more classes**. True, when there are three or more classes: each input gets exactly one label. With two classes it's binary classification; when an input can carry several labels at once, it's multi-label classification. [Longer answer →](https://www.datasciencetrivia.com/questions/the-type-of-problem-where-you-need-to-classify-the-input-into-a-single-class-is-called)

</details>

### 74. Precision is a performance metric that defines a classification model's ability to identify only relevant samples.

- A. True
- B. False

<details>
<summary>Answer</summary>

**A. True**. [Longer answer →](https://www.datasciencetrivia.com/questions/precision-is-a-performance-metric-that-defines-a-classification-models-ability-to)

</details>

### 75. Recall is a performance metric that measures a classification model's ability to identify all relevant samples.

- A. True
- B. False

<details>
<summary>Answer</summary>

**A. True**. [Longer answer →](https://www.datasciencetrivia.com/questions/recall-is-a-performance-metric-that-defines-a-classification-models-ability-to-identify)

</details>

## The mathematical roots, 1763 to 1913

### 76. Was Bayes's Theorem published after his death?

- A. No: it appeared in his 1736 book defending Newton's calculus
- B. Yes: Richard Price presented it two years later, in 1763
- C. Yes: Abraham de Moivre found it and had it printed in 1770
- D. No: Bayes read it to the Royal Society himself in 1755

<details>
<summary>Answer</summary>

**B. Yes: Richard Price presented it two years later, in 1763**. Bayes died in 1761, and his friend Richard Price edited his essay and presented it to the Royal Society in December 1763, two years later. Pierre-Simon Laplace, working independently, stated the same principle in 1774 and developed it further over the following decades, notably in his Théorie analytique des probabilités (1812). [Longer answer →](https://www.datasciencetrivia.com/questions/was-bayess-theorem-published-after-his-death)

</details>

### 77. The least squares method was first published by which famous French mathematician?

- A. Carl Friedrich Gauss
- B. Pierre-Simon Laplace
- C. Augustin-Louis Cauchy
- D. Adrien-Marie Legendre

<details>
<summary>Answer</summary>

**D. Adrien-Marie Legendre**. [Longer answer →](https://www.datasciencetrivia.com/questions/the-least-squares-method-was-published-by-a-famous-french-mathematician-called)

</details>

### 78. In 1812 Laplace published "Théorie analytique des probabilités", in which he stated a famous theorem. Which theorem was it?

- A. Bayes' theorem
- B. Gauss-Markov theorem
- C. Rao-Blackwell theorem
- D. Slutsky's theorem

<details>
<summary>Answer</summary>

**A. Bayes' theorem**, which Laplace had found independently in 1774 and set out here as a general principle for inferring causes from observed events. The same book is also known for Laplace's central limit theorem. [Longer answer →](https://www.datasciencetrivia.com/questions/in-1812-laplace-published-theorie-analytique-des-probabilites-in-which-he-defines-a)

</details>

### 79. Markov chains were first described in Andrey Markov's analysis of a poem. True or false?

- A. False: the chains date from a 1906 paper, before the poem study
- B. False: the poem study was Shannon's, in 1948, not Markov's
- C. True: the poem study of 1906 was his first paper on the chains
- D. True: the chains first appear in his 1913 study of the poem

<details>
<summary>Answer</summary>

**A. False: the chains date from a 1906 paper, before the poem study**. Markov introduced the chains in a 1906 paper on the law of large numbers for dependent variables. His 1913 study of vowel and consonant sequences in the first 20,000 letters of Pushkin's Eugene Onegin was their first application to real data, not their origin. [Longer answer →](https://www.datasciencetrivia.com/questions/andrey-markov-first-describes-techniques-he-used-to-analyse-a-poem-later-this-techniques)

</details>

## Early AI and the first neural networks, 1950 to 1989

### 80. When was the Turing Test created?

- A. 1956
- B. 1936
- C. 1950
- D. 1943

<details>
<summary>Answer</summary>

**C. 1950**, in Turing's paper "Computing Machinery and Intelligence", which swapped the question of whether machines think for an imitation game judged over text. Its weakness is that it rewards convincing conversation rather than understanding — a critique now aimed straight at LLMs. [Longer answer →](https://www.datasciencetrivia.com/questions/when-was-the-turing-test-created)

</details>

### 81. When was the nearest neighbor algorithm first described?

- A. 1967, in a paper by Cover and Hart
- B. 1936, in a paper by Ronald Fisher
- C. 1957, in a report by Frank Rosenblatt
- D. 1951, in a report by Fix and Hodges

<details>
<summary>Answer</summary>

**D. 1951, in a report by Fix and Hodges**. 1951: Evelyn Fix and Joseph Hodges introduced nearest neighbor classification in a US Air Force report. The often-quoted 1967 is Thomas Cover and Peter Hart's paper proving that, with enough data, 1-NN's error is at most twice the Bayes error. [Longer answer →](https://www.datasciencetrivia.com/questions/when-was-the-nearest-neighbor-algorithm-was-created)

</details>

### 82. In 1951 Marvin Minsky and Dean Edmonds conceived what is known as the first neural network machine. What is its name?

- A. ENIAC
- B. ADALINE
- C. SNARC
- D. Mark I Perceptron

<details>
<summary>Answer</summary>

**C. SNARC**. [Longer answer →](https://www.datasciencetrivia.com/questions/in-1951-marvin-minsky-and-dean-edmonds-conceived-what-is-known-as-the-firts-neural)

</details>

### 83. Who invented the perceptron?

- A. Bernard Widrow
- B. John von Neumann
- C. Frank Rosenblatt
- D. Marvin Minsky

<details>
<summary>Answer</summary>

**C. Frank Rosenblatt**. Bonus. The invention of the perceptron generated a great deal of excitement and was widely covered in the media. [Longer answer →](https://www.datasciencetrivia.com/questions/who-invented-the-perceptron)

</details>

### 84. In 1970 Seppo Linnainmaa described reverse-mode automatic differentiation in his master's thesis. This corresponds to the modern version of:

- A. Momentum
- B. Backpropagation
- C. Gradient descent
- D. Symbolic differentiation

<details>
<summary>Answer</summary>

**B. Backpropagation** — reverse-mode automatic differentiation, which gets the gradient of a scalar loss with respect to every parameter in roughly one backward pass. Rumelhart, Hinton and Williams rediscovered and popularised it for neural networks in 1986. [Longer answer →](https://www.datasciencetrivia.com/questions/in-1970-seppo-linnainmaa-published-the-general-method-for-automatic-differentiation-this)

</details>

### 85. Who is known as the founding father of convolutional nets?

- A. Geoffrey Hinton
- B. Alex Krizhevsky
- C. Yann LeCun
- D. Andrew Ng

<details>
<summary>Answer</summary>

**C. Yann LeCun**, who at AT&T Bell Labs in 1989 trained convolutional networks end to end with backpropagation to read handwritten zip codes (later LeNet). The architecture builds on Kunihiko Fukushima's 1980 neocognitron. [Longer answer →](https://www.datasciencetrivia.com/questions/who-is-known-of-the-founding-father-of-convolutional-nets)

</details>

### 86. In 1989 Christopher Watkins published his PhD thesis “Learning from Delayed Rewards” where he introduced the concept of:

- A. Q-learning
- B. SARSA
- C. Policy gradients
- D. Monte Carlo tree search

<details>
<summary>Answer</summary>

**A. Q-learning**. [Longer answer →](https://www.datasciencetrivia.com/questions/in-1989-christopher-watkins-published-his-phd-thesis-learning-from-delayed-rewards-where)

</details>

## Machine learning grows up, 1990 to 2009

### 87. Was the R language designed by statisticians?

- A. No: by computer scientists at Bell Labs, as a successor to S
- B. Yes: by a committee of the American Statistical Association
- C. No: by physicists at CERN, to process collider data
- D. Yes: by two statisticians at the University of Auckland

<details>
<summary>Answer</summary>

**D. Yes: by two statisticians at the University of Auckland**. [Longer answer →](https://www.datasciencetrivia.com/questions/the-r-language-was-designed-by-statisticians)

</details>

### 88. Who are credited with the creation of R?

- A. Hadley Wickham and Yihui Xie
- B. Guido van Rossum and Travis Oliphant
- C. John Chambers and Rick Becker
- D. Ross Ihaka and Robert Gentleman

<details>
<summary>Answer</summary>

**D. Ross Ihaka and Robert Gentleman**. [Longer answer →](https://www.datasciencetrivia.com/questions/who-are-credited-by-the-creation-of-r)

</details>

### 89. In which decade did Tin Kam Ho publish a paper describing random decision forests?

- A. The 1980s
- B. The 1970s
- C. The 1990s
- D. The 2000s

<details>
<summary>Answer</summary>

**C. The 1990s**. 90s (1995). [Longer answer →](https://www.datasciencetrivia.com/questions/in-which-decade-does-tin-kam-ho-published-a-paper-describing-random-decision-forests)

</details>

### 90. In 1995 Corinna Cortes and Vladimir Vapnik published their work on a supervised learning algorithm called:

- A. Support vector machines
- B. Relevance vector machines
- C. AdaBoost
- D. Gaussian processes

<details>
<summary>Answer</summary>

**A. Support vector machines**. [Longer answer →](https://www.datasciencetrivia.com/questions/in-1995-corinna-cortes-and-vladimir-vapnik-publish-their-work-explaining-a-new-supervised)

</details>

### 91. Who invented the LSTM architecture in deep learning?

- A. Jeffrey Elman and Michael Jordan
- B. Kyunghyun Cho and Yoshua Bengio
- C. Sepp Hochreiter and Jürgen Schmidhuber
- D. David Rumelhart and Geoffrey Hinton

<details>
<summary>Answer</summary>

**C. Sepp Hochreiter and Jürgen Schmidhuber** in 1997. [Longer answer →](https://www.datasciencetrivia.com/questions/who-invented-the-lstm-architecture-in-deep-learning)

</details>

### 92. What was the name of the first computer to beat a reigning world chess champion under tournament time controls?

- A. Deep Blue
- B. AlphaZero
- C. Deep Thought
- D. Belle

<details>
<summary>Answer</summary>

**A. Deep Blue**, built by IBM. It won a game against Garry Kasparov in 1996 but lost that match, then won the 1997 rematch 3½-2½. [Longer answer →](https://www.datasciencetrivia.com/questions/what-was-the-name-of-the-first-computer-that-beat-against-the-the-world-champion-at-chess)

</details>

### 93. LeCun, Cortes, and Burges compiled a very famous dataset with 60,000 training images of handwritten digits. What is the name of this dataset?

- A. SVHN
- B. USPS
- C. CIFAR-10
- D. MNIST

<details>
<summary>Answer</summary>

**D. MNIST** dataset. [Longer answer →](https://www.datasciencetrivia.com/questions/lecun-cortes-and-burges-compiled-a-very-famous-dataset-containing-60000-images-of)

</details>

### 94. When was Torch released?

- A. 2007
- B. 2001
- C. 2015
- D. 1997

<details>
<summary>Answer</summary>

**B. 2001**, when Ronan Collobert, Samy Bengio and Johnny Mariéthoz at IDIAP released the C++ library. The often-quoted 2002 is the date of their report on it, and the better-known Lua-based Torch7 followed in 2011. [Longer answer →](https://www.datasciencetrivia.com/questions/when-was-torch-released)

</details>

### 95. Who is usually credited with coining the term deep learning in 2006?

- A. Arthur Samuel
- B. Geoffrey Hinton
- C. Jürgen Schmidhuber
- D. Andrew Ng

<details>
<summary>Answer</summary>

**B. Geoffrey Hinton** is usually credited: his 2006 deep belief net paper with Osindero and Teh made the term popular. Strictly, he didn't coin it. Rina Dechter used "deep learning" in 1986, and Igor Aizenberg and colleagues applied it to neural networks in 2000. [Longer answer →](https://www.datasciencetrivia.com/questions/how-coined-the-term-deep-learning-in-2006)

</details>

### 96. What defunct deep learning library was started in 2007 by the Montreal lab now known as Mila?

- A. Chainer
- B. Torch
- C. Caffe
- D. Theano

<details>
<summary>Answer</summary>

**D. Theano**. [Longer answer →](https://www.datasciencetrivia.com/questions/what-defunct-deep-learning-library-was-published-in-2007-by-montreal-institute-for)

</details>

### 97. Who envisioned and created the ImageNet dataset?

- A. Yann LeCun
- B. Fei-Fei Li
- C. Andrew Ng
- D. Alex Krizhevsky

<details>
<summary>Answer</summary>

**B. Fei-Fei Li**, who argued from 2007 that models were starved of data rather than ideas and used crowdsourced labelling to reach roughly 14 million images across 20,000+ categories. The 2012 ILSVRC contest run on it is where AlexNet made deep learning mainstream. [Longer answer →](https://www.datasciencetrivia.com/questions/who-envisioned-and-created-the-imagenet-dataset)

</details>

## The deep learning era, 2012 to 2017

### 98. What language was the original AlexNet (ILSVRC 2012) written in?

- A. MATLAB and C
- B. CUDA and C++
- C. Python and Theano
- D. Lua and Torch7

<details>
<summary>Answer</summary>

**B. CUDA and C++**, in Alex Krizhevsky's cuda-convnet code, with Python scripts driving training. [Longer answer →](https://www.datasciencetrivia.com/questions/what-language-was-the-original-alexnet-ilsvrc-2012-written-in)

</details>

### 99. Who is known as the creator of the GAN architecture?

- A. Diederik Kingma
- B. Ian Goodfellow
- C. Alex Krizhevsky
- D. Yann LeCun

<details>
<summary>Answer</summary>

**B. Ian Goodfellow**. [Longer answer →](https://www.datasciencetrivia.com/questions/who-is-knows-as-the-creator-of-the-gans-architecture)

</details>

### 100. When was TensorFlow launched?

- A. 2016
- B. 2015
- C. 2011
- D. 2013

<details>
<summary>Answer</summary>

**B. 2015**. [Longer answer →](https://www.datasciencetrivia.com/questions/when-was-tensorflow-launched)

</details>

### 101. Who is the creator of Keras?

- A. Soumith Chintala
- B. François Chollet
- C. Jeff Dean
- D. Yangqing Jia

<details>
<summary>Answer</summary>

**B. François Chollet**. [Longer answer →](https://www.datasciencetrivia.com/questions/how-is-the-creator-of-keras)

</details>

### 102. PyTorch was primarily developed by which company?

- A. Google
- B. Facebook
- C. NVIDIA
- D. Microsoft

<details>
<summary>Answer</summary>

**B. Facebook**. [Longer answer →](https://www.datasciencetrivia.com/questions/pytorch-was-primarily-developed-by-which-company)

</details>

### 103. What is the name of the computer program that first beat a professional Go player on a full-size board without a handicap?

- A. AlphaZero
- B. AlphaGo
- C. Deep Blue
- D. Crazy Stone

<details>
<summary>Answer</summary>

**B. AlphaGo**, by Google DeepMind. It beat European champion Fan Hui 5-0 in October 2015, the first win by a computer over a professional on a full 19 × 19 board without handicap. [Longer answer →](https://www.datasciencetrivia.com/questions/what-is-the-name-of-the-computer-that-beat-a-professional-player-at-go)

</details>

### 104. What was the final score of the 2016 match between Google DeepMind’s AlphaGo and Go grandmaster Lee Sedol?

- A. 5-0 to AlphaGo
- B. 4-1 to AlphaGo
- C. 3-2 to AlphaGo
- D. 4-1 to Lee Sedol

<details>
<summary>Answer</summary>

**B. 4-1 to AlphaGo**: it won games 1, 2, 3 and 5, and Lee Sedol won game 4. [Longer answer →](https://www.datasciencetrivia.com/questions/what-was-the-final-score-of-the-2016-match-between-google-deepminds-alphago-and-go)

</details>

### 105. What hardware ran AlphaGo's neural networks in its 2016 match against Lee Sedol?

- A. Tensor Processing Units (TPUs)
- B. Digital signal processors (DSPs)
- C. Field-programmable gate arrays (FPGAs)
- D. Intelligence processing units (IPUs)

<details>
<summary>Answer</summary>

**A. Tensor Processing Units (TPUs)**. Tensor Processing Unit (TPU). [Longer answer →](https://www.datasciencetrivia.com/questions/in-2016-googles-alphago-won-four-out-of-five-games-of-go-against-lee-sedol-a-professional)

</details>

### 106. What object did Yann LeCun use in his NIPS 2016 keynote to describe the 'layers' of intelligence?

- A. A cake
- B. A pyramid
- C. An iceberg
- D. An onion

<details>
<summary>Answer</summary>

**A. A cake**. Cake [Longer answer →](https://www.datasciencetrivia.com/questions/what-object-did-yann-lecunn-use-in-nips-2016-to-describe-the-layers-of-intelligence)

</details>

### 107. What was the output dimension of the embedding layers and sub-layers of the original Transformer (Attention Is All You Need, 2017)?

- A. 768
- B. 512
- C. 2048
- D. 256

<details>
<summary>Answer</summary>

**B. 512** (d\_model) in the base model. The larger Transformer (big) in the same paper used 1024. [Longer answer →](https://www.datasciencetrivia.com/questions/what-was-the-dimension-of-all-the-embedding-and-sublayers-of-the-original-transformer)

</details>

## The people

### 108. Who are known as the "Godfathers of AI"?

- A. Jürgen Schmidhuber, Sepp Hochreiter and Alex Graves
- B. Ian Goodfellow, Ilya Sutskever and Andrej Karpathy
- C. Geoffrey Hinton, Andrew Ng and Demis Hassabis
- D. Geoffrey Hinton, Yann LeCun and Yoshua Bengio

<details>
<summary>Answer</summary>

**D. Geoffrey Hinton, Yann LeCun and Yoshua Bengio**, the three researchers whose work underpins modern deep learning. They shared the 2018 ACM Turing Award for making deep neural networks a critical component of computing. [Longer answer →](https://www.datasciencetrivia.com/questions/who-are-the-godfathers-of-ai)

</details>

### 109. Whose notable students include Ruslan Salakhutdinov, Ilya Sutskever and Yann LeCun?

- A. Michael Jordan
- B. Geoffrey Hinton
- C. Yoshua Bengio
- D. Andrew Ng

<details>
<summary>Answer</summary>

**B. Geoffrey Hinton**. Salakhutdinov and Sutskever did their PhDs with him at the University of Toronto; LeCun was his postdoc there from 1987 to 1988. [Longer answer →](https://www.datasciencetrivia.com/questions/this-persons-notable-students-include-ruslan-salakhutdinov-ilya-sutskever-and-yann-lecun)

</details>

---

Spotted a mistake? Open an issue or a pull request against [content/questions.json](../content/questions.json) for a question or its answer, or [content/choices.json](../content/choices.json) for the options.
