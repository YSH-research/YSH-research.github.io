---
title: Real-time VLA on Jetson Thor
hide:
  - navigation
  - toc
---

<div class="project-page" markdown>

<div class="project-hero" markdown>

<div class="project-hero__eyebrow">Research project · Sep 2026 – present · Ongoing</div>

<h1 class="project-hero__title">Real-time VLA on Jetson Thor</h1>

<p class="project-hero__lead">Making a 10B-parameter driving VLA run in real time on in-vehicle compute, through layer pruning with knowledge distillation, FP8/NVFP4 quantization and TensorRT.</p>

<div class="project-tags"><span class="tag">VLA</span><span class="tag">Pruning</span><span class="tag">Distillation</span><span class="tag">Quantization</span><span class="tag">TensorRT</span><span class="tag">Jetson Thor</span></div>

<div class="project-hero__buttons" markdown>

[:material-brain: ML Platform](https://ysh-research.github.io/YSH-research-ml-platform-public/){ .md-button .md-button--primary } <span class="md-button is-soon">:fontawesome-brands-github: Code (soon)</span> <span class="md-button is-soon">:material-file-document-outline: Paper (soon)</span> <span class="md-button is-soon">:material-play-circle-outline: Video (soon)</span>

</div>

</div>

<figure class="figure-slot figure-slot--wide">
<div class="figure-slot__box">Teaser image or video</div>
<figcaption>The compressed model driving, with its reasoning and planned trajectory.</figcaption>
</figure>

## Overview

Alpamayo 1.5 is a 10B-parameter vision-language-action (VLA) driving model. It reads the
camera frames, explains the driving situation in text (Chain-of-Causation), and plans a
trajectory with a flow-matching action expert. At full size it is too slow for real-time
control on in-vehicle compute.

This project makes it run in real time on NVIDIA Jetson Thor while keeping both its
trajectories and its reasoning.

## Approach

<div class="icon-grid" markdown>

<div class="icon-card" markdown>
:material-layers-minus:
<div class="icon-card__title">Model size</div>
<div class="icon-card__text">Remove whole layers, then recover quality with knowledge distillation from the original model.</div>
</div>

<div class="icon-card" markdown>
:material-numeric:
<div class="icon-card__title">Precision</div>
<div class="icon-card__text">FP8 / NVFP4 quantization with NVIDIA Model Optimizer.</div>
</div>

<div class="icon-card" markdown>
:material-rocket-launch-outline:
<div class="icon-card__title">Runtime</div>
<div class="icon-card__text">TensorRT engines on Thor, with latency measured stage by stage: vision, prefill, decoding, action.</div>
</div>

</div>

<figure class="figure-slot">
<div class="figure-slot__box">Figure: model structure</div>
<figcaption>Vision encoder, language model and action expert, and where layers are removed.</figcaption>
</figure>

## Timeline

<div class="stepper">
<div class="step step--done">
<div class="step__marker"></div>
<div class="step__head"><span class="step__name">Ver1</span><span class="step__badge">Done</span></div>
<div class="step__when">Oct – Nov 2026</div>
<div class="step__text">Depth pruning + distillation, comparing several loss combinations.</div>
</div>
<div class="step step--closed">
<div class="step__marker"></div>
<div class="step__head"><span class="step__name">Ver2</span><span class="step__badge">Closed</span></div>
<div class="step__when">Nov 2026</div>
<div class="step__text">Staged pipeline: distill the language side first, then rebuild the action expert. No gain over Ver1 at a higher training cost.</div>
</div>
<div class="step step--now">
<div class="step__marker"></div>
<div class="step__head"><span class="step__name">Ver3</span><span class="step__badge">Ongoing</span></div>
<div class="step__when">Nov 2026 –</div>
<div class="step__text">Revised plan built on what Ver1 and Ver2 showed.</div>
</div>
</div>

Side track: quantization and TensorRT kernel work on the smaller Alpamayo 2 Edge model.

## Evaluation

<div class="icon-grid icon-grid--4" markdown>

<div class="icon-card" markdown>
:material-chart-line:
<div class="icon-card__title">Open-loop</div>
<div class="icon-card__text">Trajectory error on a held-out test set.</div>
</div>

<div class="icon-card" markdown>
:material-comment-text-outline:
<div class="icon-card__title">Reasoning</div>
<div class="icon-card__text">Reasoning quality scored by a judge model, plus driving QA.</div>
</div>

<div class="icon-card" markdown>
:material-steering:
<div class="icon-card__title">Closed-loop</div>
<div class="icon-card__text">Driving in AlpaSim, on neural-rendered scenes.</div>
</div>

<div class="icon-card" markdown>
:material-timer-outline:
<div class="icon-card__title">Latency</div>
<div class="icon-card__text">Measured on Jetson Thor under the same protocol for every model.</div>
</div>

</div>

## Records

Every training and evaluation run is logged in my experiment hub. A public copy with the
settings and code links (result values hidden) is at
[ML Platform](https://ysh-research.github.io/YSH-research-ml-platform-public/).

<figure class="figure-slot">
<div class="figure-slot__box">Figure: experiment hub</div>
<figcaption>Runs of this project in the ML Platform.</figcaption>
</figure>

## Results

<div class="soon-note" markdown>
:material-clock-outline: Results will be added later.
</div>

</div>
