---
hide:
  - navigation
  - toc
---

# **Presentations**

Talks about my own work, rebuilt in English from my lab seminars, and the list of every lab seminar I have given since January 2025.

---

## **Featured talks**

<div class="feature-grid" markdown>

<div class="feature-card feature-card--talk" markdown>
![Slide 3: block diagram of the end-to-end model inside Autoware](Talks/End-to-end-driving-inside-Autoware/slides/s03.jpg){ .feature-card__thumb .off-glb loading=lazy }
<div class="feature-card__body" markdown>

<div class="feature-card__meta">Engineering · Dec 2025 – Jun 2026 · 14 slides</div>

[End-to-end driving inside Autoware](Talks/End-to-end-driving-inside-Autoware/End-to-end-driving-inside-Autoware.md){ .feature-card__title }

<div class="feature-card__desc">TensorRT export of end-to-end driving models, a closed-loop parity check against PyTorch and the paper, and a Simplex safety layer for the cases where the network still fails.</div>

<div class="project-tags"><span class="tag">Autoware</span><span class="tag">TensorRT</span><span class="tag">E2E driving</span><span class="tag">CARLA</span><span class="tag">Safety</span></div>

</div>
</div>

<div class="feature-card feature-card--talk" markdown>
![Slide 4: the lab's MLOps rack with edge boards and two PCs](Talks/ML-Platform/slides/s04.jpg){ .feature-card__thumb .off-glb loading=lazy }
<div class="feature-card__body" markdown>

<div class="feature-card__meta">Engineering · Jan – Nov 2026 · 7 slides</div>

[ML Platform: making every number traceable to its code, data and model](Talks/ML-Platform/ML-Platform.md){ .feature-card__title }

<div class="feature-card__desc">Every number I report leads back to the exact code, data and model: from MLflow + DVC to a read-only lineage hub on a Jetson Orin Nano.</div>

<div class="project-tags"><span class="tag">MLOps</span><span class="tag">MLflow</span><span class="tag">Hugging Face</span><span class="tag">Jetson</span></div>

</div>
</div>

<div class="feature-card feature-card--talk" markdown>
![Slide 4: SAC training curves and the agent driving in CARLA](Talks/Learning-to-drive-with-RL/slides/s04.jpg){ .feature-card__thumb .off-glb loading=lazy }
<div class="feature-card__body" markdown>

<div class="feature-card__meta">Research · 2025 · 9 slides</div>

[Learning to drive with RL: lessons from CARLA, Waymax and V-Max (2025)](Talks/Learning-to-drive-with-RL/Learning-to-drive-with-RL.md){ .feature-card__title }

<div class="feature-card__desc">My first research year as one story: what failed with reinforcement learning in CARLA, what worked with real driving logs in V-Max, and why it led me to end-to-end driving.</div>

<div class="project-tags"><span class="tag">Reinforcement learning</span><span class="tag">Imitation learning</span><span class="tag">CARLA</span><span class="tag">Waymax</span><span class="tag">V-Max</span></div>

</div>
</div>

</div>

<div class="soon-note" markdown>

Talks on my current VLA projects will be added in early 2027.

</div>

---

## **Seminar archive**

Lab seminars since January 2025, newest first. Most were given in Korean; the titles here are in English. Linked titles open the slides, and linked topics lead to a featured talk.

| Date | Title | Topic |
| --- | --- | --- |
| 2026.11.13 | Compressing a driving VLA for Jetson Thor: pruning, distillation and deployment | VLA compression · Reasoning labels |
| 2026.10.24 | Alpamayo 1.5 on Jetson Thor: latency, training-free speed-ups and model shrinking | VLA compression |
| 2026.09.23 | Paper review: Alpamayo, a reasoning VLA for driving | VLA review |
| 2026.09.11 | Experiment hub, reasoning-label quality and first Alpamayo runs on Jetson Thor | [MLOps](Talks/ML-Platform/ML-Platform.md) · Reasoning labels |
| 2026.08.14 | MLOps station upgrade, reasoning auto-labels and a fine-tuning plan | [MLOps](Talks/ML-Platform/ML-Platform.md) · Reasoning labels |
| 2026.08.01 | MLOps station, a simulator bridge for Autoware and reasoning auto-labeling | [MLOps](Talks/ML-Platform/ML-Platform.md) · Autoware · Reasoning labels |
| 2026.06.05 | Hybrid end-to-end and rule-based driving in Autoware: TensorRT parity and a Simplex safety layer | [E2E in Autoware](Talks/End-to-end-driving-inside-Autoware/End-to-end-driving-inside-Autoware.md) |
| 2026.05.08 | VLA foundation models for driving: AutoVLA vs Alpamayo | VLA review |
| 2026.04.17 | TensorRT end-to-end models in Autoware: GenAD and DriveTransformer | [E2E in Autoware](Talks/End-to-end-driving-inside-Autoware/End-to-end-driving-inside-Autoware.md) |
| 2026.04.03 | [Alpamayo Fine-Tuning & Autoware & GRPO Research](Assets/2026-04-03/2026-04-03.md) | [E2E in Autoware](Talks/End-to-end-driving-inside-Autoware/End-to-end-driving-inside-Autoware.md) · Diffusion planning |
| 2026.03.20 | [3DGS & Alpamayo & RL Fine-Tuning](Assets/2026-03-20/2026-03-20.md) | 3DGS · Diffusion planning · [E2E in Autoware](Talks/End-to-end-driving-inside-Autoware/End-to-end-driving-inside-Autoware.md) |
| 2026.02.27 | [GRPO Sanity Check & Quantization & Autoware PR](Assets/2026-02-27/2026-02-27.md) | Diffusion planning · [E2E in Autoware](Talks/End-to-end-driving-inside-Autoware/End-to-end-driving-inside-Autoware.md) |
| 2026.02.13 | [Diffusion-Planner Analysis & Autoware Integration](Assets/2026-02-13/2026-02-13.md) | Diffusion planning · [E2E in Autoware](Talks/End-to-end-driving-inside-Autoware/End-to-end-driving-inside-Autoware.md) |
| 2026.01.29 | [E2E With Diffusion Model Planning](Assets/2026-01-29/2026-01-29.md) | Diffusion planning · [MLOps](Talks/ML-Platform/ML-Platform.md) |
| 2026.01.09 | 2025 recap, research goal and DiffusionDrive | Diffusion planning · [E2E in Autoware](Talks/End-to-end-driving-inside-Autoware/End-to-end-driving-inside-Autoware.md) |
| 2025.12.18 | End-to-end driving survey and VAD inside Autoware | E2E models · [E2E in Autoware](Talks/End-to-end-driving-inside-Autoware/End-to-end-driving-inside-Autoware.md) |
| 2025.12.08 | End-to-end training in CARLA and a review of RAD (3DGS-based RL) | E2E models · 3DGS |
| 2025.11.24 | Behaviour cloning works in V-Max; a plan for offline + online RL | [RL for driving](Talks/Learning-to-drive-with-RL/Learning-to-drive-with-RL.md) |
| 2025.11.10 | Behaviour cloning with V-Max and ScenarioMax | [RL for driving](Talks/Learning-to-drive-with-RL/Learning-to-drive-with-RL.md) |
| 2025.11.03 | Waymax and a first behaviour-cloning policy | [RL for driving](Talks/Learning-to-drive-with-RL/Learning-to-drive-with-RL.md) |
| 2025.10.27 | Imitation + RL: CARLA Leaderboard setup and the Waymo tools | [RL for driving](Talks/Learning-to-drive-with-RL/Learning-to-drive-with-RL.md) |
| 2025.10.20 | Paper review: Imitation Is Not Enough (BC-SAC) | [RL for driving](Talks/Learning-to-drive-with-RL/Learning-to-drive-with-RL.md) |
| 2025.09.26 | Self-introduction and research topic: RL for trajectory tracking | [RL for driving](Talks/Learning-to-drive-with-RL/Learning-to-drive-with-RL.md) |
| 2025.09.21 | Open-source RL vs MPC in CARLA | [RL for driving](Talks/Learning-to-drive-with-RL/Learning-to-drive-with-RL.md) · MPC |
| 2025.09.19 | RL for bearing fault diagnosis: first experiments | RL side project |
| 2025.09.12 | RL for rolling-bearing fault diagnosis | RL side project |
| 2025.09.05 | Simulink–ROS 2 reference node for MPC and a first RL attempt in CARLA | MPC · [RL for driving](Talks/Learning-to-drive-with-RL/Learning-to-drive-with-RL.md) |
| 2025.08.22 | Path-following RL environment and deep RL basics (DQN to DDPG) | [RL for driving](Talks/Learning-to-drive-with-RL/Learning-to-drive-with-RL.md) |
| 2025.08.08 | Latest Autoware with CARLA and MPC fundamentals | Autoware · MPC |
| 2025.07.25 | Course teaching-assistant report, weeks 1–6 | Teaching |
| 2025.01.30 | Trip report (Automotive World, Japan) and Autoware course material | Lab |
