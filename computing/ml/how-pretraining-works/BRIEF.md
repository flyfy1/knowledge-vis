# BRIEF: 大模型的预训练：它到底在学什么，为什么学完就“知道”东西 / What Pretraining Teaches a Language Model

Path: `computing/ml/how-pretraining-works/`. Stage: university. Template essay (content.zh.md + figures + page.json
"layout"), built by `node scripts/build-pages.cjs <dir>`. Requested 2026-12-10: "写一下大模型预训练这一块：具体是怎么做的？
为什么预训练可以帮助大模型更好地回答问题，并加到大模型的知识体系里？" The owner asked for content first and no deep
research: **every source below was cited from the writer's own knowledge and was not opened.** Numbers the writer
was unsure of are written as round figures ("约", "几百", "四百多") or left out. A reviewer should open the rows marked
"check" before registration.

## The one question

一个只练“猜下一个词”的程序，为什么能回答“埃菲尔铁塔在哪个城市”？知识存在哪里，为什么有的记得牢、有的记不住？

## Chapters, concepts, models

| # | Chapter | Concept | Lab (model) | Diagram |
|---|---|---|---|---|
| 1 | 从网页到教材：预训练的数据 | `pretraining-data-pipeline` | — | dg-pipeline (schematic) |
| 2 | 唯一的练习：猜下一个 token | — (next-token owned by how-a-chatbot-writes ch2) | lab1: 64-token toy world, interpolated Witten–Bell n-gram (orders 1–5) trained by counting, held-out bits/token, exact entropy-rate floor, live samples, per-token bit strip | dg-shift |
| 3 | 预测就是压缩 | `prediction-is-compression` | reuses lab1 (per-kind bits) | dg-code (schematic) |
| 4 | 把训练铺开 | `distributed-training-parallelism` | lab2: noisy quadratic model (Zhang et al. 2019), exact expected loss, three LR schedules, batch size, divergence above η = 2 | dg-parallel |
| 5 | 多大的模型读多少书 | — (scaling laws owned by what-a-frontier-model-takes ch5; recap + link) | lab3: Chinchilla loss (Epoch 2024 refit, same coefficients as the frontier page) with a serving bill 2N per token (after Sardana & Frankle 2023) | — |
| 6 | 知识住在哪里 | `mlp-key-value-memory` | lab4: d×d linear key–value memory, delta-rule writes, Zipf exposures, accuracy by frequency decile | dg-recall (schematic) |
| 7 | 冷门的事、编出来的事和截止日期 | `long-tail-knowledge-cutoff` | reuses lab1 (frequent vs rare facts) and lab4 (Zipf, once-seen share) | — |
| 8 | 从续写机到助手 | — (SFT/RLHF owned by frontier ch7, ICL/induction heads by frontier ch1) | — | dg-stages (schematic) |
| 9 | 怎么给模型添新知识 | `adding-knowledge-to-llm` | lab5: the lab4 memory, add new facts by fine-tune only / replay / retrieval | dg-three |
| 10 | 前沿与没有答案的问题 | `pretraining-frontier` | — | dg-ledger |
| 11 | 收尾：三个问题 | not a concept | — | — |

6 concepts + frontier. 5 labs, 8 diagrams. Content: content.zh.md ≈ 31,600 characters (Python `len`, the method that
gives 27,408 for why-we-choose-badly), 11 chapters; content.en.md written as an English essay after the Chinese.

Aliases checked by `tests/models.cjs` against `site-registry.json` (all other pages) and `atlas/data.js`. Deliberately
not taken: 算术编码 / arithmetic coding (how-much-a-wire-can-carry), 混合精度训练 / mixed precision training
(how-a-cpu-does-math), batch size (the-best-under-constraints), AI幻觉 / hallucination (how-a-chatbot-writes ch9),
RAG / 检索增强 and superposition (what-a-frontier-model-takes), 上下文学习 / in-context learning (induction-head),
规模定律 / scaling law / Chinchilla, 学习率 / learning rate, 交叉熵, token / BPE, 下一个词预测, 数据会用完吗.

Proposed edges (from>to:type, chapter): `training-cross-entropy>prediction-is-compression:foundation` (ch2–3),
`entropy>prediction-is-compression:connection` (ch3), `gradient-descent>distributed-training-parallelism:foundation`
(ch4), `scaling-laws-chinchilla>pretraining-frontier:connection` (ch5, ch10), `attention-head>mlp-key-value-memory:foundation`
(ch6), `interpretability-ablation>mlp-key-value-memory:connection` (ch6), `mlp-key-value-memory>long-tail-knowledge-cutoff:foundation`
(ch7), `using-chatbots-wisely>long-tail-knowledge-cutoff:connection` (ch7), `lora-finetuning>adding-knowledge-to-llm:connection`
(ch8–9), `speculative-decoding>adding-knowledge-to-llm:connection` (RAG lives there, ch9),
`pretraining-data-pipeline>long-tail-knowledge-cutoff:foundation` (ch1, ch7).

