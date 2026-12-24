---
title: KV cache explained: why the first token is slow and the rest are fast
description: The one idea most of LLM inference is built on, with diagrams, the memory maths, and a small Python example you can run.
date: 2026-12-24T18:00:00Z
---

Ask a chatbot something with a long prompt and watch closely. There is a pause. Then the words start to flow, quickly and at a steady pace.

That pause and that flow are two different kinds of work. What separates them is the **KV cache**.

I’m learning inference engineering, which is the work of running models fast and at a sensible cost. I’m starting here because so much else depends on it: batching, long context, memory limits and prompt caching all come back to this one idea.

You need no maths beyond multiplication. If you have called an LLM API before, you know enough.

## Models write one token at a time

A language model doesn’t write a sentence in one go. It reads some text and predicts the next **token**, which is a word or a piece of one. That token is added to the text, and the model runs again.

```text
The cat sat on            → the
The cat sat on the        → mat
The cat sat on the mat    → .
```

Look at what is repeated. To write “mat”, the model needs to take into account “The cat sat on”, which it had already read one step earlier. Done simply, it would read everything again for every new token.

A 1,000-token prompt with a 500-token answer would mean processing over 600,000 tokens to write 500. Almost all of that is work the model has already done.

## What a token leaves behind

To see what can be saved, we need a quick look inside. A model is a stack of layers, and each layer has a step called **attention**. This is where a token looks back at the tokens before it and decides which ones matter.

For that, every token gets three lists of numbers in each layer:

- **Query:** what am I looking for?
- **Key:** what do I have to offer, so others can find me?
- **Value:** what information do I hand over if I’m picked?

Think of a library. Your query is the question you walk in with. The keys are the labels on the spines. The values are what is written inside the books.

The new token compares its query with every key. The better the match, the more of that token’s value it takes in.

![The new token, “the”, compares its query with the keys of “The cat sat on the”. Each match gets a weight, with “cat” highest at 55%, and the values are mixed by those weights. Only the new token’s query, key and value are computed now. The rest come from the cache.](/blog/kv-cache-explained/attention-step.png "One attention step. The weights are made up for the example.")

Two facts make the cache possible:

1. **Tokens only look back.** In models that write text, a token never sees the ones after it. So adding a new token can’t change the keys and values of older ones. Once computed, they are final.
2. **Old queries aren’t needed again.** A query is used by its own token, once. To predict the next token, we only need the query of the newest one.

So we keep the keys and values, and throw away the queries. That is where the name comes from: **K** for keys, **V** for values.

## The cache itself

The KV cache is a store of every past token’s keys and values, in every layer. With it, each step becomes:

1. Take only the newest token.
2. Compute its query, key and value.
3. Add the key and value to the cache.
4. Compare the query with all the keys in the cache, and mix the values.

![Work done over four steps with a four-token prompt. Without a cache, every token is computed again at every step: four, five, six, then seven. With a KV cache, the four prompt tokens are computed once, and each later step computes one new token and reads the rest.](/blog/kv-cache-explained/work-per-step.png "Without a cache, the dark squares pile up. With one, each step adds a single dark square.")

One thing the cache does not do is change the answer. It skips repeated work, and the maths is the same. On real hardware, doing the sums in a different order can shift the last decimals slightly, but the method itself loses nothing.

## See it in code

Here is a tiny model in NumPy. It has four attention layers and random weights, so its output is nonsense, and it leaves out parts a real model has. But the attention and the cache work the way they do in the real thing.

