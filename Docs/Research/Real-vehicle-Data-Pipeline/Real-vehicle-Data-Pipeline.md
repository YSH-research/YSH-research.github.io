# **Real-vehicle Data Pipeline**

| Period | Status | Target |
|---|---|---|
| Jun 2026 – present | Ongoing | A new vehicle with its own camera rig |

<div class="project-tags"><span class="tag">VLA</span><span class="tag">Auto-labeling</span><span class="tag">Chain-of-Causation</span><span class="tag">Domain transfer</span></div>

<div class="project-card__thumb project-card__thumb--empty">Image coming soon</div>

## Overview

To drive our own vehicle, the model has to work with a different camera rig and with data
that nobody has labeled. This project builds the path from raw vehicle logs to training
data, including the reasoning labels, and adapts the model to the new cameras.

The whole pipeline was rehearsed on public driving data before the real vehicle.

## Pipeline

| Stage | What it does |
|---|---|
| Convert | Raw camera and ego-motion logs → the model's input format (multi-camera video, calibration, 10 Hz ego motion) |
| Auto-label | Pick key moments from the ego motion, then a VLM writes a Chain-of-Causation label: what the car does and why |
| Check | Score the labels with judge models and drop the ones that contradict the recorded motion |
| Adapt | Fine-tune the model on the new camera rig, for both trajectory and reasoning |

## Outputs

- [OOD Reasoning Challenge 2026 · Track 2](../../Projects/E2E/OOD-Reasoning-Challenge-2026/OOD-Reasoning-Challenge-2026.md):
  the auto-labeling stage, tested on a public benchmark. 2nd-highest score on the public leaderboard.

## Records

Runs are logged in my experiment hub. A public copy with the settings and code links
(result values hidden) is at [ML Platform](https://ysh-research.github.io/ml-platform/).

## Results

Results will be added later.
