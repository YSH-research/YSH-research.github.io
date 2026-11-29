# About Me

<div markdown class="profile-card" style="display: flex; flex-direction: column; align-items: flex-start; gap: 1em; max-width: 24rem; margin: 1.5em 0 2.5em 0; padding: 1.5em; border: 1px solid #e0e0e0; border-radius: 8px;">

<img src="./Assets/Profile.jpg" alt="SuHan Yoon" style="width: 180px; height: 180px; border-radius: 50%; object-fit: cover; flex-shrink: 0;">

<div markdown style="width: 100%;">

### **SuHan Yoon**

MS Student Researcher · Autonomous Driving

Bridging classical Control Theory and modern Data-driven AI for trustworthy autonomous agents.

<div class="connect-label">Connect</div>

<div class="connect-grid" markdown>
[:fontawesome-brands-github: GitHub](https://github.com/YSH-research){ .md-button }
[:fontawesome-brands-linkedin: LinkedIn](https://www.linkedin.com/in/suhan-yoon-028b10381){ .md-button }
[:fontawesome-solid-envelope: <span class="copy-email__label">Email</span>](mailto:ysh.robotics@gmail.com){ .md-button .copy-email title="ysh.robotics@gmail.com (click to copy)" }
[:material-brain: ML Platform](https://REPLACE-ME){ .md-button }
</div>

</div>
</div>

## **Who am I**

I'm an MS student researcher working to put Vision-Language-Action (VLA) driving models on a real vehicle, building on NVIDIA's Alpamayo. I'm interested in model lightweighting for real-time in-vehicle compute and in the training pipeline for real-vehicle data.

## **Current Work**

- **Lightweighting for in-vehicle compute:** Making Alpamayo run in real time on NVIDIA Jetson Thor through layer pruning with knowledge distillation, FP8/NVFP4 quantization, and TensorRT deployment.
- **Real-vehicle training pipeline:** Adapting the model from public driving data to a new vehicle's cameras, including VLM-based auto-labeling of the model's driving reasoning (Chain-of-Causation).
- **Evaluation:** Open-loop and closed-loop testing in simulation, and scoring the quality of the model's reasoning, e.g. [OOD Reasoning Challenge 2026](Projects/E2E/OOD-Reasoning-Challenge-2026/OOD-Reasoning-Challenge-2026.md), the 2nd-highest score on the public leaderboard.

## **Technical Stack**

- **Languages:** Python (research, ML), C++ (systems)
- **ML:** PyTorch, Hugging Face Transformers, vLLM
- **Deployment:** TensorRT, NVIDIA Model Optimizer (FP8/NVFP4), ONNX, NVIDIA Jetson Thor
- **Simulation & Evaluation:** AlpaSim (closed-loop, neural rendering), CARLA
- **Autonomous Driving Stack:** ROS 2, Autoware
- **MLOps & Tools:** MLflow, Docker, Git, Linux

## **Background**

Before working on VLA models, I worked on:

- **Behavior planning with learning:** imitation learning + RL (SAC) on the Waymo Open Dataset, E2E diffusion planners
- **Sim-to-real:** moving E2E models from CARLA to a real vehicle
- **Control & perception:** rule-based control, vehicle dynamics, camera/LiDAR sensor fusion
- **Full-stack AV:** from autonomous driving competitions to real-vehicle integration

## **Research Interests**

- **Sim-to-Real Transfer:** Bridging the reality gap for E2E autonomous models
- **Interpretable AI:** Making neural networks' decisions explainable for safety-critical systems
- **Data-centric AI:** Leveraging massive datasets (Waymo, nuPlan) to master complex urban driving scenarios
- **Hybrid Systems:** Integrating formal control methods with stochastic AI models