```python
import time
import numpy as np

rng = np.random.default_rng(0)
VOCAB, DIM, LAYERS = 1000, 256, 4

embed = rng.normal(size=(VOCAB, DIM))
# One query, key and value matrix for each layer.
W = rng.normal(size=(LAYERS, 3, DIM, DIM)) / np.sqrt(DIM)


def softmax(x):
    x = np.exp(x - x.max(axis=-1, keepdims=True))
    return x / x.sum(axis=-1, keepdims=True)


def forward(tokens, cache=None):
    """Run tokens through the model. Returns scores for the next token."""
    x = embed[tokens]
    for layer in range(LAYERS):
        q, k, v = x @ W[layer, 0], x @ W[layer, 1], x @ W[layer, 2]

        if cache is not None:
            if cache[layer] is not None:
                old_k, old_v = cache[layer]
                k = np.concatenate([old_k, k])
                v = np.concatenate([old_v, v])
            cache[layer] = (k, v)

        scores = q @ k.T / np.sqrt(DIM)
        # A token may look back, never ahead.
        new, total = scores.shape
        ahead = np.triu(np.ones((new, total), dtype=bool), k=total - new + 1)
        scores[ahead] = -np.inf
        x = x + softmax(scores) @ v

    return x[-1] @ embed.T
```

The whole cache is the `if cache is not None` block. It takes the old keys and values, adds the new ones on the end, and saves the result.

The loop that writes text needs one change too. With a cache, it passes in only the newest token:

```python
def generate(prompt, count, use_cache):
    tokens = list(prompt)
    cache = [None] * LAYERS if use_cache else None
    batch, processed = tokens, 0
    for _ in range(count):
        logits = forward(batch, cache)
        processed += len(batch)
        tokens.append(int(logits.argmax()))
        # With a cache, only the newest token still needs work.
        batch = tokens[-1:] if use_cache else tokens
    return tokens, logits, processed


prompt = rng.integers(0, VOCAB, size=200)
results = []
for use_cache in (False, True):
    start = time.perf_counter()
    tokens, logits, processed = generate(prompt, 200, use_cache)
    seconds = time.perf_counter() - start
    results.append((tokens, logits))
    print(f"cache={use_cache!s:5}  tokens processed={processed:6,}  {seconds:.2f}s")

print("same tokens:", results[0][0] == results[1][0])
print("same scores:", np.allclose(results[0][1], results[1][1]))
```

Put both blocks in one file and run it. On my machine, once warmed up, it prints:

```text
cache=False  tokens processed=59,900  2.80s
cache=True   tokens processed=   399  0.29s
same tokens: True
same scores: True
```

The output is the same, with 150 times fewer tokens processed.

But it is about 10 times faster, not 150. That gap is worth noticing. Computers are very good at doing one big batch of maths, and much less good at many tiny ones. When I ran the same 200 tokens through this model, going one at a time took about 11 times longer than doing them all at once. The cache turns big batches into tiny ones. This is why the two phases of inference behave so differently.

## Prefill and decode

Now the pause at the start makes sense. Every request goes through two phases:

- **Prefill** reads the whole prompt in one go, fills the cache, and produces the first token.
- **Decode** produces the rest, one token at a time, using the cache.

![A timeline. Prefill handles a 1,000-token prompt at once, sets the time to first token, and is limited by raw compute. Decode then produces tokens 2, 3, 4 and onwards one at a time, sets the time per token, and is limited by memory speed.](/blog/kv-cache-explained/prefill-and-decode.png "The two phases of every request. Not to scale.")

Prefill has a lot to calculate at once, so it is usually limited by how fast the chip can do maths. A longer prompt means a longer pause.

Decode is the opposite. There is little to calculate, but for every token most models have to read all their weights, plus the cache, from memory. So it is usually limited by how fast memory can be read.

That gives a handy estimate for one user on one device:

```text
max tokens per second ≈ memory speed ÷ size of the model
                      ≈ 100 GB/s ÷ 5 GB
                      ≈ 20
```

This is a ceiling, and real speed will be lower. But it explains why a smaller model feels so much faster on a phone or laptop, even when the processor is nowhere near busy.

It also gives us the two numbers people use to measure speed: **time to first token**, which is mostly prefill once your request gets its turn, and **time per output token**, which is decode.

## The price is memory

The cache swaps repeated work for memory, and it needs a lot. For each token, it takes:

```text
2 × layers × KV heads × head size × bytes per number
```

The 2 is for keys and values. Attention is split into parallel **heads**, each with its own small set of keys and values, so we count those too.

