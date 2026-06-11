// ===== OPEN-SOURCE AI TOOLS DATABASE (EXPANDED) =====
const AI_TOOLS = [
  // ── LLMs & Language Models ──
  {
    name: "LLaMA 3.1",
    tagline: "Meta's state-of-the-art open-weight large language model with 8B, 70B, and 405B parameters.",
    category: "llm",
    tags: ["LLM", "Text Generation", "Meta"],
    stars: "68.2k",
    license: "Meta License",
    badges: ["popular"],
    emoji: "🦙",
    color: "#7c5cfc",
    url: "https://github.com/meta-llama/llama3",
    website: "https://llama.meta.com",
    description: "LLaMA 3.1 is Meta's latest family of open-weight large language models. Available in 8B, 70B, and 405B parameter sizes, it delivers state-of-the-art performance across benchmarks including reasoning, coding, math, and multilingual tasks. The 405B model matches or exceeds GPT-4 on many evaluations. Supports 128K context window, tool use, and function calling out of the box.",
    features: ["128K context window", "8B / 70B / 405B variants", "Multilingual (8 languages)", "Tool use & function calling", "Fine-tuning support", "GGUF quantized versions available"],
    install: "# Via Ollama\nollama pull llama3.1\n\n# Via Hugging Face\npip install transformers\npython -c \"from transformers import AutoModelForCausalLM; model = AutoModelForCausalLM.from_pretrained('meta-llama/Llama-3.1-8B-Instruct')\"",
    useCases: ["Chatbots & assistants", "Code generation", "Text summarization", "Translation", "Research & analysis"],
    developer: "Meta AI"
  },
  {
    name: "Mistral",
    tagline: "High-performance open-weight models rivaling GPT-3.5. Efficient and fast inference optimized.",
    category: "llm",
    tags: ["LLM", "Efficient", "MoE"],
    stars: "34.5k",
    license: "Apache 2.0",
    badges: ["popular"],
    emoji: "🌬️",
    color: "#7c5cfc",
    url: "https://github.com/mistralai/mistral-src",
    website: "https://mistral.ai",
    description: "Mistral AI's family of open-weight models that punch well above their weight class. Mistral 7B outperforms LLaMA 2 13B on all benchmarks, while Mixtral 8x7B uses a Mixture-of-Experts architecture for GPT-3.5-level performance at a fraction of the compute cost. Known for exceptional speed and efficiency.",
    features: ["Sliding window attention", "Mixture-of-Experts (Mixtral)", "32K context window", "Grouped-query attention", "Byte-fallback BPE tokenizer", "Apache 2.0 licensed"],
    install: "# Via Ollama\nollama pull mistral\n\n# Mixtral variant\nollama pull mixtral\n\n# Via Python\npip install mistralai\nfrom mistralai.client import MistralClient",
    useCases: ["Fast inference applications", "Edge deployment", "API-based services", "Code completion", "Instruction following"],
    developer: "Mistral AI"
  },
  {
    name: "Qwen 2.5",
    tagline: "Alibaba's multilingual powerhouse with strong reasoning, math, and coding capabilities.",
    category: "llm",
    tags: ["LLM", "Multilingual", "Alibaba"],
    stars: "18.9k",
    license: "Apache 2.0",
    badges: ["new"],
    emoji: "🌏",
    color: "#7c5cfc",
    url: "https://github.com/QwenLM/Qwen2.5",
    website: "https://qwenlm.github.io",
    description: "Qwen 2.5 is Alibaba Cloud's latest multilingual model series supporting 29+ languages. It excels particularly in Chinese and English tasks, with specialized variants for coding (Qwen2.5-Coder) and mathematics (Qwen2.5-Math). Available from 0.5B to 72B parameters.",
    features: ["29+ languages supported", "0.5B to 72B variants", "Specialized Coder variant", "Specialized Math variant", "128K context support", "Apache 2.0 license"],
    install: "# Via Ollama\nollama pull qwen2.5\n\n# Via Hugging Face\npip install transformers\nfrom transformers import AutoModelForCausalLM, AutoTokenizer\nmodel = AutoModelForCausalLM.from_pretrained('Qwen/Qwen2.5-7B-Instruct')",
    useCases: ["Multilingual applications", "Math & reasoning tasks", "Code generation", "Chinese NLP", "Document analysis"],
    developer: "Alibaba Cloud"
  },
  {
    name: "DeepSeek V3",
    tagline: "Mixture-of-Experts model with 671B parameters. Exceptional coding and reasoning performance.",
    category: "llm",
    tags: ["LLM", "MoE", "Coding"],
    stars: "42.1k",
    license: "MIT",
    badges: ["popular", "new"],
    emoji: "🔮",
    color: "#7c5cfc",
    url: "https://github.com/deepseek-ai/DeepSeek-V3",
    website: "https://deepseek.com",
    description: "DeepSeek V3 is a groundbreaking 671B-parameter Mixture-of-Experts model that activates only 37B parameters per token, achieving GPT-4-level performance at a fraction of the training cost ($5.6M). It dominates coding benchmarks and features innovative multi-head latent attention for efficient inference.",
    features: ["671B total / 37B active parameters", "Multi-head latent attention", "Trained for only $5.6M", "Top-tier coding performance", "FP8 mixed-precision training", "Auxiliary-loss-free load balancing"],
    install: "# Via Ollama\nollama pull deepseek-v3\n\n# Via vLLM for serving\npip install vllm\npython -m vllm.entrypoints.openai.api_server --model deepseek-ai/DeepSeek-V3",
    useCases: ["Advanced coding tasks", "Complex reasoning", "Mathematical proofs", "Research assistance", "Cost-effective deployment"],
    developer: "DeepSeek AI"
  },
  {
    name: "Gemma 2",
    tagline: "Google's lightweight, high-performance open models built from Gemini research and technology.",
    category: "llm",
    tags: ["LLM", "Lightweight", "Google"],
    stars: "10.3k",
    license: "Gemma License",
    badges: ["free"],
    emoji: "💎",
    color: "#7c5cfc",
    url: "https://github.com/google-deepmind/gemma",
    website: "https://ai.google.dev/gemma",
    description: "Gemma 2 is Google's family of lightweight, state-of-the-art open models built from the same research and technology used to create the Gemini models. Available in 2B, 9B, and 27B sizes, they deliver remarkable performance for their class and are designed for responsible AI development.",
    features: ["2B / 9B / 27B variants", "Built from Gemini research", "Responsible AI toolkit included", "Optimized for multiple frameworks", "Instruction-tuned variants", "Mobile & edge friendly"],
    install: "# Via Ollama\nollama pull gemma2\n\n# Via Hugging Face\npip install transformers\nfrom transformers import AutoModelForCausalLM\nmodel = AutoModelForCausalLM.from_pretrained('google/gemma-2-9b-it')",
    useCases: ["On-device AI", "Educational tools", "Lightweight chatbots", "Text classification", "Responsible AI research"],
    developer: "Google DeepMind"
  },
  {
    name: "Phi-4",
    tagline: "Microsoft's small language model punching above its weight class — optimized for edge and mobile.",
    category: "llm",
    tags: ["SLM", "Edge", "Microsoft"],
    stars: "15.7k",
    license: "MIT",
    badges: ["new"],
    emoji: "Φ",
    color: "#7c5cfc",
    url: "https://github.com/microsoft/phi-4",
    website: "https://azure.microsoft.com/en-us/products/phi",
    description: "Phi-4 is Microsoft's latest small language model that achieves remarkable performance with just 14B parameters. It outperforms many models twice its size on reasoning, math, and coding benchmarks. Designed for edge deployment, mobile devices, and scenarios where compute is limited.",
    features: ["14B parameters", "Exceeds larger models on benchmarks", "Optimized for edge/mobile", "Strong math & reasoning", "MIT licensed", "Low resource requirements"],
    install: "# Via Ollama\nollama pull phi4\n\n# Via Hugging Face\npip install transformers torch\nfrom transformers import AutoModelForCausalLM, AutoTokenizer\nmodel = AutoModelForCausalLM.from_pretrained('microsoft/phi-4')",
    useCases: ["Mobile AI apps", "Edge computing", "Embedded systems", "Offline assistants", "Resource-constrained environments"],
    developer: "Microsoft Research"
  },

  // ── Image Generation ──
  {
    name: "Stable Diffusion XL",
    tagline: "Industry-leading open image generation. Create stunning visuals from text prompts.",
    category: "image",
    tags: ["Diffusion", "Text-to-Image", "Stability AI"],
    stars: "72.8k",
    license: "OpenRAIL-M",
    badges: ["popular"],
    emoji: "🎨",
    color: "#00d4ff",
    url: "https://github.com/Stability-AI/generative-models",
    website: "https://stability.ai",
    description: "Stable Diffusion XL (SDXL) is the most popular open-source image generation model. It produces high-quality 1024x1024 images from text prompts with incredible detail and artistic control. Features a two-stage pipeline with a base model and refiner for maximum quality. Supports LoRA, ControlNet, and IP-Adapter for fine-grained control.",
    features: ["1024x1024 native resolution", "Two-stage base + refiner pipeline", "LoRA fine-tuning support", "ControlNet integration", "Inpainting & outpainting", "Negative prompts"],
    install: "# Via ComfyUI (recommended)\ngit clone https://github.com/comfyanonymous/ComfyUI\ncd ComfyUI && pip install -r requirements.txt\n\n# Via diffusers\npip install diffusers transformers accelerate\nfrom diffusers import StableDiffusionXLPipeline\npipe = StableDiffusionXLPipeline.from_pretrained('stabilityai/stable-diffusion-xl-base-1.0')",
    useCases: ["Art & illustration", "Marketing visuals", "Concept design", "Game assets", "Photo editing & manipulation"],
    developer: "Stability AI"
  },
  {
    name: "FLUX",
    tagline: "Next-gen image synthesis by Black Forest Labs with superior quality and prompt adherence.",
    category: "image",
    tags: ["Diffusion", "High-Quality", "BFL"],
    stars: "22.4k",
    license: "Apache 2.0",
    badges: ["new", "popular"],
    emoji: "⚡",
    color: "#00d4ff",
    url: "https://github.com/black-forest-labs/flux",
    website: "https://blackforestlabs.ai",
    description: "FLUX is the next generation of image synthesis from Black Forest Labs (the original creators of Stable Diffusion). It delivers superior image quality, better text rendering in images, and significantly improved prompt adherence compared to SDXL. Available in FLUX.1 [schnell] (fast) and FLUX.1 [dev] (quality) variants.",
    features: ["Superior prompt adherence", "Better text rendering in images", "Schnell (fast) & Dev (quality) variants", "Rectified flow transformers", "12B parameter model", "Apache 2.0 (schnell)"],
    install: "# Via ComfyUI\n# Download FLUX model to ComfyUI/models/unet/\n\n# Via diffusers\npip install diffusers transformers accelerate\nfrom diffusers import FluxPipeline\npipe = FluxPipeline.from_pretrained('black-forest-labs/FLUX.1-schnell')",
    useCases: ["High-quality art generation", "Text-in-image creation", "Product visualization", "Professional design work", "Prompt-accurate generation"],
    developer: "Black Forest Labs"
  },
  {
    name: "ComfyUI",
    tagline: "Powerful node-based GUI for building complex image generation workflows visually.",
    category: "image",
    tags: ["GUI", "Workflow", "Nodes"],
    stars: "58.2k",
    license: "GPL-3.0",
    badges: ["popular"],
    emoji: "🧩",
    color: "#00d4ff",
    url: "https://github.com/comfyanonymous/ComfyUI",
    website: "https://comfyanonymous.github.io/ComfyUI_examples",
    description: "ComfyUI is a powerful, modular node-based interface for Stable Diffusion and other generative models. Build complex generation pipelines visually by connecting nodes — from simple text-to-image to advanced workflows with ControlNet, IP-Adapter, AnimateDiff, and more. The most flexible tool in the SD ecosystem.",
    features: ["Visual node-based editor", "Support for SDXL, FLUX, SD3", "ControlNet & IP-Adapter nodes", "Custom node extensions", "Queue & batch processing", "Low VRAM optimization"],
    install: "# Clone and install\ngit clone https://github.com/comfyanonymous/ComfyUI\ncd ComfyUI\npip install -r requirements.txt\n\n# Run\npython main.py\n# Open http://localhost:8188",
    useCases: ["Complex generation workflows", "Batch image processing", "Experimental pipelines", "ControlNet workflows", "Animation with AnimateDiff"],
    developer: "comfyanonymous"
  },
  {
    name: "Fooocus",
    tagline: "Simplified Stable Diffusion interface — just type and generate, like Midjourney but open source.",
    category: "image",
    tags: ["Simple", "Midjourney-like", "GUI"],
    stars: "42.1k",
    license: "GPL-3.0",
    badges: ["free"],
    emoji: "🎯",
    color: "#00d4ff",
    url: "https://github.com/lllyasviel/Fooocus",
    website: "https://github.com/lllyasviel/Fooocus",
    description: "Fooocus rethinks Stable Diffusion by learning from Midjourney's simplicity. Just type your prompt and get beautiful results — no parameter tuning needed. Behind the scenes, it automatically applies optimal settings, prompt expansion, and quality enhancements. Perfect for users who want results without complexity.",
    features: ["One-click generation", "Automatic quality optimization", "Built-in prompt expansion", "Inpaint & outpaint tabs", "Style presets", "Face swap support"],
    install: "# Clone and run\ngit clone https://github.com/lllyasviel/Fooocus\ncd Fooocus\npip install -r requirements_versions.txt\n\n# Launch\npython entry_with_update.py",
    useCases: ["Quick image generation", "Beginners to AI art", "Prompt exploration", "Face swapping", "Rapid prototyping"],
    developer: "Lvmin Zhang"
  },
  {
    name: "InvokeAI",
    tagline: "Professional creative engine with canvas editing, layers, and advanced inpainting tools.",
    category: "image",
    tags: ["Professional", "Canvas", "Inpainting"],
    stars: "24.6k",
    license: "Apache 2.0",
    badges: ["free"],
    emoji: "🖌️",
    color: "#00d4ff",
    url: "https://github.com/invoke-ai/InvokeAI",
    website: "https://invoke.ai",
    description: "InvokeAI is a professional-grade creative engine for Stable Diffusion. It features a unified canvas for painting, inpainting, and outpainting, plus a node-based workflow editor. Designed for professional artists and studios with features like layers, masks, and non-destructive editing.",
    features: ["Unified canvas editor", "Node-based workflows", "Layer & mask support", "Non-destructive editing", "Model manager", "ControlNet integration"],
    install: "# Automated installer\npip install invokeai\n\n# Or from source\ngit clone https://github.com/invoke-ai/InvokeAI\ncd InvokeAI\npip install -e .\n\n# Launch\ninvokeai-web",
    useCases: ["Professional digital art", "Photo manipulation", "Concept art", "Studio production", "Inpainting & restoration"],
    developer: "Invoke AI"
  },

  // ── Video & Animation ──
  {
    name: "Open-Sora",
    tagline: "Open-source Sora replication for high-quality video generation from text descriptions.",
    category: "video",
    tags: ["Text-to-Video", "DiT", "HPC-AI"],
    stars: "26.3k",
    license: "Apache 2.0",
    badges: ["popular"],
    emoji: "🎬",
    color: "#ff6bca",
    url: "https://github.com/hpcaitech/Open-Sora",
    website: "https://hpc-ai.com/open-sora",
    description: "Open-Sora is an initiative to democratize video generation by reproducing OpenAI's Sora model. Built on Diffusion Transformers (DiT), it generates coherent, high-quality videos from text prompts. Supports variable durations, resolutions, and aspect ratios. Community-driven with continuous improvements.",
    features: ["Text-to-video generation", "Variable duration & resolution", "Diffusion Transformer architecture", "Image-to-video support", "Multi-resolution training", "Community-driven development"],
    install: "# Clone and install\ngit clone https://github.com/hpcaitech/Open-Sora\ncd Open-Sora\npip install -e .\n\n# Generate a video\npython scripts/inference.py --prompt 'A cat playing piano' --num-frames 16",
    useCases: ["Video content creation", "Social media clips", "Animation prototyping", "Visual storytelling", "Research & experimentation"],
    developer: "HPC-AI Tech"
  },
  {
    name: "CogVideo",
    tagline: "Tsinghua & ZhipuAI's text-to-video diffusion model generating coherent motion sequences.",
    category: "video",
    tags: ["Text-to-Video", "Diffusion", "Tsinghua"],
    stars: "12.4k",
    license: "Apache 2.0",
    badges: ["new"],
    emoji: "🧠",
    color: "#ff6bca",
    url: "https://github.com/THUDM/CogVideo",
    website: "https://github.com/THUDM/CogVideo",
    description: "CogVideoX is the latest video generation model from Tsinghua University and ZhipuAI. Built on a 3D causal VAE and expert transformer architecture, it generates high-quality videos with coherent motion, accurate physics, and temporal consistency. Supports both text-to-video and image-to-video generation.",
    features: ["3D causal VAE architecture", "Expert transformer blocks", "Text-to-video & image-to-video", "Coherent temporal motion", "Multiple resolution support", "Progressive training strategy"],
    install: "# Install dependencies\npip install torch diffusers transformers accelerate\n\n# Use with diffusers\nfrom diffusers import CogVideoXPipeline\npipe = CogVideoXPipeline.from_pretrained('THUDM/CogVideoX-5b')\nvideo = pipe('A dog running on the beach').frames[0]",
    useCases: ["Short video generation", "Motion synthesis", "Creative storytelling", "Video prototyping", "Academic research"],
    developer: "Tsinghua & ZhipuAI"
  },
  {
    name: "AnimateDiff",
    tagline: "Add smooth motion and animation to any Stable Diffusion image with plug-and-play modules.",
    category: "video",
    tags: ["Animation", "SD Plugin", "Motion"],
    stars: "10.8k",
    license: "Apache 2.0",
    badges: ["free"],
    emoji: "🎞️",
    color: "#ff6bca",
    url: "https://github.com/guoyww/AnimateDiff",
    website: "https://animatediff.github.io",
    description: "AnimateDiff turns any personalized Stable Diffusion model into an animation generator without requiring model-specific tuning. Simply plug in the motion module and your favorite SD checkpoint to create smooth, high-quality animations. Works with LoRAs, ControlNet, and IP-Adapter.",
    features: ["Plug-and-play motion modules", "Works with any SD checkpoint", "LoRA compatible", "ControlNet support", "Motion LoRA for style control", "ComfyUI integration"],
    install: "# Best used via ComfyUI\n# Download motion module from HuggingFace\n# Place in ComfyUI/models/animatediff/\n\n# Or standalone\ngit clone https://github.com/guoyww/AnimateDiff\ncd AnimateDiff\npip install -r requirements.txt",
    useCases: ["Animated art from SD checkpoints", "Short animated clips", "Motion exploration", "LoRA animation", "Social media content"],
    developer: "Yuwei Guo et al."
  },
  {
    name: "Mochi 1",
    tagline: "Genmo's high-fidelity video generation model with remarkable temporal consistency.",
    category: "video",
    tags: ["Video Gen", "High-Fidelity", "Genmo"],
    stars: "8.2k",
    license: "Apache 2.0",
    badges: ["new"],
    emoji: "🍡",
    color: "#ff6bca",
    url: "https://github.com/genmoai/mochi",
    website: "https://genmo.ai",
    description: "Mochi 1 by Genmo is an open-source video generation model known for its remarkable temporal consistency and high visual fidelity. It uses a novel asymmetric diffusion transformer to produce smooth, coherent videos that maintain subject identity and motion quality throughout.",
    features: ["Asymmetric DiT architecture", "High temporal consistency", "Subject identity preservation", "Smooth motion quality", "Apache 2.0 licensed", "Research-friendly"],
    install: "# Clone and install\ngit clone https://github.com/genmoai/mochi\ncd mochi\npip install -e .\n\n# Run inference\npython scripts/generate.py --prompt 'A dancer performing ballet'",
    useCases: ["High-quality video generation", "Consistent character animation", "Creative video content", "Research benchmarks", "Film pre-visualization"],
    developer: "Genmo AI"
  },
  {
    name: "LTX-Video",
    tagline: "Lightricks' real-time video generation — create videos faster than you can watch them.",
    category: "video",
    tags: ["Real-Time", "Fast", "Lightricks"],
    stars: "5.1k",
    license: "Apache 2.0",
    badges: ["new"],
    emoji: "⚡",
    color: "#ff6bca",
    url: "https://github.com/Lightricks/LTX-Video",
    website: "https://ltx.studio",
    description: "LTX-Video is a next-generation video generation model from Lightricks that generates videos faster than real-time. Built on a Video Diffusion Transformer operating directly in pixel space, it produces 768x512 videos at 24fps. Supports text-to-video, image-to-video, and video-to-video generation.",
    features: ["Faster-than-real-time generation", "768x512 @ 24fps", "Text/image/video-to-video", "Pixel-space diffusion", "Low VRAM requirements", "Apache 2.0 licensed"],
    install: "# Install\npip install ltx-video\n\n# Or from source\ngit clone https://github.com/Lightricks/LTX-Video\ncd LTX-Video\npip install -e .\n\n# Generate\npython inference.py --prompt 'Sunset over ocean waves'",
    useCases: ["Real-time video creation", "Rapid prototyping", "Interactive applications", "Low-latency generation", "Content creation at scale"],
    developer: "Lightricks"
  },

  // ── Code & Development ──
  {
    name: "Ollama",
    tagline: "Run any LLM locally with a single command. Dead-simple CLI for local model management.",
    category: "code",
    tags: ["Local LLM", "CLI", "Easy Setup"],
    stars: "105k",
    license: "MIT",
    badges: ["popular"],
    emoji: "🦙",
    color: "#00ffa3",
    url: "https://github.com/ollama/ollama",
    website: "https://ollama.com",
    description: "Ollama makes running large language models locally as easy as Docker makes running containers. A single command downloads, configures, and runs any model. Built in Go for performance, it supports GGUF models, custom Modelfiles, OpenAI-compatible API, and GPU acceleration across platforms.",
    features: ["One-command model setup", "OpenAI-compatible API", "Custom Modelfile support", "GPU acceleration (CUDA, Metal)", "Model library with 100+ models", "Cross-platform (Win/Mac/Linux)"],
    install: "# macOS / Linux\ncurl -fsSL https://ollama.com/install.sh | sh\n\n# Windows\n# Download from https://ollama.com/download\n\n# Run a model\nollama run llama3.1\nollama run mistral\nollama run codellama",
    useCases: ["Local AI development", "Private chatbots", "Code assistance", "Offline AI access", "Model experimentation"],
    developer: "Ollama"
  },
  {
    name: "LM Studio",
    tagline: "Beautiful desktop app to discover, download, and run local LLMs with zero configuration.",
    category: "code",
    tags: ["Desktop", "Local", "GUI"],
    stars: "N/A",
    license: "Free",
    badges: ["popular"],
    emoji: "🖥️",
    color: "#00ffa3",
    url: "https://lmstudio.ai",
    website: "https://lmstudio.ai",
    description: "LM Studio is a polished desktop application for running LLMs locally. It features a built-in model discovery hub, one-click downloads from Hugging Face, a ChatGPT-like interface, and a local API server. No command line needed — everything is point-and-click with beautiful UI.",
    features: ["Built-in model discovery", "One-click HuggingFace downloads", "ChatGPT-like chat interface", "Local OpenAI-compatible server", "GPU & CPU inference", "No coding required"],
    install: "# Download from official website\n# https://lmstudio.ai\n\n# Available for:\n# - Windows (x64, ARM)\n# - macOS (Apple Silicon, Intel)\n# - Linux (AppImage)\n\n# No CLI installation needed",
    useCases: ["No-code local LLM usage", "Model comparison", "Quick prototyping", "Privacy-focused AI", "Learning about LLMs"],
    developer: "LM Studio"
  },
  {
    name: "vLLM",
    tagline: "High-throughput LLM serving engine with PagedAttention. Lightning-fast inference at scale.",
    category: "code",
    tags: ["Serving", "Inference", "High-Perf"],
    stars: "38.7k",
    license: "Apache 2.0",
    badges: ["popular"],
    emoji: "🚀",
    color: "#00ffa3",
    url: "https://github.com/vllm-project/vllm",
    website: "https://docs.vllm.ai",
    description: "vLLM is the go-to engine for high-throughput LLM serving in production. Its revolutionary PagedAttention algorithm manages KV cache like virtual memory, achieving 24x throughput over HuggingFace. Supports continuous batching, tensor parallelism, and OpenAI-compatible APIs out of the box.",
    features: ["PagedAttention for memory efficiency", "24x throughput vs HuggingFace", "Continuous batching", "Tensor & pipeline parallelism", "OpenAI-compatible API", "Supports 50+ model architectures"],
    install: "# Install\npip install vllm\n\n# Start OpenAI-compatible server\npython -m vllm.entrypoints.openai.api_server \\\n  --model meta-llama/Llama-3.1-8B-Instruct \\\n  --port 8000\n\n# Use like OpenAI API\ncurl http://localhost:8000/v1/completions -d '{\"model\": \"llama3.1\", \"prompt\": \"Hello\"}'",
    useCases: ["Production LLM serving", "High-throughput APIs", "Multi-GPU inference", "Batch processing", "Scalable AI services"],
    developer: "vLLM Project"
  },
  {
    name: "LocalAI",
    tagline: "Drop-in OpenAI-compatible API server. Run models locally with a familiar REST interface.",
    category: "code",
    tags: ["API", "OpenAI-Compat", "Self-Host"],
    stars: "28.4k",
    license: "MIT",
    badges: ["free"],
    emoji: "🏠",
    color: "#00ffa3",
    url: "https://github.com/mudler/LocalAI",
    website: "https://localai.io",
    description: "LocalAI is a self-hosted, drop-in replacement for the OpenAI API. It supports text generation, image generation, audio transcription, text-to-speech, and embeddings — all running locally. Point your existing OpenAI SDK code to LocalAI's endpoint and everything just works.",
    features: ["Drop-in OpenAI replacement", "Text, image, audio, TTS, embeddings", "Docker-ready deployment", "GPU & CPU support", "Model gallery for easy setup", "No internet required"],
    install: "# Via Docker (easiest)\ndocker run -p 8080:8080 localai/localai:latest\n\n# Or from binary\ncurl https://localai.io/install.sh | sh\n\n# Use any OpenAI client\nimport openai\nclient = openai.OpenAI(base_url='http://localhost:8080/v1')",
    useCases: ["OpenAI API replacement", "Self-hosted AI services", "Air-gapped environments", "Multi-modal local AI", "Existing codebase migration"],
    developer: "Ettore Di Giacinto"
  },
  {
    name: "Jan",
    tagline: "Beautiful, open-source ChatGPT alternative that runs 100% offline on your machine.",
    category: "code",
    tags: ["Desktop", "Offline", "ChatGPT Alt"],
    stars: "25.1k",
    license: "AGPL-3.0",
    badges: ["free"],
    emoji: "💬",
    color: "#00ffa3",
    url: "https://github.com/janhq/jan",
    website: "https://jan.ai",
    description: "Jan is a beautiful, open-source desktop application that serves as a fully offline ChatGPT alternative. It features a familiar chat interface, model hub, conversation management, and local API server. All data stays on your device — no cloud, no tracking, no subscriptions.",
    features: ["100% offline operation", "Beautiful chat interface", "Built-in model hub", "Local API server", "Conversation history", "Extensions & plugins"],
    install: "# Download from official website\n# https://jan.ai\n\n# Available for:\n# - Windows\n# - macOS\n# - Linux\n\n# Or build from source\ngit clone https://github.com/janhq/jan\ncd jan && yarn install && yarn dev",
    useCases: ["Private ChatGPT alternative", "Offline AI assistant", "Privacy-focused workflows", "Personal knowledge base", "Desktop AI companion"],
    developer: "Jan AI (Homebrew Ltd)"
  },
  {
    name: "Open WebUI",
    tagline: "Self-hosted web UI for LLMs with RAG, multi-model support, and rich conversation features.",
    category: "code",
    tags: ["Web UI", "Self-Host", "RAG"],
    stars: "52.3k",
    license: "MIT",
    badges: ["popular"],
    emoji: "🌐",
    color: "#00ffa3",
    url: "https://github.com/open-webui/open-webui",
    website: "https://openwebui.com",
    description: "Open WebUI (formerly Ollama WebUI) is a feature-rich, self-hosted web interface for interacting with LLMs. It supports multiple backends (Ollama, OpenAI-compatible APIs), built-in RAG with document upload, web search integration, model management, user authentication, and collaborative features.",
    features: ["Multi-backend support", "Built-in RAG & document upload", "Web search integration", "User authentication & roles", "Conversation sharing", "Custom model presets"],
    install: "# Via Docker (recommended)\ndocker run -d -p 3000:8080 \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data \\\n  --name open-webui \\\n  ghcr.io/open-webui/open-webui:main\n\n# Open http://localhost:3000",
    useCases: ["Team AI chat platform", "RAG-powered knowledge bases", "Multi-model comparison", "Self-hosted ChatGPT", "Enterprise AI deployment"],
    developer: "Open WebUI"
  },

  // ── Audio & Speech ──
  {
    name: "Whisper",
    tagline: "OpenAI's world-class speech recognition — transcribe and translate any audio accurately.",
    category: "audio",
    tags: ["STT", "Transcription", "OpenAI"],
    stars: "74.2k",
    license: "MIT",
    badges: ["popular"],
    emoji: "🎙️",
    color: "#ffb347",
    url: "https://github.com/openai/whisper",
    website: "https://openai.com/research/whisper",
    description: "Whisper is OpenAI's general-purpose speech recognition model trained on 680,000 hours of multilingual audio. It performs speech recognition, translation, and language identification with remarkable accuracy. Available in multiple sizes from tiny (39M) to large-v3 (1.5B parameters).",
    features: ["99 languages supported", "Speech-to-text transcription", "Audio translation to English", "Automatic language detection", "Timestamps & word-level timing", "Tiny to Large model sizes"],
    install: "# Install\npip install openai-whisper\n\n# Transcribe audio\nwhisper audio.mp3 --model medium\n\n# Python API\nimport whisper\nmodel = whisper.load_model('medium')\nresult = model.transcribe('audio.mp3')\nprint(result['text'])",
    useCases: ["Audio transcription", "Meeting notes", "Subtitle generation", "Podcast transcripts", "Multilingual translation"],
    developer: "OpenAI"
  },
  {
    name: "Bark",
    tagline: "Generate hyper-realistic speech, music, and sound effects with a single transformer model.",
    category: "audio",
    tags: ["TTS", "Music", "Sound FX"],
    stars: "36.8k",
    license: "MIT",
    badges: ["popular"],
    emoji: "🐕",
    color: "#ffb347",
    url: "https://github.com/suno-ai/bark",
    website: "https://github.com/suno-ai/bark",
    description: "Bark is a transformer-based text-to-audio model that can generate highly realistic speech, music, background noise, and sound effects. Unlike traditional TTS, Bark can laugh, sigh, cry, and express emotions. It supports multiple languages and can even generate music with lyrics.",
    features: ["Hyper-realistic speech synthesis", "Emotional expression (laugh, cry)", "Music generation with lyrics", "Sound effects generation", "Multilingual support", "Speaker presets"],
    install: "# Install\npip install git+https://github.com/suno-ai/bark.git\n\n# Generate speech\nfrom bark import SAMPLE_RATE, generate_audio, preload_models\npreload_models()\naudio = generate_audio('Hello, this is Bark speaking! [laughs]')\n\n# Save audio\nfrom scipy.io.wavfile import write\nwrite('output.wav', SAMPLE_RATE, audio)",
    useCases: ["Voice-over generation", "Audiobook narration", "Sound design", "Music creation", "Emotional speech synthesis"],
    developer: "Suno AI"
  },
  {
    name: "Coqui TTS",
    tagline: "Deep learning text-to-speech toolkit with voice cloning and dozens of pre-trained models.",
    category: "audio",
    tags: ["TTS", "Voice Clone", "Toolkit"],
    stars: "35.4k",
    license: "MPL-2.0",
    badges: ["free"],
    emoji: "🐸",
    color: "#ffb347",
    url: "https://github.com/coqui-ai/TTS",
    website: "https://coqui.ai",
    description: "Coqui TTS is a comprehensive deep learning toolkit for text-to-speech synthesis. It includes 20+ pre-trained models, voice cloning capabilities, multi-speaker support, and a simple API. Clone any voice with just a few seconds of reference audio using the XTTS model.",
    features: ["20+ pre-trained models", "Voice cloning with 6s audio", "XTTS v2 multi-lingual model", "Multi-speaker synthesis", "Streaming support", "Training toolkit included"],
    install: "# Install\npip install TTS\n\n# List available models\ntts --list_models\n\n# Generate speech\ntts --text 'Hello world!' --model_name tts_models/en/ljspeech/tacotron2-DDC\n\n# Voice cloning\ntts --text 'Cloned voice' --model_name tts_models/multilingual/multi-dataset/xtts_v2 --speaker_wav reference.wav",
    useCases: ["Custom voice assistants", "Voice cloning", "Audiobook production", "Accessibility tools", "Multi-language TTS"],
    developer: "Coqui AI"
  },
  {
    name: "AudioCraft / MusicGen",
    tagline: "Meta's framework for high-quality audio and music generation from text or melody inputs.",
    category: "audio",
    tags: ["Music Gen", "Audio", "Meta"],
    stars: "21.7k",
    license: "MIT",
    badges: ["free"],
    emoji: "🎵",
    color: "#ffb347",
    url: "https://github.com/facebookresearch/audiocraft",
    website: "https://audiocraft.metademolab.com",
    description: "AudioCraft is Meta's comprehensive framework for audio generation. It includes MusicGen (music from text/melody), AudioGen (sound effects from text), and EnCodec (neural audio codec). MusicGen can generate high-quality, coherent music conditioned on text descriptions or melody inputs.",
    features: ["MusicGen: text/melody to music", "AudioGen: text to sound effects", "EnCodec neural codec", "Melody conditioning", "Multiple model sizes", "Streaming generation"],
    install: "# Install\npip install audiocraft\n\n# Generate music\nfrom audiocraft.models import MusicGen\nmodel = MusicGen.get_pretrained('facebook/musicgen-medium')\nmodel.set_generation_params(duration=8)\nwav = model.generate(['upbeat electronic dance music with heavy bass'])",
    useCases: ["Background music generation", "Sound design", "Audio for video content", "Music prototyping", "Podcast intros/outros"],
    developer: "Meta AI (FAIR)"
  },
  {
    name: "Fish Speech",
    tagline: "Zero-shot voice cloning TTS with ultra-low latency — speak in any voice in real time.",
    category: "audio",
    tags: ["TTS", "Zero-Shot", "Real-Time"],
    stars: "18.3k",
    license: "Apache 2.0",
    badges: ["new"],
    emoji: "🐟",
    color: "#ffb347",
    url: "https://github.com/fishaudio/fish-speech",
    website: "https://fish.audio",
    description: "Fish Speech is a cutting-edge zero-shot text-to-speech model with ultra-low latency. It can clone any voice from just a short reference clip and generate speech in real-time. Supports multiple languages and features exceptional voice quality with natural prosody and emotion.",
    features: ["Zero-shot voice cloning", "Ultra-low latency", "Real-time streaming", "Multi-language support", "Natural prosody & emotion", "Web UI included"],
    install: "# Install\npip install fish-speech\n\n# Or from source\ngit clone https://github.com/fishaudio/fish-speech\ncd fish-speech\npip install -e .\n\n# Launch web UI\npython -m fish_speech.webui",
    useCases: ["Real-time voice cloning", "Live dubbing", "Voice assistants", "Content creation", "Accessibility applications"],
    developer: "Fish Audio"
  },

  // ── Data & ML Frameworks ──
  {
    name: "PyTorch",
    tagline: "The backbone of modern AI research — flexible, Pythonic deep learning with GPU acceleration.",
    category: "data",
    tags: ["Deep Learning", "Framework", "Meta"],
    stars: "85.2k",
    license: "BSD-3",
    badges: ["popular"],
    emoji: "🔥",
    color: "#ff6b6b",
    url: "https://github.com/pytorch/pytorch",
    website: "https://pytorch.org",
    description: "PyTorch is the dominant deep learning framework used by most AI researchers and increasingly in production. It offers dynamic computational graphs, intuitive Pythonic API, and seamless GPU acceleration. Powers most modern AI breakthroughs including LLMs, diffusion models, and reinforcement learning.",
    features: ["Dynamic computational graphs", "Intuitive Python API", "CUDA GPU acceleration", "Distributed training", "TorchScript for production", "Extensive ecosystem (torchvision, torchaudio)"],
    install: "# Install with CUDA\npip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu121\n\n# CPU only\npip install torch torchvision torchaudio\n\n# Verify\nimport torch\nprint(torch.cuda.is_available())",
    useCases: ["Deep learning research", "Model training", "Computer vision", "NLP & LLMs", "Production ML systems"],
    developer: "Meta AI (PyTorch Foundation)"
  },
  {
    name: "Hugging Face Transformers",
    tagline: "The model hub — thousands of pre-trained models with a unified API for any NLP/CV/Audio task.",
    category: "data",
    tags: ["Models", "NLP", "Hub"],
    stars: "137k",
    license: "Apache 2.0",
    badges: ["popular"],
    emoji: "🤗",
    color: "#ff6b6b",
    url: "https://github.com/huggingface/transformers",
    website: "https://huggingface.co",
    description: "Hugging Face Transformers is the de facto standard library for accessing pre-trained AI models. With 300,000+ models on the Hub covering NLP, computer vision, audio, and multimodal tasks, it provides a unified API to download, use, and fine-tune any model in just a few lines of code.",
    features: ["300,000+ pre-trained models", "Unified API across modalities", "Fine-tuning with Trainer API", "Pipeline API for quick inference", "ONNX & TensorRT export", "Datasets library integration"],
    install: "# Install\npip install transformers\n\n# Quick inference\nfrom transformers import pipeline\ngenerator = pipeline('text-generation', model='gpt2')\nresult = generator('AI is', max_length=50)\n\n# Sentiment analysis\nclassifier = pipeline('sentiment-analysis')\nclassifier('I love open source!')",
    useCases: ["Model discovery & download", "NLP tasks", "Fine-tuning models", "Research prototyping", "Production ML pipelines"],
    developer: "Hugging Face"
  },
  {
    name: "LangChain",
    tagline: "Framework for building LLM-powered applications with chains, agents, and retrieval patterns.",
    category: "data",
    tags: ["LLM Apps", "Chains", "RAG"],
    stars: "98.5k",
    license: "MIT",
    badges: ["popular"],
    emoji: "🦜",
    color: "#ff6b6b",
    url: "https://github.com/langchain-ai/langchain",
    website: "https://langchain.com",
    description: "LangChain is the most popular framework for building applications powered by LLMs. It provides composable building blocks for chains, agents, retrieval-augmented generation (RAG), and tool use. Integrates with 100+ LLM providers, vector stores, and tools to build complex AI workflows.",
    features: ["Composable chains & agents", "RAG with any vector store", "100+ LLM integrations", "Tool use & function calling", "Memory management", "LangSmith for observability"],
    install: "# Install\npip install langchain langchain-openai\n\n# Basic chain\nfrom langchain_openai import ChatOpenAI\nfrom langchain.prompts import ChatPromptTemplate\n\nllm = ChatOpenAI(model='gpt-4')\nprompt = ChatPromptTemplate.from_template('Tell me about {topic}')\nchain = prompt | llm\nresult = chain.invoke({'topic': 'open source AI'})",
    useCases: ["RAG applications", "AI agents", "Chatbots with memory", "Document Q&A", "Workflow automation"],
    developer: "LangChain AI"
  },
  {
    name: "MLflow",
    tagline: "End-to-end ML lifecycle platform — experiment tracking, model registry, and deployment.",
    category: "data",
    tags: ["MLOps", "Tracking", "Registry"],
    stars: "19.2k",
    license: "Apache 2.0",
    badges: ["free"],
    emoji: "📊",
    color: "#ff6b6b",
    url: "https://github.com/mlflow/mlflow",
    website: "https://mlflow.org",
    description: "MLflow is an open-source platform for managing the complete machine learning lifecycle. It provides experiment tracking to log parameters, metrics, and artifacts; a model registry for versioning; and deployment tools for serving models. Works with any ML library and cloud platform.",
    features: ["Experiment tracking", "Model registry & versioning", "Model serving & deployment", "Works with any ML library", "REST API & Python SDK", "UI dashboard"],
    install: "# Install\npip install mlflow\n\n# Start tracking server\nmlflow ui\n# Open http://localhost:5000\n\n# Log an experiment\nimport mlflow\nmlflow.start_run()\nmlflow.log_param('lr', 0.001)\nmlflow.log_metric('accuracy', 0.95)\nmlflow.end_run()",
    useCases: ["Experiment tracking", "Model versioning", "ML pipeline management", "Model deployment", "Team collaboration"],
    developer: "Databricks"
  },
  {
    name: "scikit-learn",
    tagline: "The gold standard for classical ML — classification, regression, clustering, and more.",
    category: "data",
    tags: ["Classical ML", "Python", "Sklearn"],
    stars: "60.5k",
    license: "BSD-3",
    badges: ["popular"],
    emoji: "📐",
    color: "#ff6b6b",
    url: "https://github.com/scikit-learn/scikit-learn",
    website: "https://scikit-learn.org",
    description: "scikit-learn is the most widely used machine learning library in Python. It provides efficient implementations of classification, regression, clustering, dimensionality reduction, and preprocessing algorithms. Built on NumPy, SciPy, and matplotlib with a consistent, elegant API.",
    features: ["Classification & regression", "Clustering & dimensionality reduction", "Model selection & evaluation", "Preprocessing & pipelines", "Consistent API design", "Excellent documentation"],
    install: "# Install\npip install scikit-learn\n\n# Quick example\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_iris(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y)\nclf = RandomForestClassifier().fit(X_train, y_train)\nprint(f'Accuracy: {clf.score(X_test, y_test):.2f}')",
    useCases: ["Data science & analytics", "Classical ML models", "Feature engineering", "Model evaluation", "Teaching & learning ML"],
    developer: "scikit-learn community"
  },

  // ── Search & RAG ──
  {
    name: "LlamaIndex",
    tagline: "Data framework for connecting LLMs to your private data with indexing and retrieval.",
    category: "search",
    tags: ["RAG", "Data Index", "LLM"],
    stars: "38.1k",
    license: "MIT",
    badges: ["popular"],
    emoji: "📚",
    color: "#7c5cfc",
    url: "https://github.com/run-llama/llama_index",
    website: "https://llamaindex.ai",
    description: "LlamaIndex (formerly GPT Index) is the leading data framework for building RAG applications. It provides tools to ingest, structure, and access private data for use with LLMs. Supports 160+ data sources, multiple index types, and advanced retrieval strategies.",
    features: ["160+ data source connectors", "Multiple index types", "Advanced retrieval strategies", "Agentic RAG", "Evaluation framework", "LlamaParse for PDF extraction"],
    install: "# Install\npip install llama-index\n\n# Basic RAG\nfrom llama_index.core import VectorStoreIndex, SimpleDirectoryReader\n\ndocuments = SimpleDirectoryReader('data/').load_data()\nindex = VectorStoreIndex.from_documents(documents)\nquery_engine = index.as_query_engine()\nresponse = query_engine.query('What is this document about?')",
    useCases: ["Document Q&A systems", "Knowledge bases", "Enterprise search", "Data augmentation for LLMs", "Chatbots over private data"],
    developer: "LlamaIndex (Run.llama)"
  },
  {
    name: "ChromaDB",
    tagline: "AI-native open-source embedding database. Simple, fast, and developer-friendly vector store.",
    category: "search",
    tags: ["Vector DB", "Embeddings", "Simple"],
    stars: "16.8k",
    license: "Apache 2.0",
    badges: ["popular"],
    emoji: "🎨",
    color: "#7c5cfc",
    url: "https://github.com/chroma-core/chroma",
    website: "https://trychroma.com",
    description: "Chroma is the AI-native open-source vector database designed for simplicity. Store embeddings with metadata, search with natural language or embeddings, and filter results — all in 4 lines of code. Perfect for prototyping RAG applications and building AI-powered search.",
    features: ["4-line setup", "In-memory or persistent storage", "Metadata filtering", "Multi-modal embeddings", "JavaScript & Python SDKs", "Runs anywhere"],
    install: "# Install\npip install chromadb\n\n# Use\nimport chromadb\nclient = chromadb.Client()\ncollection = client.create_collection('my_collection')\ncollection.add(documents=['doc1', 'doc2'], ids=['1', '2'])\nresults = collection.query(query_texts=['search query'], n_results=2)",
    useCases: ["RAG prototyping", "Semantic search", "Recommendation systems", "Document similarity", "AI-powered search"],
    developer: "Chroma"
  },
  {
    name: "Milvus",
    tagline: "Cloud-native vector database built for billion-scale similarity search and AI applications.",
    category: "search",
    tags: ["Vector DB", "Scalable", "Cloud"],
    stars: "32.1k",
    license: "Apache 2.0",
    badges: ["popular"],
    emoji: "🐬",
    color: "#7c5cfc",
    url: "https://github.com/milvus-io/milvus",
    website: "https://milvus.io",
    description: "Milvus is a cloud-native vector database built for billion-scale vector similarity search. It supports multiple index types (IVF, HNSW, DiskANN), hybrid search with scalar filtering, and multi-tenancy. Used by 1000+ organizations including major tech companies for production AI workloads.",
    features: ["Billion-scale vector search", "Multiple index types", "Hybrid search (vector + scalar)", "Multi-tenancy support", "GPU-accelerated indexing", "Kubernetes-native deployment"],
    install: "# Via Docker\ndocker run -d --name milvus -p 19530:19530 milvusdb/milvus:latest\n\n# Python SDK\npip install pymilvus\n\nfrom pymilvus import connections, Collection\nconnections.connect('default', host='localhost', port='19530')",
    useCases: ["Production vector search", "Large-scale RAG", "Image similarity search", "Recommendation engines", "Anomaly detection"],
    developer: "Zilliz"
  },
  {
    name: "Qdrant",
    tagline: "High-performance vector search engine with rich filtering, written in Rust for blazing speed.",
    category: "search",
    tags: ["Vector DB", "Rust", "Fast"],
    stars: "22.4k",
    license: "Apache 2.0",
    badges: ["free"],
    emoji: "⚡",
    color: "#7c5cfc",
    url: "https://github.com/qdrant/qdrant",
    website: "https://qdrant.tech",
    description: "Qdrant is a vector similarity search engine written in Rust for maximum performance. It provides advanced filtering, payload indexing, and supports multiple vector types per point. Known for its speed, reliability, and developer-friendly API with gRPC and REST interfaces.",
    features: ["Written in Rust for speed", "Advanced payload filtering", "Multiple vectors per point", "gRPC & REST APIs", "Distributed deployment", "Quantization support"],
    install: "# Via Docker\ndocker run -p 6333:6333 qdrant/qdrant\n\n# Python client\npip install qdrant-client\n\nfrom qdrant_client import QdrantClient\nclient = QdrantClient('localhost', port=6333)\n# Create collection and insert vectors",
    useCases: ["Fast vector search", "Real-time recommendations", "Semantic search", "Multimodal search", "Production RAG systems"],
    developer: "Qdrant"
  },
  {
    name: "Weaviate",
    tagline: "AI-native vector database with built-in vectorization modules and hybrid search capabilities.",
    category: "search",
    tags: ["Vector DB", "Hybrid Search", "Modules"],
    stars: "12.6k",
    license: "BSD-3",
    badges: ["free"],
    emoji: "🔷",
    color: "#7c5cfc",
    url: "https://github.com/weaviate/weaviate",
    website: "https://weaviate.io",
    description: "Weaviate is an AI-native vector database that can vectorize data at import time using built-in modules (OpenAI, Cohere, HuggingFace). It supports hybrid search combining vector and keyword search, multi-tenancy, and GraphQL queries. Written in Go for high performance.",
    features: ["Built-in vectorization modules", "Hybrid vector + keyword search", "GraphQL API", "Multi-tenancy", "Written in Go", "Generative search (RAG built-in)"],
    install: "# Via Docker\ndocker run -p 8080:8080 semitechnologies/weaviate:latest\n\n# Python client\npip install weaviate-client\n\nimport weaviate\nclient = weaviate.connect_to_local()\n# Create schema and import data",
    useCases: ["Hybrid search applications", "Auto-vectorized data stores", "GraphQL-based search", "Multi-tenant SaaS", "Built-in RAG pipelines"],
    developer: "Weaviate"
  },

  // ── AI Agents & Automation ──
  {
    name: "AutoGPT",
    tagline: "Autonomous AI agent framework — give it a goal and watch it plan, execute, and iterate.",
    category: "agents",
    tags: ["Autonomous", "Agent", "Planning"],
    stars: "170k",
    license: "MIT",
    badges: ["popular"],
    emoji: "🤖",
    color: "#00d4ff",
    url: "https://github.com/Significant-Gravitas/AutoGPT",
    website: "https://agpt.co",
    description: "AutoGPT is the pioneering autonomous AI agent that sparked the AI agents revolution. Give it a high-level goal, and it will autonomously plan tasks, execute them, learn from results, and iterate until the goal is achieved. Features web browsing, code execution, file management, and long-term memory.",
    features: ["Autonomous goal execution", "Web browsing & research", "Code writing & execution", "File management", "Long-term memory", "Plugin system"],
    install: "# Clone and setup\ngit clone https://github.com/Significant-Gravitas/AutoGPT\ncd AutoGPT/autogpt\n\n# Configure\ncp .env.template .env\n# Edit .env with your API keys\n\n# Run\npython -m autogpt",
    useCases: ["Autonomous research", "Task automation", "Content creation", "Code development", "Data analysis"],
    developer: "Significant Gravitas"
  },
  {
    name: "CrewAI",
    tagline: "Orchestrate role-playing AI agents that collaborate as a team to accomplish complex tasks.",
    category: "agents",
    tags: ["Multi-Agent", "Roles", "Team"],
    stars: "24.7k",
    license: "MIT",
    badges: ["popular"],
    emoji: "👥",
    color: "#00d4ff",
    url: "https://github.com/crewAIInc/crewAI",
    website: "https://crewai.com",
    description: "CrewAI enables you to create teams of AI agents with specific roles, goals, and backstories that collaborate to accomplish complex tasks. Define a Researcher, Writer, and Editor agent, give them a task, and watch them work together — each contributing their expertise.",
    features: ["Role-based agent design", "Inter-agent collaboration", "Task delegation", "Tool integration", "Process management", "Memory & learning"],
    install: "# Install\npip install crewai crewai-tools\n\n# Create a crew\nfrom crewai import Agent, Task, Crew\n\nresearcher = Agent(role='Researcher', goal='Find information', backstory='Expert researcher')\nwriter = Agent(role='Writer', goal='Write articles', backstory='Professional writer')\n\ntask = Task(description='Write an article about AI', agent=writer)\ncrew = Crew(agents=[researcher, writer], tasks=[task])\nresult = crew.kickoff()",
    useCases: ["Multi-agent workflows", "Content pipelines", "Research automation", "Business analysis", "Complex task decomposition"],
    developer: "CrewAI Inc"
  },
  {
    name: "MetaGPT",
    tagline: "Multi-agent framework that turns one-line requirements into full PRDs, designs, and code.",
    category: "agents",
    tags: ["Multi-Agent", "Software Dev", "Meta"],
    stars: "46.3k",
    license: "MIT",
    badges: ["popular"],
    emoji: "🏗️",
    color: "#00d4ff",
    url: "https://github.com/geekan/MetaGPT",
    website: "https://deepwisdom.ai",
    description: "MetaGPT simulates a software company with AI agents playing roles like Product Manager, Architect, Engineer, and QA. Give it a one-line requirement and it produces a full PRD, system design, API specifications, and working code — mimicking real-world software development workflows.",
    features: ["Software company simulation", "PM, Architect, Engineer roles", "PRD & design doc generation", "API specification writing", "Working code output", "Quality assurance checks"],
    install: "# Install\npip install metagpt\n\n# Configure\nmetagpt --init-config\n# Edit ~/.metagpt/config2.yaml\n\n# Run\nfrom metagpt.software_company import generate_repo\nawait generate_repo('Create a 2048 game with animations')",
    useCases: ["Automated software development", "PRD generation", "System design", "Rapid prototyping", "Code generation at scale"],
    developer: "DeepWisdom"
  },
  {
    name: "OpenDevin",
    tagline: "Autonomous AI software engineer that can write, debug, and ship code — your AI dev partner.",
    category: "agents",
    tags: ["SWE Agent", "Coding", "Autonomous"],
    stars: "38.9k",
    license: "MIT",
    badges: ["new", "popular"],
    emoji: "💻",
    color: "#00d4ff",
    url: "https://github.com/OpenDevin/OpenDevin",
    website: "https://opendevin.ai",
    description: "OpenDevin (now OpenHands) is an autonomous AI software engineer that can modify code, run commands, browse the web, and interact with APIs — just like a human developer. It operates in a sandboxed environment and can tackle real GitHub issues, write tests, and submit pull requests.",
    features: ["Sandboxed code execution", "Terminal & browser access", "GitHub issue resolution", "Test writing", "Multi-step debugging", "Pull request creation"],
    install: "# Via Docker (recommended)\ndocker pull ghcr.io/opendevin/opendevin:main\n\n# Run\ndocker run -it --rm \\\n  -p 3000:3000 \\\n  -e LLM_MODEL=gpt-4 \\\n  -e LLM_API_KEY=your_key \\\n  ghcr.io/opendevin/opendevin:main\n\n# Open http://localhost:3000",
    useCases: ["Automated bug fixing", "Code refactoring", "Test generation", "GitHub issue resolution", "Development assistance"],
    developer: "OpenDevin Community"
  },
  {
    name: "Dify",
    tagline: "Visual LLM app builder with workflows, RAG pipelines, and agent capabilities. No-code ready.",
    category: "agents",
    tags: ["No-Code", "Workflow", "LLM Apps"],
    stars: "56.2k",
    license: "Apache 2.0",
    badges: ["popular"],
    emoji: "✨",
    color: "#00d4ff",
    url: "https://github.com/langgenius/dify",
    website: "https://dify.ai",
    description: "Dify is an open-source LLM app development platform that combines visual workflow builder, RAG engine, agent capabilities, and model management. Build AI applications through a drag-and-drop interface without coding, or use the API for full programmatic control.",
    features: ["Visual workflow builder", "Built-in RAG engine", "Agent capabilities", "300+ model support", "Prompt IDE", "Enterprise-ready with SSO"],
    install: "# Via Docker Compose\ngit clone https://github.com/langgenius/dify\ncd dify/docker\ncp .env.example .env\ndocker compose up -d\n\n# Open http://localhost/install\n# Follow setup wizard",
    useCases: ["No-code AI app building", "RAG applications", "Chatbot creation", "Workflow automation", "Enterprise AI deployment"],
    developer: "LangGenius"
  },

  // ── Computer Vision ──
  {
    name: "YOLOv8 (Ultralytics)",
    tagline: "Real-time object detection, segmentation, and classification — the industry workhorse.",
    category: "vision",
    tags: ["Detection", "Real-Time", "YOLO"],
    stars: "33.8k",
    license: "AGPL-3.0",
    badges: ["popular"],
    emoji: "👁️",
    color: "#ff6bca",
    url: "https://github.com/ultralytics/ultralytics",
    website: "https://ultralytics.com",
    description: "YOLOv8 by Ultralytics is the most popular real-time object detection framework. It supports detection, segmentation, classification, pose estimation, and oriented bounding boxes with a unified Python API. Achieves state-of-the-art accuracy with real-time performance on both CPU and GPU.",
    features: ["Object detection & segmentation", "Pose estimation", "Classification", "Real-time performance", "Export to ONNX, TensorRT, CoreML", "Active learning support"],
    install: "# Install\npip install ultralytics\n\n# Detect objects in an image\nfrom ultralytics import YOLO\nmodel = YOLO('yolov8n.pt')\nresults = model('image.jpg')\nresults[0].show()\n\n# Train custom model\nmodel.train(data='coco128.yaml', epochs=100)",
    useCases: ["Object detection", "Security & surveillance", "Autonomous vehicles", "Medical imaging", "Quality inspection"],
    developer: "Ultralytics"
  },
  {
    name: "SAM 2 (Segment Anything)",
    tagline: "Meta's universal image and video segmentation — click or prompt to segment anything instantly.",
    category: "vision",
    tags: ["Segmentation", "Zero-Shot", "Meta"],
    stars: "14.2k",
    license: "Apache 2.0",
    badges: ["new"],
    emoji: "✂️",
    color: "#ff6bca",
    url: "https://github.com/facebookresearch/sam2",
    website: "https://ai.meta.com/sam2",
    description: "Segment Anything Model 2 (SAM 2) extends the original SAM to both images and video. Click a point, draw a box, or provide a text prompt to instantly segment any object. For video, it tracks and segments objects across frames with remarkable temporal consistency.",
    features: ["Zero-shot segmentation", "Image & video support", "Point, box, or text prompts", "Temporal tracking in video", "Real-time inference", "Pre-trained on SA-V dataset"],
    install: "# Install\npip install sam-2\n\n# Segment an image\nfrom sam2.build_sam import build_sam2\nfrom sam2.sam2_image_predictor import SAM2ImagePredictor\n\npredictor = SAM2ImagePredictor(build_sam2('sam2_hiera_large.pt'))\npredictor.set_image(image)\nmasks, _, _ = predictor.predict(point_coords=[[500, 375]])",
    useCases: ["Interactive segmentation", "Video object tracking", "Image editing", "Dataset annotation", "Medical image analysis"],
    developer: "Meta AI (FAIR)"
  },
  {
    name: "GroundingDINO",
    tagline: "Open-set object detection — find anything in any image using natural language queries.",
    category: "vision",
    tags: ["Open-Set", "Detection", "NLP+Vision"],
    stars: "7.8k",
    license: "Apache 2.0",
    badges: ["free"],
    emoji: "🦕",
    color: "#ff6bca",
    url: "https://github.com/IDEA-Research/GroundingDINO",
    website: "https://github.com/IDEA-Research/GroundingDINO",
    description: "Grounding DINO combines language and vision for open-set object detection. Instead of being limited to fixed classes, describe what you're looking for in natural language and it will find and localize those objects. Pairs powerfully with SAM for text-prompted segmentation.",
    features: ["Open-set detection (any object)", "Natural language queries", "Zero-shot capability", "Pairs with SAM for segmentation", "High accuracy grounding", "Phrase-level matching"],
    install: "# Install\npip install groundingdino-py\n\n# Or from source\ngit clone https://github.com/IDEA-Research/GroundingDINO\ncd GroundingDINO\npip install -e .\n\n# Detect objects by description\npython demo.py --image input.jpg --text_prompt 'a red car. a person in blue shirt.'",
    useCases: ["Open-vocabulary detection", "Text-guided image analysis", "Automated annotation", "Robotics perception", "Visual search"],
    developer: "IDEA Research"
  },
  {
    name: "OpenCV",
    tagline: "The foundational computer vision library — 20+ years of image and video processing power.",
    category: "vision",
    tags: ["CV Library", "Image Processing", "Classic"],
    stars: "80.3k",
    license: "Apache 2.0",
    badges: ["popular"],
    emoji: "📷",
    color: "#ff6bca",
    url: "https://github.com/opencv/opencv",
    website: "https://opencv.org",
    description: "OpenCV (Open Source Computer Vision Library) is the world's largest computer vision library with 2500+ optimized algorithms. It covers image/video I/O, filtering, feature detection, camera calibration, object detection, and more. The foundation that nearly every CV application is built upon.",
    features: ["2500+ optimized algorithms", "Image & video processing", "Feature detection & matching", "Camera calibration", "DNN module for deep learning", "C++, Python, Java bindings"],
    install: "# Python\npip install opencv-python\n\n# With extra modules\npip install opencv-contrib-python\n\n# Quick test\nimport cv2\nimg = cv2.imread('image.jpg')\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\ncv2.imshow('Gray', gray)\ncv2.waitKey(0)",
    useCases: ["Image processing", "Video analysis", "Camera applications", "Augmented reality", "Industrial inspection"],
    developer: "OpenCV.org"
  },
  {
    name: "Depth Anything V2",
    tagline: "State-of-the-art monocular depth estimation — understand 3D structure from a single image.",
    category: "vision",
    tags: ["Depth", "3D", "Monocular"],
    stars: "5.9k",
    license: "Apache 2.0",
    badges: ["new"],
    emoji: "🌊",
    color: "#ff6bca",
    url: "https://github.com/DepthAnything/Depth-Anything-V2",
    website: "https://depth-anything-v2.github.io",
    description: "Depth Anything V2 produces fine-grained, robust depth maps from a single image. It significantly improves over V1 with better detail preservation, fewer artifacts, and more accurate metric depth. Available in small (25M), base (97M), and large (335M) variants.",
    features: ["Monocular depth estimation", "Fine-grained detail", "Small / Base / Large variants", "Metric depth support", "Video depth estimation", "Real-time on GPU"],
    install: "# Install\npip install depth-anything-v2\n\n# Or from source\ngit clone https://github.com/DepthAnything/Depth-Anything-V2\ncd Depth-Anything-V2\npip install -r requirements.txt\n\n# Run\npython run.py --encoder vitl --img-path input.jpg",
    useCases: ["3D scene understanding", "Autonomous driving", "AR/VR applications", "Photo editing (bokeh)", "Robotics & navigation"],
    developer: "Depth Anything Team"
  },

  // ── Infrastructure & DevOps ──
  {
    name: "llama.cpp",
    tagline: "Run LLMs on pure CPU with C/C++. The engine powering local AI on every platform.",
    category: "infra",
    tags: ["CPU Inference", "C++", "Portable"],
    stars: "72.5k",
    license: "MIT",
    badges: ["popular"],
    emoji: "⚙️",
    color: "#00ffa3",
    url: "https://github.com/ggerganov/llama.cpp",
    website: "https://github.com/ggerganov/llama.cpp",
    description: "llama.cpp is a plain C/C++ implementation for LLM inference with no dependencies. It's the engine that powers most local AI tools (Ollama, LM Studio, Jan). Supports GGUF quantized models, runs on CPU, CUDA, Metal, Vulkan, and even Raspberry Pi. The foundation of the local AI revolution.",
    features: ["Zero dependencies (plain C/C++)", "CPU, CUDA, Metal, Vulkan support", "GGUF quantization (2-8 bit)", "Runs on Raspberry Pi", "Server mode with API", "Speculative decoding"],
    install: "# Build\ngit clone https://github.com/ggerganov/llama.cpp\ncd llama.cpp\nmake\n\n# With CUDA\nmake GGML_CUDA=1\n\n# Run\n./llama-cli -m model.gguf -p 'Hello, world!' -n 128\n\n# Server mode\n./llama-server -m model.gguf --port 8080",
    useCases: ["CPU-only LLM inference", "Edge & IoT deployment", "Embedded systems", "Model quantization", "Cross-platform AI"],
    developer: "Georgi Gerganov"
  },
  {
    name: "GGUF / GGML",
    tagline: "Quantized model format enabling large models to run on consumer hardware efficiently.",
    category: "infra",
    tags: ["Quantization", "Format", "Efficient"],
    stars: "11.2k",
    license: "MIT",
    badges: ["free"],
    emoji: "📦",
    color: "#00ffa3",
    url: "https://github.com/ggerganov/ggml",
    website: "https://github.com/ggerganov/ggml",
    description: "GGML is a tensor library for machine learning written in C, and GGUF is its model file format. Together they enable running large AI models on consumer hardware through aggressive quantization (2-bit to 8-bit). A 70B parameter model that normally needs 140GB+ RAM can run in 35GB with Q4 quantization.",
    features: ["2-bit to 8-bit quantization", "Single-file model format", "Metadata embedded in files", "Cross-platform compatibility", "Optimized for ARM & x86", "Used by Ollama, LM Studio, etc."],
    install: "# GGML is a library, used via llama.cpp\n# To quantize a model:\n\n# 1. Clone llama.cpp\ngit clone https://github.com/ggerganov/llama.cpp\ncd llama.cpp && make\n\n# 2. Convert model to GGUF\npython convert_hf_to_gguf.py /path/to/model\n\n# 3. Quantize\n./llama-quantize model-f16.gguf model-q4_k_m.gguf Q4_K_M",
    useCases: ["Model compression", "Consumer hardware deployment", "Model distribution", "Memory-efficient inference", "Cross-platform model sharing"],
    developer: "Georgi Gerganov"
  },
  {
    name: "TensorRT-LLM",
    tagline: "NVIDIA's library for optimized LLM inference on GPUs — maximum throughput for production.",
    category: "infra",
    tags: ["GPU", "NVIDIA", "Optimization"],
    stars: "9.8k",
    license: "Apache 2.0",
    badges: ["free"],
    emoji: "🟩",
    color: "#00ffa3",
    url: "https://github.com/NVIDIA/TensorRT-LLM",
    website: "https://nvidia.github.io/TensorRT-LLM",
    description: "TensorRT-LLM is NVIDIA's toolkit for optimizing and deploying LLMs on NVIDIA GPUs with maximum throughput. It provides Python APIs to define, optimize, and execute models using TensorRT's deep learning compiler. Supports in-flight batching, paged KV cache, and multi-GPU tensor parallelism.",
    features: ["TensorRT deep learning compiler", "In-flight batching", "Paged KV cache", "Multi-GPU tensor parallelism", "FP8 / INT8 / INT4 quantization", "Supports 50+ model architectures"],
    install: "# Via pip (requires NVIDIA GPU)\npip install tensorrt-llm -U --pre\n\n# Build engine for a model\npython scripts/build.py \\\n  --model_dir /path/to/model \\\n  --output_dir /path/to/engine \\\n  --dtype float16\n\n# Run\npython scripts/run.py --engine_dir /path/to/engine --prompt 'Hello'",
    useCases: ["Production GPU inference", "Maximum throughput serving", "Low-latency APIs", "Multi-GPU deployment", "Enterprise AI infrastructure"],
    developer: "NVIDIA"
  },
  {
    name: "Ray",
    tagline: "Unified framework for scaling AI workloads — training, serving, and reinforcement learning.",
    category: "infra",
    tags: ["Distributed", "Scaling", "Compute"],
    stars: "34.8k",
    license: "Apache 2.0",
    badges: ["popular"],
    emoji: "☀️",
    color: "#00ffa3",
    url: "https://github.com/ray-project/ray",
    website: "https://ray.io",
    description: "Ray is a unified compute framework that makes it easy to scale AI and Python applications from a laptop to a cluster. It includes Ray Train (distributed training), Ray Serve (model serving), Ray Tune (hyperparameter tuning), and Ray Data (distributed data processing).",
    features: ["Distributed training (Ray Train)", "Model serving (Ray Serve)", "Hyperparameter tuning (Ray Tune)", "Data processing (Ray Data)", "Auto-scaling clusters", "Multi-cloud support"],
    install: "# Install\npip install 'ray[default]'\n\n# Simple distributed example\nimport ray\nray.init()\n\n@ray.remote\ndef process(x):\n    return x * x\n\nfutures = [process.remote(i) for i in range(1000)]\nresults = ray.get(futures)",
    useCases: ["Distributed model training", "Scalable model serving", "Hyperparameter search", "Large-scale data processing", "Reinforcement learning"],
    developer: "Anyscale"
  },
  {
    name: "Triton Inference Server",
    tagline: "NVIDIA's multi-framework model server supporting TensorRT, PyTorch, ONNX, and more.",
    category: "infra",
    tags: ["Serving", "Multi-Framework", "NVIDIA"],
    stars: "8.7k",
    license: "BSD-3",
    badges: ["free"],
    emoji: "🔱",
    color: "#00ffa3",
    url: "https://github.com/triton-inference-server/server",
    website: "https://developer.nvidia.com/triton-inference-server",
    description: "Triton Inference Server is NVIDIA's production-grade model serving solution. It supports concurrent model execution across TensorRT, PyTorch, TensorFlow, ONNX, and Python backends. Features dynamic batching, model ensembles, model versioning, and GPU/CPU scheduling for maximum hardware utilization.",
    features: ["Multi-framework support", "Dynamic batching", "Model ensembles", "Concurrent model execution", "Model versioning", "GPU & CPU scheduling"],
    install: "# Via Docker\ndocker run --gpus all --rm -p 8000:8000 -p 8001:8001 -p 8002:8002 \\\n  -v /path/to/models:/models \\\n  nvcr.io/nvidia/tritonserver:latest \\\n  tritonserver --model-repository=/models\n\n# Python client\npip install tritonclient[all]\n\nimport tritonclient.http as httpclient\nclient = httpclient.InferenceServerClient('localhost:8000')",
    useCases: ["Multi-model serving", "Production inference", "Mixed-framework deployment", "High-throughput serving", "Enterprise ML platforms"],
    developer: "NVIDIA"
  }
];

