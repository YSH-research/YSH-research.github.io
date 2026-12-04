---
title: "End-to-end driving inside Autoware"
description: "TensorRT export of end-to-end driving models, a closed-loop parity check against PyTorch and the paper, and a Simplex safety layer for the cases where the network still fails."
hide:
  - navigation
  - toc
---

<div class="project-page project-page--talk" markdown>

<div class="project-hero" markdown>

<div class="project-hero__eyebrow">Talk · Engineering · Dec 2025 – Jun 2026 · 14 slides</div>

<h1 class="project-hero__title">End-to-end driving inside Autoware</h1>

<p class="project-hero__lead">TensorRT deployment, parity checks and a Simplex safety layer</p>

<div class="project-tags"><span class="tag">Autoware</span><span class="tag">TensorRT</span><span class="tag">E2E driving</span><span class="tag">CARLA</span><span class="tag">Safety</span></div>

<div class="project-hero__buttons" markdown>

[:material-file-pdf-box: Slides (PDF, 1.5 MB)](End-to-end-driving-inside-Autoware.pdf){ .md-button .md-button--primary } [:material-microsoft-powerpoint: PowerPoint with speaker notes (4.9 MB)](End-to-end-driving-inside-Autoware.pptx){ .md-button }

</div>

</div>

## About this talk

This talk follows end-to-end driving models from research checkpoints to real-time nodes inside Autoware, the open-source driving stack. I converted them to TensorRT, checked in closed loop that the converted models still drive like the originals, and then designed a Simplex safety layer for the cases where they still fail. All results come from the CARLA simulator.

I rebuilt it in English in December 2026, based on my lab seminars from December 2025 to June 2026. The PowerPoint file includes the speaker notes.

## Outline

<ol class="talk-outline" start="2">
<li>Most E2E research optimizes benchmarks; I started from deployment</li>
<li>Inside Autoware, the E2E model replaces only the planning module</li>
<li>TensorRT export meant rewriting dynamic PyTorch code as static ops</li>
<li>TensorRT runs DriveTransformer at the 10 Hz camera rate in Autoware</li>
<li>Parity check: eight fixes aligned the TensorRT node with Bench2Drive</li>
<li>On 220 Bench2Drive routes, TensorRT matches PyTorch and the paper</li>
<li>GenAD on TensorRT collides more because it finishes more routes</li>
<li>In Autoware the TensorRT models drive, but avoidance is the weak spot</li>
<li>A narrower 60° camera FOV scored higher than the dataset&#x27;s 70°</li>
<li>A trajectory selector lets rule-based planning cover E2E failures</li>
<li>Simplex: use the E2E trajectory only while it stays in the safe set</li>
<li>From switching to projection: correct the E2E trajectory minimally</li>
<li>Takeaways: deploy first, check parity in closed loop, then guard</li>
</ol>

## Slides

<div class="talk-slides" markdown>

![Slide 1: End-to-end driving inside Autoware](slides/s01.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 2: Most E2E research optimizes benchmarks; I started from deployment](slides/s02.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 3: Inside Autoware, the E2E model replaces only the planning module](slides/s03.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 4: TensorRT export meant rewriting dynamic PyTorch code as static ops](slides/s04.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 5: TensorRT runs DriveTransformer at the 10 Hz camera rate in Autoware](slides/s05.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 6: Parity check: eight fixes aligned the TensorRT node with Bench2Drive](slides/s06.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 7: On 220 Bench2Drive routes, TensorRT matches PyTorch and the paper](slides/s07.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 8: GenAD on TensorRT collides more because it finishes more routes](slides/s08.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 9: In Autoware the TensorRT models drive, but avoidance is the weak spot](slides/s09.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 10: A narrower 60° camera FOV scored higher than the dataset's 70°](slides/s10.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 11: A trajectory selector lets rule-based planning cover E2E failures](slides/s11.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 12: Simplex: use the E2E trajectory only while it stays in the safe set](slides/s12.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 13: From switching to projection: correct the E2E trajectory minimally](slides/s13.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

![Slide 14: Takeaways: deploy first, check parity in closed loop, then guard](slides/s14.jpg){ loading=lazy data-gallery="End-to-end-driving-inside-Autoware" }

</div>

## Built from these seminars

Each lab seminar has its own page with the original slides (most in Korean) and a PDF.

- [18 Dec 2025: End-to-end driving survey and VAD inside Autoware](../../Seminars/2025-12-18/2025-12-18.md)
- [13 Feb 2026: Diffusion-Planner analysis and end-to-end driving inside Autoware](../../Seminars/2026-02-13/2026-02-13.md)
- [20 Mar 2026: 3DGS, Alpamayo 1.5, RL fine-tuning and a camera-FOV test](../../Seminars/2026-03-20/2026-03-20.md)
- [3 Apr 2026: Alpamayo fine-tuning plan and GenAD with TensorRT](../../Seminars/2026-04-03/2026-04-03.md)
- [17 Apr 2026: TensorRT end-to-end models in Autoware: GenAD and DriveTransformer](../../Seminars/2026-04-17/2026-04-17.md)
- [8 Jun 2026: Hybrid end-to-end and rule-based driving in Autoware: TensorRT parity and a Simplex safety layer](../../Seminars/2026-06-08/2026-06-08.md)

[:material-arrow-left: All presentations](../../Presentations.md)

</div>