Take Llama 3.1 8B. Its [config file](https://huggingface.co/unsloth/Meta-Llama-3.1-8B/blob/main/config.json) says 32 layers, 8 KV heads and a head size of 128, with 2 bytes per number:

```text
2 × 32 × 8 × 128 × 2 = 131,072 bytes = 128 KiB per token
```

That is 128 KiB for something like three quarters of a word. It adds up:

| Tokens in the conversation | Cache for one user |
| --- | --- |
| 1,024 | 128 MiB |
| 8,192 | 1 GiB |
| 32,768 | 4 GiB |
| 131,072 (the model’s limit) | 16 GiB |

The model’s weights take about 15 GiB. So at full length, **one user’s cache is bigger than the model itself**.

It also decides how many people you can serve. On a 24 GiB GPU, 15 GiB goes to the weights, which leaves about 9 GiB. That is nine users with 8,192 tokens each, at the very most. The tenth has to wait, even if the chip has time to spare.

## How people shrink it

Most well-known inference techniques are ways to make this cache smaller or waste less of it.

- **Share keys and values between heads.** [Grouped-query attention](https://arxiv.org/abs/2305.13245) lets several query heads use one KV head. Llama 3.1 8B has 32 query heads and only 8 KV heads, so its cache is a quarter of the size it would otherwise be.
- **Store smaller numbers.** Keeping the cache in 8 or 4 bits instead of 16 cuts it to a half or a quarter. The numbers become less exact, so check the quality.
- **Forget the distant past.** Sliding-window attention keeps only the most recent tokens. The cache stops growing, but the model can no longer look directly at anything older.
- **Stop wasting space.** You can’t know how long an answer will be, so simple servers reserve room for the longest one. [PagedAttention](https://arxiv.org/abs/2309.06180), the idea behind vLLM, hands out memory in small blocks as needed, much like an operating system does. The authors report 2 to 4 times the throughput of earlier systems at the same latency.

## Reusing it between requests

So far, the cache lasts for one request. But many requests start the same way, with the same system prompt, tool list or document.

If the beginning is exactly the same, its keys and values are too. So a server can keep them and skip that part of prefill. This is **prefix caching**, and it is what hosted APIs usually mean by “prompt caching”.

The catch is in the word *prefix*. Tokens look back, so beyond the first layer, every key and value depends on all the text before it. Change one token near the start, and the cache for everything after it is no longer valid.

That leads to a rule you can use today, even if you never run a model yourself: **put what stays the same first, and what changes last.**

```text
Bad:   [current time] [system prompt] [tools] [question]
Good:  [system prompt] [tools] [current time] [question]
```

In the first version, the time changes on every request, so nothing after it is ever reused.

## Easy things to mix up

- **It doesn’t store answers.** Ask the same question twice and the model still writes a new reply. Only the reading is saved.
- **It isn’t the model’s memory of you.** It holds one piece of text, and it can be thrown away and rebuilt at any time.
- **It doesn’t make decode free.** Every new token still reads the whole cache, so very long conversations slow down.
- **It isn’t for training.** In training, the full text is already known and processed in one go, so there are no steps to save.

## The short version

- Models write one token at a time, and each token looks back at all the earlier ones.
- Earlier keys and values never change, so we store them. That is the KV cache.
- Prefill fills the cache and causes the pause. Decode uses it and gives the steady flow.
- The cost is memory, which grows with every token and every user. That is often what limits a server.
- Keep the start of your prompts the same, and you can reuse the cache between requests.

If you try one thing, run the code above with a longer prompt and watch how the gap changes.

## Read more

- [How caching works](https://huggingface.co/docs/transformers/main/en/cache_explanation), from the Hugging Face docs
- [Attention Is All You Need](https://arxiv.org/abs/1706.03762), where queries, keys and values in this form come from
- [Efficiently Scaling Transformer Inference](https://arxiv.org/abs/2211.05102), a deeper look at the costs
- [Automatic prefix caching](https://docs.vllm.ai/en/latest/design/prefix_caching.html), on how vLLM does it