// ===== CATEGORY METADATA =====
const CATEGORIES = {
  all:    { label: "All Tools",           icon: "🌐", cssClass: "" },
  llm:    { label: "LLMs & Language",     icon: "🤖", cssClass: "cat-llm" },
  image:  { label: "Image Generation",    icon: "🎨", cssClass: "cat-image" },
  video:  { label: "Video & Animation",   icon: "🎬", cssClass: "cat-video" },
  code:   { label: "Code & Local AI",     icon: "💻", cssClass: "cat-code" },
  audio:  { label: "Audio & Speech",      icon: "🎵", cssClass: "cat-audio" },
  data:   { label: "Data & ML",           icon: "📊", cssClass: "cat-data" },
  search: { label: "Search & RAG",        icon: "🔍", cssClass: "cat-search" },
  agents: { label: "Agents & Automation", icon: "🤖", cssClass: "cat-agents" },
  vision: { label: "Computer Vision",     icon: "👁️", cssClass: "cat-vision" },
  infra:  { label: "Infrastructure",      icon: "⚙️", cssClass: "cat-infra" }
};

// ===== STATE =====
let activeCategory = "all";
let searchQuery = "";
let selectedTool = null;

// ===== DOM REFERENCES =====
const $  = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  renderFilterTabs();
  renderTools();
  updateStats();
  initNavScroll();
  initSearch();
  initBackToTop();
  initScrollAnimations();
  initModal();
});

