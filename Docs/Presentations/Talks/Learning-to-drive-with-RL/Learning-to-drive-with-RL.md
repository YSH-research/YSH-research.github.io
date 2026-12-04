---
title: "Learning to drive with RL: lessons from CARLA, Waymax and V-Max (2025)"
description: "My first research year as one story: what failed with reinforcement learning in CARLA, what worked with real driving logs in V-Max, and why it led me to end-to-end driving."
hide:
  - navigation
  - toc
---

<div class="project-page project-page--talk" markdown>

<div class="project-hero" markdown>

<div class="project-hero__eyebrow">Talk · Research · 2025 · 9 slides</div>

<h1 class="project-hero__title">Learning to drive with RL: lessons from CARLA, Waymax and V-Max (2025)</h1>

<p class="project-hero__lead">What failed, what worked, and why I moved to end-to-end driving</p>

<div class="project-tags"><span class="tag">Reinforcement learning</span><span class="tag">Imitation learning</span><span class="tag">CARLA</span><span class="tag">Waymax</span><span class="tag">V-Max</span></div>

<div class="project-hero__buttons" markdown>

[:material-file-pdf-box: Slides (PDF, 0.7 MB)](Learning-to-drive-with-RL.pdf){ .md-button .md-button--primary } [:material-microsoft-powerpoint: PowerPoint with speaker notes (1.2 MB)](Learning-to-drive-with-RL.pptx){ .md-button }

</div>

</div>

## About this talk

This talk is my first research year as one story: I set out to make reinforcement learning drive a car, and most of it did not work the way I hoped. I show what failed in CARLA, what finally worked with real driving logs in V-Max, and why that pushed me toward end-to-end and VLA models.

I rebuilt it in English in December 2026, based on my lab seminars of 2025. The PowerPoint file includes the speaker notes.

## Outline

<ol class="talk-outline" start="2">
<li>Goal: RL for the control step only, tracking a planned trajectory</li>
<li>First try: DDPG from scratch in CARLA never learned to drive</li>
<li>On an open-source CARLA setup, SAC learned to finish routes with turns</li>
<li>SAC beat my MPC on reward, but its steering and throttle chattered</li>
<li>So I moved from online RL in CARLA to driving logs in closed loop</li>
<li>Behaviour cloning on Waymax trained, but I could not close the loop</li>
<li>V-Max and ScenarioMax finally ran behaviour cloning in closed loop</li>
<li>What the RL year taught me, and why it led to E2E and VLA models</li>
</ol>

## Slides

<div class="talk-slides" markdown>

![Slide 1: Learning to drive with RL: lessons from CARLA, Waymax and V-Max (2025)](slides/s01.jpg){ loading=lazy data-gallery="Learning-to-drive-with-RL" }

![Slide 2: Goal: RL for the control step only, tracking a planned trajectory](slides/s02.jpg){ loading=lazy data-gallery="Learning-to-drive-with-RL" }

![Slide 3: First try: DDPG from scratch in CARLA never learned to drive](slides/s03.jpg){ loading=lazy data-gallery="Learning-to-drive-with-RL" }

![Slide 4: On an open-source CARLA setup, SAC learned to finish routes with turns](slides/s04.jpg){ loading=lazy data-gallery="Learning-to-drive-with-RL" }

![Slide 5: SAC beat my MPC on reward, but its steering and throttle chattered](slides/s05.jpg){ loading=lazy data-gallery="Learning-to-drive-with-RL" }

![Slide 6: So I moved from online RL in CARLA to driving logs in closed loop](slides/s06.jpg){ loading=lazy data-gallery="Learning-to-drive-with-RL" }

![Slide 7: Behaviour cloning on Waymax trained, but I could not close the loop](slides/s07.jpg){ loading=lazy data-gallery="Learning-to-drive-with-RL" }

![Slide 8: V-Max and ScenarioMax finally ran behaviour cloning in closed loop](slides/s08.jpg){ loading=lazy data-gallery="Learning-to-drive-with-RL" }

![Slide 9: What the RL year taught me, and why it led to E2E and VLA models](slides/s09.jpg){ loading=lazy data-gallery="Learning-to-drive-with-RL" }

</div>

## Built from these seminars

Each lab seminar has its own page with the original slides (most in Korean) and a PDF.

- [5 Sep 2025: Simulink–ROS 2 reference node for MPC and a first RL attempt in CARLA](../../Seminars/2025-09-05/2025-09-05.md)
- [22 Sep 2025: Open-source RL vs MPC in CARLA](../../Seminars/2025-09-22/2025-09-22.md)
- [27 Oct 2025: Imitation + RL: CARLA Leaderboard setup and the Waymo tools](../../Seminars/2025-10-27/2025-10-27.md)
- [3 Nov 2025: Waymax and a first behaviour-cloning policy](../../Seminars/2025-11-03/2025-11-03.md)
- [24 Nov 2025: Behaviour cloning works in V-Max; a plan for offline + online RL](../../Seminars/2025-11-24/2025-11-24.md)
- [9 Jan 2026: 2025 recap, research goal and DiffusionDrive](../../Seminars/2026-01-09/2026-01-09.md)

[:material-arrow-left: All presentations](../../Presentations.md)

</div>
