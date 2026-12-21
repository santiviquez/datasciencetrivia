# Generative AI and LLM Quiz: 26 multiple-choice questions with answers

<!-- Generated from content/questions.json and content/choices.json by `npm run export:questions`. Edit the JSON, not this file. -->

All 26 multiple-choice questions of the Generative AI and LLM Quiz from [Data Science Trivia](https://www.datasciencetrivia.com), each with the answer explained. Decoding, retrieval, fine-tuning and serving LLMs.

[Take the quiz on the site](https://www.datasciencetrivia.com/quiz/generative-ai) to be scored: ten questions a round, free, no sign-up.

[All quizzes](README.md). The same questions with short answers and no options: [Generative AI questions](../interview-questions/generative-ai.md).

## Topics

- [How LLMs work](#how-llms-work) (6)
- [Retrieval-augmented generation](#retrieval-augmented-generation) (5)
- [Prompting and agents](#prompting-and-agents) (5)
- [Post-training and evaluation](#post-training-and-evaluation) (5)
- [Inference efficiency](#inference-efficiency) (5)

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

**C. BERT is a bidirectional encoder; GPT is a left-to-right decoder**. BERT is an encoder: bidirectional, trained by masking tokens, so every position sees both sides, which suits classification and embeddings but cannot generate. GPT is a causal decoder trained to predict the next token, which is what enables generation. [Longer answer →](https://www.datasciencetrivia.com/questions/how-does-bert-differ-from-a-gpt-style-model)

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

---

Spotted a mistake? Open an issue or a pull request against [content/questions.json](../content/questions.json) for a question or its answer, or [content/choices.json](../content/choices.json) for the options.