// ===== RENDER FILTER TABS =====
function renderFilterTabs() {
  const container = $(".filter-tabs");
  const counts = { all: AI_TOOLS.length };

  AI_TOOLS.forEach(t => {
    counts[t.category] = (counts[t.category] || 0) + 1;
  });

  let html = "";
  for (const [key, meta] of Object.entries(CATEGORIES)) {
    const isActive = key === activeCategory ? "active" : "";
    html += `
      <button class="filter-tab ${isActive}" data-category="${key}">
        <span>${meta.icon}</span>
        <span>${meta.label}</span>
        <span class="tab-count">${counts[key] || 0}</span>
      </button>`;
  }
  container.innerHTML = html;

  $$(".filter-tab", container).forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      $$(".filter-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderTools();
    });
  });
}

// ===== RENDER TOOLS =====
function renderTools() {
  const container = $(".categories-container");
  const noResults = $(".no-results");

  const filtered = AI_TOOLS.filter(tool => {
    const matchCat = activeCategory === "all" || tool.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      tool.name.toLowerCase().includes(q) ||
      tool.tagline.toLowerCase().includes(q) ||
      tool.tags.some(tag => tag.toLowerCase().includes(q)) ||
      tool.category.toLowerCase().includes(q) ||
      (tool.developer && tool.developer.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  // Update search count
  const countEl = $(".search-count span");
  if (countEl) countEl.textContent = filtered.length;

  if (filtered.length === 0) {
    container.innerHTML = "";
    noResults.classList.add("visible");
    return;
  }
  noResults.classList.remove("visible");

  // Group by category
  const grouped = {};
  filtered.forEach(tool => {
    if (!grouped[tool.category]) grouped[tool.category] = [];
    grouped[tool.category].push(tool);
  });

  let html = "";
  const catOrder = ["llm","image","video","code","audio","data","search","agents","vision","infra"];
  
  catOrder.forEach(catKey => {
    if (!grouped[catKey]) return;
    const meta = CATEGORIES[catKey];
    const tools = grouped[catKey];

    html += `
      <section class="category-section animate-on-scroll" id="cat-${catKey}">
        <div class="category-header">
          <div class="category-icon ${meta.cssClass}">${meta.icon}</div>
          <h2 class="category-title">${meta.label}</h2>
          <span class="category-count">${tools.length} tool${tools.length > 1 ? 's' : ''}</span>
        </div>
        <div class="tools-grid">
          ${tools.map(tool => renderCard(tool)).join("")}
        </div>
      </section>`;
  });

  container.innerHTML = html;

  // Add click event to cards
  $$(".tool-card", container).forEach(card => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      const toolName = card.dataset.toolName;
      const tool = AI_TOOLS.find(t => t.name === toolName);
      if (tool) openModal(tool);
    });
  });

  // Trigger scroll animations
  requestAnimationFrame(() => {
    $$(".animate-on-scroll", container).forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), i * 100);
    });
  });
}

