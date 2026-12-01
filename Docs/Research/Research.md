---
hide:
  - navigation
  - toc
---

# **Research**

Vision-language-action (VLA) models for autonomous driving: making them run on in-vehicle compute and training them for a real vehicle. Smaller trials and earlier studies are listed below.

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

## **Other Work**

Smaller trials around the main projects (released checkpoints, reproductions, quick benchmarks), and studies from before the VLA work.

| Project | What I did | Type | Tags |
| --- | --- | --- | --- |
| Camera-only 3D Gaussian Splatting | Built static 3DGS scenes from camera-only driving logs, and rendered NVIDIA's released neural scenes from a third-person view | Trial | 3DGS · Neural rendering |
| AlpaSim closed-loop | Ran Alpamayo as the ego driver in NVIDIA's AlpaSim, on neural-rendered scenes | Trial | Simulation · Closed-loop |
| FlashDrive | Tried the FlashDrive speed-up on the released Alpamayo weights | Trial | VLA · Inference |
| AutoVLA | Read the AutoVLA (NeurIPS 2025) code base, SFT and GRPO fine-tuning with action tokens, and set up its environment | Study | VLA · RL |
| [DiffusionPlanner on nuPlan](DiffusionPlanner_Nuplan.md) | Transformer-based diffusion planner evaluated on the nuPlan closed-loop benchmark | Study | nuPlan · Diffusion |
| [DiffusionDriveV2 — E2E + RL](DiffusionDriveV2_E2E,RL.md) | End-to-end diffusion driving with reinforcement learning fine-tuning | Study | E2E · RL |
| [BC-SAC + V-Max](BC-SAC_VMax.md) | Behavior Cloning + Soft Actor-Critic on Waymax via V-Max | Study | Waymax · SAC |
