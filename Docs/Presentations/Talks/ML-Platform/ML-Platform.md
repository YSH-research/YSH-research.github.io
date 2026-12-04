---
title: "ML Platform: making every number traceable to its code, data and model"
description: "Every number I report leads back to the exact code, data and model: from MLflow + DVC to a read-only lineage hub on a Jetson Orin Nano."
hide:
  - navigation
  - toc
---

<div class="project-page project-page--talk" markdown>

<div class="project-hero" markdown>

<div class="project-hero__eyebrow">Talk · Engineering · Jan – Nov 2026 · 7 slides</div>

<h1 class="project-hero__title">ML Platform: making every number traceable to its code, data and model</h1>

<p class="project-hero__lead">From MLflow + DVC to a read-only lineage hub, 2026</p>

<div class="project-tags"><span class="tag">MLOps</span><span class="tag">MLflow</span><span class="tag">Hugging Face</span><span class="tag">Jetson</span></div>

<div class="project-hero__buttons" markdown>

[:material-file-pdf-box: Slides (PDF, 0.4 MB)](ML-Platform.pdf){ .md-button .md-button--primary } [:material-microsoft-powerpoint: PowerPoint with speaker notes (0.4 MB)](ML-Platform.pptx){ .md-button }

</div>

</div>

## About this talk

This talk is about the engineering habit behind my research: every number I report has to lead back to the exact code, data and model that produced it. I go from the first MLflow + DVC workflow in January, through the hardware rack and the read-only hub on a Jetson Orin Nano, to the evaluation path every result follows today.

I rebuilt it in English in December 2026, based on my lab seminars from January to November 2026. The PowerPoint file includes the speaker notes.

## Outline

<ol class="talk-outline" start="2">
<li>A number is only useful if I can trace it back to what produced it</li>
<li>The first version: MLflow for runs, DVC and Git for data and code</li>
<li>An MLOps station: edge boards, two PCs and a KVM in one rack</li>
<li>The hub: four containers on a Jetson Orin Nano, read-only by design</li>
<li>One run page shows which code, model and data produced a result</li>
<li>Every number follows one path: register, run, record, compare, copy</li>
</ol>

## Slides

<div class="talk-slides" markdown>

![Slide 1: ML Platform: making every number traceable to its code, data and model](slides/s01.jpg){ loading=lazy data-gallery="ML-Platform" }

![Slide 2: A number is only useful if I can trace it back to what produced it](slides/s02.jpg){ loading=lazy data-gallery="ML-Platform" }

![Slide 3: The first version: MLflow for runs, DVC and Git for data and code](slides/s03.jpg){ loading=lazy data-gallery="ML-Platform" }

![Slide 4: An MLOps station: edge boards, two PCs and a KVM in one rack](slides/s04.jpg){ loading=lazy data-gallery="ML-Platform" }

![Slide 5: The hub: four containers on a Jetson Orin Nano, read-only by design](slides/s05.jpg){ loading=lazy data-gallery="ML-Platform" }

![Slide 6: One run page shows which code, model and data produced a result](slides/s06.jpg){ loading=lazy data-gallery="ML-Platform" }

![Slide 7: Every number follows one path: register, run, record, compare, copy](slides/s07.jpg){ loading=lazy data-gallery="ML-Platform" }

</div>

## Built from these seminars

Each lab seminar has its own page with the original slides (most in Korean) and a PDF.

- [29 Jan 2026: Diffusion-model planning for end-to-end driving: research goal and workflow](../../Seminars/2026-01-29/2026-01-29.md)

[:material-arrow-left: All presentations](../../Presentations.md)

</div>