## Convert at registration

- No links to unregistered pages; every `[[…]]` points at a live page (how-a-chatbot-writes, what-a-frontier-model-takes,
  entropy, gradient-descent, backpropagation, embeddings, attention-mechanism, how-a-cpu-does-math).
- page.json has no `status`; the registrar adds the registry fields, the provenance entry and the usual steps.
- `provenanceNote` names the writer only and says the sources were not opened and the essay is unreviewed; update it
  after review.
- The page has no `"languages"` stub: English is complete.

## Main sources (from memory, not opened; "check" = verify the stated figure before registration)

| Claim in the essay | Source | Status |
|---|---|---|
| GPT-3 trained on ~300B tokens; Common Crawl weighted most but read partly, Wikipedia read several times; 13-gram contamination check | Brown et al. 2020 | check wording "几遍 / several times" |
| Llama 3: >15T tokens; 8B model still improving at 15T; up to 16K H100; 400+ unexpected interruptions in 54 days | Grattafiori et al. (Meta) 2024 | check "四百多 / more than four hundred" (memory: 419 unexpected of 466) |
| Common Crawl since 2008, billions of pages per crawl | commoncrawl.org | check |
| C4 rules (terminal punctuation, lorem ipsum, curly braces) | Raffel et al. 2020 | check |
| Gopher quality rules | Rae et al. 2021 | — |
| FineWeb-Edu: LLM-rated sample of a few hundred thousand pages → classifier | Penedo et al. 2024 | check sample size (memory: ~450k, Llama-3-70B-Instruct) |
| 61-word sentence repeated >60,000 times in C4; ~10× less memorised emission after dedup | Lee et al. 2022 | check both figures |
| GPT-2 vocab ~50k, Llama 3 ~128k | GPT-2 (50,257), Llama 3 (128,256) | — |
| Language modelling is compression; text-trained LM beats PNG/FLAC on image patches/audio | Delétang et al. 2023 | figures deliberately omitted |
| Othello-GPT board probe and interventions; linear representation | Li et al. 2023; Nanda et al. 2023 | — |
| GPT-3 batch ~3.2M tokens | Brown et al. 2020 Table 2.1 | — |
| Adam 2014; AdamW decoupled weight decay 2017 | Kingma & Ba; Loshchilov & Hutter | — |
| WSD schedule popular since 2024 | e.g. MiniCPM (Hu et al. 2024) | not cited by name |
| PaLM ~20 loss spikes, restart ~100 steps back, skip 200–500 batches | Chowdhery et al. 2022 | check |
| 16 bytes/parameter for mixed-precision Adam | Rajbhandari et al. 2019 (ZeRO) | — |
| Megatron-LM 2019, GPipe 2018 | Shoeybi et al.; Huang et al. | — |
| Kaplan 2020, Hoffmann 2022, ~20 tokens/param; Epoch 2024 refit coefficients | lab coefficients copied from what-a-frontier-model-takes/models.js | — |
| Inference-aware scaling | Sardana & Frankle 2023 | — |
| Repeating data up to ~4 epochs ≈ fresh data | Muennighoff et al. 2023 | — |
| FFN as key–value memories | Geva et al. 2021 | — |
| Causal tracing, mid-layer MLP at last subject token, ROME edit (Eiffel Tower → Rome) | Meng et al. 2022 | — |
| Subject enrichment → relation → attribute extraction | Geva et al. 2023 | — |
| ~2 bits/parameter knowledge capacity at ~1000 exposures; paraphrase augmentation needed for extraction | Allen-Zhu & Li 2023–2024 (Physics of LMs 3.1, 3.3) | check exposure count |
| Long-tail QA accuracy tracks relevant-document count | Kandpal et al. 2023 | — |
| Reversal curse | Berglund et al. 2023 | — |
| Hallucination rate ≥ ~singleton rate for arbitrary facts; evals reward guessing (Sept 2025) | Kalai, Nachum, Vempala, Zhang 2025 | check the exact form of the bound |
| Effective cutoffs earlier than reported (2024) | Cheng et al. 2024 "Dated Data" | named only as "2024 有研究" |
| InstructGPT 1.3B preferred over GPT-3 175B | Ouyang et al. 2022 | — |
| LIMA: 1,000 examples on LLaMA-65B; superficial alignment hypothesis | Zhou et al. 2023 | — |
| Few-shot ICL; implicit Bayesian inference; induction heads; random labels; flipped labels | Brown 2020; Xie 2021; Olsson 2022; Min 2022; Wei 2023 | — |
| Don't Stop Pretraining; Code Llama ~500B code tokens | Gururangan et al. 2020; Rozière et al. 2023 | check 500B |
| Fine-tuning vs retrieval for knowledge injection | Ovadia et al. 2023 | — |
| Unknown facts learned slowly in fine-tuning and raise hallucination | Gekhman et al. 2024 | — |
| RAG named | Lewis et al. 2020 | — |
| DeepSeek-V3 14.8T tokens, FP8 training (Dec 2024) | DeepSeek-AI 2024 | — |
| phi-1 1.3B, synthetic textbooks | Gunasekar et al. 2023 | — |
| Public human text stock "few hundred trillion tokens", exhausted 2026–2032 | Villalobos et al. (Epoch) 2022/2024 | check |
| "Pretraining as we know it will end" (NeurIPS, Dec 2024) | Sutskever talk | — |
| Model collapse (Nature, July 2024) vs accumulate-not-replace | Shumailov et al. 2024; Gerstgrasser et al. 2024 | — |

