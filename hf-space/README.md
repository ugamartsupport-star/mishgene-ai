---
title: MishGene AI Free Video Generator
emoji: 🎬
colorFrom: purple
colorTo: pink
sdk: gradio
sdk_version: 5.23.1
app_file: app.py
pinned: false
---

# MishGene AI — Free Video Generator

Text-to-video using `THUDM/CogVideoX-2b` on Hugging Face ZeroGPU. Supports landscape 16:9, vertical 9:16, square 1:1 and portrait 4:5 framing, approximately 4- or 6-second clips, and several visual directions.

The Balanced profile uses fewer inference steps for a faster render; Detail uses more steps and may take longer. Free ZeroGPU has a small daily quota, a shared queue and a 300-second GPU call cap. Generation speed and output quality are not guaranteed.

This model produces model-native output, not true 1080p or 4K. No paid inference API or paid upscaler is used.
