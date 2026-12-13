---
title: Real-vehicle Data Pipeline
hide:
  - navigation
  - toc
---

<div class="project-page" markdown>

<div class="project-hero" markdown>

<div class="project-hero__eyebrow">Research project · Jun 2026 – present · Ongoing</div>

<h1 class="project-hero__title">Real-vehicle Data Pipeline</h1>

<p class="project-hero__lead">From raw vehicle logs to training data with reasoning labels, and adapting a driving VLA to a new vehicle and its camera rig.</p>

<div class="project-tags"><span class="tag">VLA</span><span class="tag">Auto-labeling</span><span class="tag">Chain-of-Causation</span><span class="tag">Domain transfer</span></div>

<div class="project-hero__buttons" markdown>

[:material-brain: ML Platform](https://ysh-research.github.io/YSH-research-ml-platform-public/){ .md-button .md-button--primary } [:material-trophy-outline: OOD Challenge](../../Projects/E2E/OOD-Reasoning-Challenge-2026/OOD-Reasoning-Challenge-2026.md){ .md-button } <span class="md-button is-soon">:fontawesome-brands-github: Code (soon)</span>

</div>

</div>

<figure class="figure-slot figure-slot--wide">
<div class="figure-slot__box">Teaser image</div>
<figcaption>The new vehicle and its camera rig.</figcaption>
</figure>

## Overview

To drive our own vehicle, the model has to work with a different camera rig and with data
that nobody has labeled. This project builds the path from raw vehicle logs to training
data, including the reasoning labels, and adapts the model to the new cameras.

The whole pipeline was rehearsed on public driving data before the real vehicle.

## Pipeline

<div class="flow">
<div class="flow__step">
<div class="flow__num">1</div>
<div class="flow__title">Convert</div>
<div class="flow__text">Raw camera and ego-motion logs → the model's input format: multi-camera video, calibration, 10 Hz ego motion.</div>
</div>
<div class="flow__step">
<div class="flow__num">2</div>
<div class="flow__title">Auto-label</div>
<div class="flow__text">Pick key moments from the ego motion; a VLM writes a Chain-of-Causation label: what the car does and why.</div>
</div>
<div class="flow__step">
<div class="flow__num">3</div>
<div class="flow__title">Check</div>
<div class="flow__text">Score the labels with judge models and drop the ones that contradict the recorded motion.</div>
</div>
<div class="flow__step">
<div class="flow__num">4</div>
<div class="flow__title">Adapt</div>
<div class="flow__text">Fine-tune the model on the new camera rig, for both trajectory and reasoning.</div>
</div>
</div>

<figure class="figure-slot">
<div class="figure-slot__box">Figure: example label</div>
<figcaption>A key moment from a drive and the label the pipeline wrote for it.</figcaption>
</figure>

## Outputs

<div class="icon-grid" markdown>

<div class="icon-card" markdown>
:material-trophy-outline:
<div class="icon-card__title" markdown>[OOD Reasoning Challenge 2026 · Track 2](../../Projects/E2E/OOD-Reasoning-Challenge-2026/OOD-Reasoning-Challenge-2026.md)</div>
<div class="icon-card__text">The auto-labeling stage, tested on a public benchmark: 2nd-highest score on the public leaderboard.</div>
</div>

</div>

## Records

Runs are logged in my experiment hub. A public copy with the settings and code links
(result values hidden) is at [ML Platform](https://ysh-research.github.io/YSH-research-ml-platform-public/).

<figure class="figure-slot">
<div class="figure-slot__box">Figure: experiment hub</div>
<figcaption>Runs of this project in the ML Platform.</figcaption>
</figure>

## Results

<div class="soon-note" markdown>
:material-clock-outline: Results will be added later.
</div>

</div>
