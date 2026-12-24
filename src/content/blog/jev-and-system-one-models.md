---
title: Jev and System One Models: What Is Under the Hood, and What Is Not Public
description: A model that never writes a sentence, answers in about 100 ms, and tells your code how sure it is. Here is how it works, sorted into documented, inferred and unknown.
date: 2026-10-04T15:16:25Z
medium: https://medium.com/@codebyaadi/jev-and-system-one-models-what-is-under-the-hood-and-what-is-not-public-1b918cfcfbfc
---

On Sep 15, 2026, TypeSafe AI released **Jev**, the first of what it calls **System One models**. The pitch: chat models are used as functions inside software, and that is the wrong shape. You prompt for text, parse it, validate it, and hope it did not drift. Jev skips the text entirely.

TypeSafe has not published the model architecture, so this post separates three things: what the docs state, what I am inferring, and what nobody outside the company knows.

## The core idea: a function call, not a conversation

TypeSafe’s one-line description is a frontier-intelligence function call: unstructured state in, typed probabilistic decisions out. The name comes from Kahneman’s fast “System 1” thinking, meaning quick judgments rather than long deliberation.

![Two flows side by side. System One model: state and typed questions, one parallel pass, typed answers with probabilities, your code. LLM used as a function: state and prompt, tokens generated one by one, text parsed and validated, your code.](/blog/jev-and-system-one-models/system-one-vs-llm.png "The parse-and-validate step disappears because the output space is defined before the call.")

| Aspect | Typical LLM | Jev (System One) |
| --- | --- | --- |
| Output | Free text you must parse | Typed values defined in advance |
| Sampling | Sequential, token by token | Parallel, all answers in one query |
| Post-training | RLHF / RLVR | RLCD (calibrated decisions) |
| Latency (claimed) | Seconds to minutes | 70 ms to 500 ms |
| Price | Output tokens cost extra | $0.042 per million input tokens, output free |
| Uncertainty | Self-reported, often overconfident | Probabilities + confidence on every answer |

## The API contract: state plus questions

Every call has a state (text, JSON or an array of text) and a map of named **questions**. There are three question types:

| Primitive | Asks | Returns |
| --- | --- | --- |
| Choice | Pick one option from a set (up to 255) | choice, probabilities, confidence |
| Score | Rate on ordered levels | score, probabilities, confidence |
| Noul | Is this statement true? | a probability from 0 to 1 |

`quickstart.py` (from TypeSafe’s docs, trimmed)

```python
from typesafe_sdk import Choice, Noul, TypeSafeClient

client = TypeSafeClient()   # reads TYPESAFE_API_KEY, model defaults to jev-latest
r = client.system_one(
    state="Integration has failed for 3 days and I'm losing sales. Help ASAP.",
    questions={
        "department": Choice(
            instructions="Which team should handle this",
            criteria={"billing": "Payments", "technical": "Bugs or integrations",
                      "sales": "Pricing or accounts"},
        ),
        "is_urgent": Noul(instructions="The message conveys urgency"),
    },
)
print(r.answers["department"].choice, r.answers["department"].confidence)
print(r.answers["is_urgent"].noul)
```

## What happens during one call

The docs say Jev reads the state once and evaluates every question against it in parallel and in isolation. No answer becomes context for another, which is why adding questions barely changes latency and why docs call it “context-rot” free across questions.

![One state, read once, fans out to a Choice, a Score and a Noul question. Each returns its own probabilities, and they come back as one response.](/blog/jev-and-system-one-models/one-call.png "Questions fan out from one shared read of the state and come back in a single response.")

Documented limits for `jev-1.13`: 64k tokens per request, 32k for the state plus the longest question, text input only, up to 255 options per Choice, and 100K tokens/s plus 80 requests/s as rate limits that TypeSafe says are still adjusting.