// ===== RENDER SINGLE CARD =====
function renderCard(tool) {
  const badgesHTML = tool.badges.map(b => {
    const labels = { free: "Free", popular: "⭐ Popular", new: "🆕 New" };
    return `<span class="badge badge-${b}">${labels[b]}</span>`;
  }).join("");

  const tagsHTML = tool.tags.map(t => `<span class="tool-tag">${t}</span>`).join("");

  return `
    <div class="tool-card" data-tool-name="${tool.name}">
      <div class="tool-card-content">
        <div class="tool-card-top">
          <div class="tool-avatar" style="background:${tool.color}20">${tool.emoji}</div>
          <div class="tool-meta-badges">${badgesHTML}</div>
        </div>
        <h3 class="tool-name">${tool.name}</h3>
        <p class="tool-tagline">${tool.tagline}</p>
        <div class="tool-tags">${tagsHTML}</div>
        <div class="tool-footer">
          <div class="tool-stars">
            <svg viewBox="0 0 16 16"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z"/></svg>
            ${tool.stars}
          </div>
          <span class="tool-license">${tool.license}</span>
          <span class="tool-link-arrow">→ View Details</span>
        </div>
      </div>
    </div>`;
}

// ===== MODAL =====
function initModal() {
  const overlay = $(".modal-overlay");
  const closeBtn = $(".modal-close");

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  closeBtn.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

function openModal(tool) {
  selectedTool = tool;
  const modal = $(".modal-overlay");
  const content = $(".modal-body");

  const badgesHTML = tool.badges.map(b => {
    const labels = { free: "Free", popular: "⭐ Popular", new: "🆕 New" };
    return `<span class="badge badge-${b}">${labels[b]}</span>`;
  }).join("");

  const featuresHTML = tool.features.map(f => `
    <div class="feature-item">
      <span class="feature-check">✓</span>
      <span>${f}</span>
    </div>`).join("");

  const useCasesHTML = tool.useCases.map(u => `<span class="use-case-tag">${u}</span>`).join("");

  content.innerHTML = `
    <div class="modal-hero">
      <div class="modal-hero-top">
        <div class="modal-avatar" style="background:${tool.color}20; border: 2px solid ${tool.color}40">
          ${tool.emoji}
        </div>
        <div class="modal-hero-info">
          <div class="modal-badges">${badgesHTML}</div>
          <h2 class="modal-title">${tool.name}</h2>
          <p class="modal-developer">by ${tool.developer}</p>
        </div>
      </div>
      <p class="modal-description">${tool.description}</p>
      <div class="modal-meta-row">
        <div class="modal-meta-item">
          <svg viewBox="0 0 16 16" width="16" height="16"><path fill="#ffb347" d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z"/></svg>
          <span>${tool.stars} stars</span>
        </div>
        <div class="modal-meta-item">
          <span>📄</span>
          <span>${tool.license}</span>
        </div>
        <div class="modal-meta-item">
          <span>🏷️</span>
          <span>${CATEGORIES[tool.category]?.label || tool.category}</span>
        </div>
      </div>
    </div>

    <div class="modal-section">
      <h3 class="modal-section-title">
        <span class="section-icon">⚡</span> Key Features
      </h3>
      <div class="features-grid">${featuresHTML}</div>
    </div>

    <div class="modal-section">
      <h3 class="modal-section-title">
        <span class="section-icon">🛠️</span> Installation & Usage
      </h3>
      <div class="install-block">
        <div class="install-header">
          <span>Terminal</span>
          <button class="copy-btn" onclick="copyInstall(this)">📋 Copy</button>
        </div>
        <pre class="install-code"><code>${escapeHtml(tool.install)}</code></pre>
      </div>
    </div>

    <div class="modal-section">
      <h3 class="modal-section-title">
        <span class="section-icon">🎯</span> Use Cases
      </h3>
      <div class="use-cases-grid">${useCasesHTML}</div>
    </div>

    <div class="modal-section">
      <h3 class="modal-section-title">
        <span class="section-icon">🔗</span> Links
      </h3>
      <div class="modal-links">
        <a href="${tool.url}" target="_blank" rel="noopener noreferrer" class="modal-link-btn">
          <svg viewBox="0 0 16 16" width="18" height="18"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
          GitHub Repository
        </a>
        ${tool.website !== tool.url ? `
        <a href="${tool.website}" target="_blank" rel="noopener noreferrer" class="modal-link-btn website-btn">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          Official Website
        </a>` : ''}
      </div>
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = $(".modal-overlay");
  modal.classList.remove("active");
  document.body.style.overflow = "";
  selectedTool = null;
}

function copyInstall(btn) {
  const code = btn.closest('.install-block').querySelector('code').textContent;
  navigator.clipboard.writeText(code).then(() => {
    btn.textContent = "✅ Copied!";
    setTimeout(() => { btn.textContent = "📋 Copy"; }, 2000);
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ===== STATS =====
function updateStats() {
  const categories = new Set(AI_TOOLS.map(t => t.category));
  const totalStars = AI_TOOLS.reduce((sum, t) => {
    const n = parseFloat(t.stars.replace(/[^0-9.]/g, ""));
    return sum + (isNaN(n) ? 0 : n);
  }, 0);

  const statsContainer = $(".stats-bar");
  if (statsContainer) {
    const statNumbers = $$(".stat-number", statsContainer);
    if (statNumbers[0]) animateNumber(statNumbers[0], AI_TOOLS.length, "", 800);
    if (statNumbers[1]) animateNumber(statNumbers[1], categories.size, "", 800);
    if (statNumbers[2]) statNumbers[2].textContent = Math.round(totalStars) + "k+";
    if (statNumbers[3]) animateNumber(statNumbers[3], 100, "%", 800);
  }
}

function animateNumber(el, target, suffix = "", duration = 1000) {
  let start = 0;
  const startTime = performance.now();
  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(ease * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ===== NAVBAR SCROLL =====
function initNavScroll() {
  const navbar = $(".navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });
}

// ===== SEARCH =====
function initSearch() {
  const input = $(".search-bar");
  let debounce;
  input.addEventListener("input", () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      searchQuery = input.value.trim();
      renderTools();
    }, 200);
  });
}

// ===== BACK TO TOP =====
function initBackToTop() {
  const btn = $(".back-to-top");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1 });

  $$(".animate-on-scroll").forEach(el => observer.observe(el));
}
