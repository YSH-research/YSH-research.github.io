---
hide:
  - navigation
  - toc
---

# **Research**

Vision-language-action (VLA) models for autonomous driving: making them run on in-vehicle compute and training them for a real vehicle. Earlier work on diffusion planning and reinforcement learning is listed below.

---

## **Projects**

<div class="feature-grid" markdown>

<div class="feature-card" markdown>
<div class="feature-card__thumb project-card__thumb--empty">Image coming soon</div>
<div class="feature-card__body" markdown>

<div class="feature-card__meta">Sep 2026 – present · Ongoing</div>

[Real-time VLA on Jetson Thor](Real-time-VLA-on-Thor/Real-time-VLA-on-Thor.md){ .feature-card__title }

<div class="feature-card__desc">Layer pruning with knowledge distillation, FP8/NVFP4 quantization and TensorRT, so that a 10B driving VLA runs in real time on in-vehicle compute.</div>

<div class="project-tags"><span class="tag">VLA</span><span class="tag">Pruning</span><span class="tag">Distillation</span><span class="tag">Quantization</span><span class="tag">TensorRT</span></div>

</div>
</div>

<div class="feature-card" markdown>
<div class="feature-card__thumb project-card__thumb--empty">Image coming soon</div>
<div class="feature-card__body" markdown>

<div class="feature-card__meta">Jun 2026 – present · Ongoing</div>

[Real-vehicle Data Pipeline](Real-vehicle-Data-Pipeline/Real-vehicle-Data-Pipeline.md){ .feature-card__title }

<div class="feature-card__desc">From raw vehicle logs to training data with reasoning labels (VLM auto-labeling), and adapting the model to a new camera rig.</div>

<div class="project-tags"><span class="tag">VLA</span><span class="tag">Auto-labeling</span><span class="tag">Chain-of-Causation</span><span class="tag">Domain transfer</span></div>

</div>
</div>

</div>

---

## **Earlier Work**

Studies and experiments from before the VLA work.

| Project | Topic | Tags |
| --- | --- | --- |
| [DiffusionPlanner on nuPlan](DiffusionPlanner_Nuplan.md) | Transformer-based diffusion planner evaluated on the nuPlan closed-loop benchmark | nuPlan · Diffusion |
| [DiffusionDriveV2 — E2E + RL](DiffusionDriveV2_E2E,RL.md) | End-to-end diffusion driving with reinforcement learning fine-tuning | E2E · RL |
| [BC-SAC + V-Max](BC-SAC_VMax.md) | Behavior Cloning + Soft Actor-Critic on Waymax via V-Max | Waymax · SAC |

---

## **Explorations**

Lighter work that is not a paper: running inference on released checkpoints, reproducing published numbers, and small benchmarks that tell me whether a direction is worth a full study.

| Trial | What I ran | Status |
| --- | --- | --- |
| Trial title goes here | Model / dataset / what I measured | Planned |
