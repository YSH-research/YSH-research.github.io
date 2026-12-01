# **Real-time VLA on Jetson Thor**

| Period | Status | Target |
|---|---|---|
| Sep 2026 – present | Ongoing | NVIDIA Jetson Thor (in-vehicle compute) |

<div class="project-tags"><span class="tag">VLA</span><span class="tag">Pruning</span><span class="tag">Distillation</span><span class="tag">Quantization</span><span class="tag">TensorRT</span></div>

<div class="project-card__thumb project-card__thumb--empty">Image coming soon</div>

## Overview

Alpamayo 1.5 is a 10B-parameter vision-language-action (VLA) driving model. It reads the
camera frames, explains the driving situation in text (Chain-of-Causation), and plans a
trajectory with a flow-matching action expert. At full size it is too slow for real-time
control on in-vehicle compute.

This project makes it run in real time on NVIDIA Jetson Thor while keeping both its
trajectories and its reasoning.

## Approach

| Axis | What I do |
|---|---|
| Model size | Remove whole layers, then recover quality with knowledge distillation from the original model |
| Precision | FP8 / NVFP4 quantization with NVIDIA Model Optimizer |
| Runtime | TensorRT engines on Thor, with latency measured stage by stage (vision, prefill, decoding, action) |

## Timeline

| Version | Period | Idea | Status |
|---|---|---|---|
| Ver1 | Oct – Nov 2026 | Depth pruning + distillation, comparing several loss combinations | Done |
| Ver2 | Nov 2026 | Staged pipeline: distill the language side first, then rebuild the action expert | Closed: no gain over Ver1 at a higher training cost |
| Ver3 | Nov 2026 – | Revised plan built on what Ver1 and Ver2 showed | Ongoing |

Side track: quantization and TensorRT kernel work on the smaller Alpamayo 2 Edge model.

## Evaluation

- Open-loop trajectory error on a held-out test set
- Reasoning quality, scored by a judge model, and driving QA
- Closed-loop driving in AlpaSim (neural-rendered scenes)
- Latency on Jetson Thor, under the same protocol for every model

## Records

Every training and evaluation run is logged in my experiment hub. A public copy with the
settings and code links (result values hidden) is at
[ML Platform](https://ysh-research.github.io/ml-platform/).

## Results

Results will be added later.