## Models (all parameters TUNED unless named above)

- Toy world: 8 countries × 3 cities, 6 people, numbers 1–18, 8 function tokens (64). Sentence mix A 0.3 / B 0.25 /
  C 0.2 / D 0.25; Zipf rank⁻¹ cities over a seeded shuffle. Train 102,400 tokens (seed 7), held-out 3,000 (seed 99).
  Floor = exact entropy rate 1.44 bits/token; tests confirm by Monte Carlo and by a second Witten–Bell implementation.
- NQM: K = 100, hᵢ = 1/i, noise covariance H/B, T = 1,000 steps, warm-up 2%, WSD decay over the last 20%.
- Memory: K = 16 answers, delta rule step 0.5, seed 31; add-knowledge uses 48 old facts rehearsed 12 times, 24 new.

Status 2026-12-10 (writer): written, built, `--check` clean, `tests/models.cjs` and `tests/browser.cjs` passing.
Not yet reviewed; sources not opened (see table).

Status 2026-12-10 (reviewer, Fable): read both editions cold and checked the claims against the reviewer's own
knowledge; **sources still not opened**, so the "check" rows above are confirmed from memory only. Kept as written
(they match the reviewer's recollection in the rounded form used): Lee et al. 61-word sentence / >60,000 repeats /
~10× less memorised output; PaLM ~20 spikes, ~100 steps back, skip a few hundred batches; Llama 3 "more than four
hundred" unexpected interruptions in 54 days (419 of 466); FineWeb-Edu "a few hundred thousand" annotations;
Allen-Zhu & Li ~2 bits/parameter at ~1,000 exposures; Code Llama ~500B tokens; Epoch 2026–2032 and a few hundred
trillion tokens; Kalai et al. singleton-rate bound (already hedged in the ch7 take-away). Changes, mirrored in both
languages:

- ch11: added a short direct answer to the owner's two questions (how it is done; predict → compress → facts and
  structure in the weights → answering is continuation, post-training only teaches the form) and a one-line lead-in
  to the three questions (new keys ch11.p1, ch11.p2).
- ch4: GPT-3's 3.2M-token batch is the largest model's batch, not "late in training"; PaLM's own guess at the cause
  of its spikes added, with the lab marked as an analogy; English "noise shrinks in proportion to batch size" →
  "inversely proportional".
- ch5: Llama 3 "still improving at 15T" attributed to the release announcement, not the technical report.
- ch6: Geva key–value sentence reworded (the Chinese was garbled); the take-away said "two points" and listed three.
- ch7: Physics of LMs Part 3.1 dated 2023 (was 2024); Kandpal's questions are factual QA, not "general knowledge".
- ch8: the few-shot example is marked as an example and follows the paper's order (cheese is the query).
- ch9: RAG's authors were at Facebook (now Meta).
- ch10: added bullet e4 (fine-tuning does not reliably add facts) so the list matches the four items in the ledger
  diagram's Established column; phi-1 was trained on filtered code plus synthetic textbooks and exercises, not on
  synthetic data alone; the Epoch figures attributed to the 2024 update.
- Hero note, footer and page.json `provenanceNote` now say the essay was reviewed for reasonableness by Fable, with
  the sources not opened.

No number bound to a model changed, so no test changed. Build, `--check`, `tests/models.cjs` and
`tests/browser.cjs` rerun after the edits.