> **My inference, not TypeSafe’s disclosure.** A “parallel sampler” over a closed answer set most plausibly means a non-autoregressive pass: the model encodes the state, and each question reads out a probability distribution over its own options directly, instead of emitting tokens one at a time. That would explain the speed (no decode loop), the free output tokens, and the guaranteed schema, since the output space only contains valid answers. How the model actually does this is unpublished.

## Training: RLCD instead of RLHF

TypeSafe frames post-training as three paths. RLHF optimizes for answers humans prefer and produced chatbots. RLVR optimizes for verifiable rewards and produced reasoning models. **RLCD**, Reinforcement Learning for Calibrated Decisions, optimizes for probabilities that match reality.

Calibration is a statement about groups of predictions. Of all answers given 80% probability, about 80% should be right. It does not promise that any single answer is correct. TypeSafe argues RLHF can reward confident-sounding answers and narrows output diversity (“mode dropping”), which is the wrong trade for unattended automation.

Jev is not fine-tuned per customer and TypeSafe states it is not trained on customer requests. You customize behavior through the state and question wording, never through weights.

## Confidence: the part you build around

Every Choice and Score answer includes the full probability distribution plus a confidence from 0 to 1 computed from its shape. For a Choice with _n_ options:

```python
confidence = (p_max - 1/n) / (1 - 1/n)

# docs example: probabilities 0.85 / 0.15 / 0.00 across 3 options
# (0.85 - 1/3) / (1 - 1/3) = 0.775  -> reported as 0.78
```

Score uses the same idea but accounts for level order, so probability split across neighboring levels hurts less than a split across opposite ends. Noul has no confidence field, because its probability already carries it: near 0.5 means unsure.

![A decision on confidence. Low goes to a human or a reasoning model, medium asks the user to confirm, high acts automatically.](/blog/jev-and-system-one-models/confidence.png "Thresholds should scale with risk. The docs use 0.5 as a floor and 0.9 for destructive actions, as an example only.")

This is the architectural payoff. The model is a fuzzy `if` statement, and your code owns the branching, the weights and the thresholds.

## How to read the numbers

- **Speed and price are checkable.** The published latency is measured from the team’s laptops on the US West Coast, and the pricing is public, though TypeSafe admits it cannot prove it is not subsidized.
- **“Cannot hallucinate” means schema validity.** The output always fits your types. It does not mean every answer is right, and the docs say so. Wrong-but-well-formed answers still happen.
- **The 193.6x faster and 444.6x cheaper figures** come from TypeSafe’s own workflow evals, and the company says they sit at the high end of real-world gains. Reference answers are the average of two other labs’ flagship models, and the workflows were written by TypeSafe’s own team.
- **Independent evidence is thin.** One third-party deep dive notes TypeSafe chose not to publish public-benchmark results. Treat the claims as promising until you test your own data.

## Where Jev struggles

TypeSafe publishes a candid “jaggedness” list for `jev-1.13`. The recurring themes:

- **Literal reading.** It answers the question as written, not as intended.
- **Numbers and dates.** It does not count or do arithmetic reliably, so extract parts with the model and compute in code.
- **Large, noisy state.** Accuracy drops with irrelevant context, so filter first.
- **Adversarial text.** Injected instructions inside the state can steer answers.
- **Option order bias.** It leans toward the first Choice option, so shuffle and re-check.
- **No generation.** Use a normal LLM when you need prose or code.

## What is unknown

- The model architecture, parameter count and how the parallel sampler works. TypeSafe has only said it is neither small nor an LLM.
- The RLCD objective and training data sources. The FAQ entries on both are collapsed on the launch page.
- Performance on public benchmarks and on non-English text, where English is the strongest.

## Who should try it

Jev fits routing, classification, scoring, extraction-by-selection, guardrails and real-time decisions where an LLM call is too slow or too loose. It does not fit open-ended generation. A sensible pattern is to use Jev for the many cheap gate decisions and call a large LLM only for the rare case that needs reasoning or writing.
