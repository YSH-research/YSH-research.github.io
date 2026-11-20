# **OOD Reasoning Challenge 2026, Track 2: from 0.45 to 0.81 in nine days**

> **TL;DR**
>
> - My auto-labeling system scored **0.8112** in Track 2 (Reasoning Auto-Labeling) of the
>   Physical AI AV OOD Reasoning Challenge 2026. That is the **second-highest score** on the
>   public leaderboard.
> - Final system: two fine-tuned models write 48 candidate explanations per event. A small
>   left/right gate drops the ones that contradict the car's recorded motion, and a consensus
>   pick (MBR) keeps one.
> - RL (GRPO, PPO), DPO, model soups and a 397B model as an extra voter all failed the
>   pass/fail rules I wrote before each run.

## The task

Each test item is a driving clip plus an event time. The system writes one short sentence that
says what the ego car does at that moment and why, for example *"Slow down because the lead
vehicle is braking."* NVIDIA calls this a Chain-of-Causation label.

A judge model, AlpaJudge-RB, compares the sentence with a human-written reference and returns
the probability that the two agree. The track score is the mean over 349 events. The reference
labels of this split are public, so the track runs on trust.

## Ground rules

| Split | Events | Used for |
|---|---|---|
| train | about 1,560 | training |
| dev (held-out train clips) | 166 | every choice: checkpoints, sample counts, gates, combinations |
| val (= the Track 2 test set) | 349 | scoring only, after the choice was made |

- Before each experiment I wrote down its pass/fail rule, for example "the paired 95%
  confidence interval on dev must be above zero". An idea that failed its rule stayed out,
  even when its average looked better.
- The val labels were never used for training or for selection.

## Step by step

![Track 2 score at each step](fig1_score_progression.png)

| Step | val score | What changed |
|---|---|---|
| Alpamayo 1.5, zero-shot | 0.447 | NVIDIA's driving VLA as released |
| Qwen3.5-27B, zero-shot | 0.618 | a general-purpose VLM with a detailed prompt |
| Alpamayo 1.5 + LoRA | 0.736 | fine-tuned on the train labels; consensus of 6 samples |
| + 32 samples, MBR | 0.762 | more samples, consensus pick (MBR) |
| **Final** | **0.807** (server **0.811**) | two fine-tuned models, 48 samples, left/right gate + MBR |

All rows use the same judge and the same 349 events. My local scoring reproduced the server
within 0.004.

## The final system

![Final system](fig2_pipeline.png)

1. **Two generators.** Alpamayo 1.5 (10B) with LoRA writes 32 samples per event (2 seeds × 16),
   and Qwen3.8-27B with LoRA writes 16. Both are fine-tuned on the train labels only. The Qwen
   LoRA (rank 16, 392 steps) fits on one 96 GB GPU with a 62 GB peak.
2. **Left/right gate.** In auto-labeling the car's motion is already recorded. A small
   patch-transformer reads the ego-motion time series and predicts the turn direction. When it
   is at least 70% confident, candidates whose stated direction contradicts it are dropped.
   The gate was active on 313 of the 349 events.
3. **Consensus pick (MBR).** The judge scores each remaining candidate against every other
   candidate, treating that one as the reference. The candidate with the highest average wins.
   This step needs no labels.

This combination was the best of 12 combinations registered in advance, by 5-fold
cross-validation on dev (0.856). On val it scored 0.807, which is +0.045 over the previous best
(95% CI +0.019 to +0.072). Dev overestimated val by 0.048. That is the price of picking the best
of 12.

## Why consensus and a direction gate

When I broke down the points lost on dev, about 80% came from explanations with the wrong
driving decision (for example "keep speed" when the car slowed down), not from wording.

- Many samples plus a consensus pick beat a single greedy answer: on dev, MBR over 32 samples
  was +0.039 (95% CI +0.018 to +0.063) above greedy decoding.
- Left/right mistakes can be checked against the motion the car actually made. On dev, adding
  the gate to the 48-sample MBR raised the cross-validated score from 0.824 to 0.856.

## What did not work

Each row is the dev change against the best system at that time.

| Idea | Result on dev | Verdict |
|---|---|---|
| RL with the judge as reward (GRPO) | +0.009 (16 samples) | below the bar |
| PPO with the judge as critic | −0.001 | no gain |
| Five learned rerankers | best +0.004 | no gain |
| LoRA on one model part at a time (11 variants) | best +0.014, bar +0.015 | below the bar |
| Model soups (weight averaging) | +0.013 (not significant), −0.010 | no gain |
| DPO on 823 preference pairs | best checkpoint = the starting one | no gain |
| 3,000 extra pseudo-labels | 0.781 vs 0.787 | no gain |
| Qwen3.5-397B as an extra generator / as a reranker | 0.842 / 0.849 vs 0.856 | no gain |
| Thinking mode | −0.083 | worse |

The lesson I keep: RL and soups made the average sample better, but they also made the samples
more alike. Consensus selection lives on diversity, so the gain vanished after MBR.

## Leaderboard

Public Track 2 board, checked on 2026-11-20:

| Row | Entry | top-1 score |
|---|---|---|
| 1 | JZ_Alpamayo1.5 | 0.8309 |
| 2 | JZ-Alpamayo1.5 | 0.8309 |
| 3 | **yshgit-AlpaCoC (mine)** | **0.8112** |
| 4 | Alpamayo-1.5-Supidupi-v7 | 0.8068 |

The board lists one row per entry name. The top score appears twice under two near-identical
names, so my entry sits in row 3 with the second-highest score.

## Takeaways

- Write the pass/fail rule before the run. It kept several "improvements" that were noise out
  of the final system.
- For text labels scored by a judge model, sample many and pick by consensus before reaching
  for RL.
- Use what the task gives you. Offline labeling sees the recorded motion, and a small
  time-series model caught direction errors that both large models kept making.

## Setup

- Hardware: one workstation with NVIDIA RTX PRO 6000 Blackwell GPUs (96 GB each).
- Timeline: October 22 to 30, 2026. The nine days were the final push on top of a zero-shot
  labeling pipeline I had built earlier (the Qwen3.5-27B zero-shot row above).
- Judge: AlpaJudge, reference-based variant.

## Links

- Challenge: <https://huggingface.co/spaces/nvidia/PhysicalAI-AV-OOD-Reasoning-Challenge-2026>
- Leaderboard: <https://huggingface.co/spaces/nvidia/PhysicalAI-OOD-Leaderboard>
- AlpaJudge: <https://github.com/NVlabs/alpajudge>
- Kumar and Byrne, *Minimum Bayes-Risk Decoding for Statistical Machine Translation*, NAACL 2004
- Wortsman et al., *Model Soups*, ICML 2022
- Shao et al., *DeepSeekMath* (GRPO), 2024
- Rafailov et al., *Direct Preference Optimization*, NeurIPS 2023

---

Also listed on [Competition](../../../Competition/Competition.md).
