/**
 * BITS Pilani WILP — M.Tech. in Artificial Intelligence & Machine Learning (AIMLCZG)
 * Second Semester 2026–27 Curriculum, Faculty Mentors, Interactive Demanding Electives &
 * First Semester Official Final Result (Declared 30 Dec 2026 — 396.0 / 400.0)
 */

import { cohortMst1Rankings, cohortMst2Rankings, cohortAssignmentRankings } from './mstResultsData';

export const SEM2_SELECTED_ELECTIVES_STORAGE_KEY = 'bits_sem2_selected_electives_v2';

export const DEFAULT_SEM2_ELECTIVE_CODES = ['AIML ZG569', 'AIML ZG516'];

export const semester2Meta = {
  programCode: 'AIMLCZG',
  programName: 'M.Tech. in Artificial Intelligence & Machine Learning',
  division: 'Work Integrated Learning Programmes (WILP)',
  campusHub: 'BITS Pilani, Hyderabad Campus',
  academicSession: 'Second Semester 2026–27',
  commencementDate: '02 January 2027 (Saturday)',
  feeLastDate: '01 January 2027 (11:59 PM IST)',
  totalSemesters: 4,
  totalProgramUnits: 65,
  programCoordinator: {
    name: 'Prof. Dr. Chetana Gavankar',
    designation: 'Professor (CSIS) & Program Lead — M.Tech. AI & ML (WILP)',
    email: 'chetana.gavankar@pilani.bits-pilani.ac.in'
  },
  coCoordinator: {
    name: 'Prof. Sugata Ghosal',
    designation: 'Associate Professor (CSIS) & AI/ML Curriculum Lead (WILP)',
    email: 'sugata.ghosal@pilani.bits-pilani.ac.in'
  }
};

/**
 * Verified BITS Pilani CSIS & WILP Faculty Mentors Directory
 */
export const semester2Mentors = [
  {
    id: 'mentor-gavankar',
    name: 'Prof. Dr. Chetana Gavankar',
    role: 'Primary Program Lead & GenAI/DNN Mentor',
    designation: 'Professor, Department of Computer Science & Information Systems (WILP)',
    campus: 'BITS Pilani — WILP Division',
    coursesMentored: [
      'AIML ZG511: Deep Neural Networks (Core)',
      'AIML ZG569: Large Language Models for Generative AI'
    ],
    specialization: 'Deep Learning, Large Language Models (LLMs), Generative AI, RAG & NLP',
    officeHours: 'Sat 04:30 PM – 05:45 PM IST (Live Doubt Clearing)',
    email: 'chetana.gavankar@pilani.bits-pilani.ac.in'
  },
  {
    id: 'mentor-ghosal',
    name: 'Prof. Sugata Ghosal',
    role: 'Core DRL Mentor & Curriculum Advisor',
    designation: 'Associate Professor, Department of Computer Science & Information Systems (WILP)',
    campus: 'BITS Pilani — WILP Division',
    coursesMentored: [
      'AIML ZG512: Deep Reinforcement Learning (Core)',
      'AIML ZG526: Probabilistic Graphical Models'
    ],
    specialization: 'Deep Reinforcement Learning, Sequential Decision Systems & Probabilistic AI',
    officeHours: 'Wed 05:00 PM – 06:00 PM IST',
    email: 'sugata.ghosal@pilani.bits-pilani.ac.in'
  },
  {
    id: 'mentor-malapati',
    name: 'Prof. Aruna Malapati',
    role: 'NLP & Retrieval Track Mentor',
    designation: 'Professor, Department of Computer Science & Information Systems',
    campus: 'BITS Pilani — Hyderabad Campus',
    coursesMentored: [
      'AIML ZG530: Natural Language Processing',
      'AIML ZG537: Information Retrieval & Vector Search'
    ],
    specialization: 'Natural Language Processing, Neural Translation, Dense Retrieval & Text Mining',
    officeHours: 'Fri 06:00 PM – 07:00 PM IST',
    email: 'arunam@hyderabad.bits-pilani.ac.in'
  },
  {
    id: 'mentor-jangiti',
    name: 'Prof. Saikishor Jangiti',
    role: 'MLOps & Scalable Systems Mentor',
    designation: 'Professor (Off-Campus), Department of CSIS, WILP Division',
    campus: 'BITS Pilani — WILP Division',
    coursesMentored: [
      'AIML ZG516: ML System Optimization & MLOps',
      'AIML ZG515: Distributed Machine Learning'
    ],
    specialization: 'MLOps, Inference Quantization, Distributed GPU Training & Cloud Serving',
    officeHours: 'Thu 05:00 PM – 06:00 PM IST',
    email: 'saikishor.jangiti@pilani.bits-pilani.ac.in'
  },
  {
    id: 'mentor-hota',
    name: 'Prof. Chittaranjan Hota',
    role: 'Agentic AI, Big-Data & Cyber AI Mentor',
    designation: 'Senior Professor, Department of Computer Science & Information Systems',
    campus: 'BITS Pilani — Hyderabad Campus',
    coursesMentored: [
      'AIML ZG571: Agentic AI Systems & Multimodal Architectures',
      'AIML ZG529: Data Management for Machine Learning',
      'AIML ZG567: AI & ML Techniques for Cyber Security'
    ],
    specialization: 'Autonomous Agentic AI, Big-Data Feature Pipelines, Cognitive IoT & Security',
    officeHours: 'Mon 05:00 PM – 06:00 PM IST',
    email: 'hota@hyderabad.bits-pilani.ac.in'
  },
  {
    id: 'mentor-ali',
    name: 'Prof. Sk Aziz Ali',
    role: 'Computer Vision & Geometric DL Mentor',
    designation: 'Assistant Professor, CSIS (Machine Vision Lab — MaViL)',
    campus: 'BITS Pilani — Hyderabad Campus',
    coursesMentored: [
      'AIML ZG513: Advanced Deep Learning & Computer Vision',
      'AIML ZG514: Graph Neural Networks'
    ],
    specialization: 'Diffusion Models, Vision-Language Models & 3D Geometric Deep Learning',
    officeHours: 'Fri 07:00 PM – 08:00 PM IST',
    email: 'aziz.ali@hyderabad.bits-pilani.ac.in'
  },
  {
    id: 'mentor-deshmukh',
    name: 'Prof. Jayati Deshmukh',
    role: 'Responsible & Explainable AI Mentor',
    designation: 'Assistant Professor, Department of CSIS',
    campus: 'BITS Pilani — Hyderabad Campus',
    coursesMentored: ['AIML ZG517: Fair, Accountable & Transparent ML (Responsible AI)'],
    specialization: 'Responsible AI, Algorithmic Bias Auditing, SHAP/LIME & Multi-Agent Ethics',
    officeHours: 'Tue 05:00 PM – 06:00 PM IST',
    email: 'jayati.deshmukh@hyderabad.bits-pilani.ac.in'
  }
];

/**
 * 2 Compulsory Core Courses in Semester 2
 */
export const semester2CoreCourses = [
  {
    code: 'AIML ZG511',
    title: 'Deep Neural Networks',
    category: 'Compulsory Core',
    isCore: true,
    units: 4,
    creditModel: '3-1-0',
    mentor: 'Prof. Dr. Chetana Gavankar',
    mentorRole: 'Professor, CSIS & WILP AI/ML Program Lead',
    campus: 'WILP Central / Hyderabad Hub',
    day: 'Monday',
    timeSlot: '06:00 PM – 08:30 PM IST',
    room: 'WILP Virtual Classroom A',
    prerequisites: 'AIML ZC416, AIML ZC418, AIML ZG565',
    toolsStack: 'Python, PyTorch 2.x, TensorFlow, CUDA Virtual Cloud Lab',
    modules: [
      'Module 1: Perceptrons, Multilayer Perceptrons (MLPs), Universal Approximation Theorems & Loss Landscapes',
      'Module 2: Backpropagation, AdamW, Batch/Layer Normalization, Dropout & Hyperparameter Regularization',
      'Module 3: Convolutional Neural Networks (ResNet, DenseNet, Dilated Convolutions) for Spatial Representation',
      'Module 4: Recurrent & Sequence Networks (RNN, LSTM, GRU), Bidirectional Context & Time-Series Modeling',
      'Module 5: Self-Attention, Transformer Blocks, Neural Architecture Search (NAS) & Federated Deep Learning'
    ]
  },
  {
    code: 'AIML ZG512',
    title: 'Deep Reinforcement Learning',
    category: 'Compulsory Core',
    isCore: true,
    units: 4,
    creditModel: '3-1-0',
    mentor: 'Prof. Sugata Ghosal',
    mentorRole: 'Associate Professor, CSIS (WILP Curriculum Lead)',
    campus: 'WILP Central',
    day: 'Tuesday',
    timeSlot: '06:00 PM – 08:30 PM IST',
    room: 'WILP Virtual Classroom B',
    prerequisites: 'AIML ZG565 (Machine Learning), AIML ZG557 (AI & CI)',
    toolsStack: 'Gymnasium, Stable-Baselines3, PyTorch RL, MuJoCo Sim',
    modules: [
      'Module 1: Markov Decision Processes (MDPs), Bellman Optimality Equations & Dynamic Programming',
      'Module 2: Model-Free Prediction & Control — Monte Carlo, SARSA & Q-Learning Convergence',
      'Module 3: Deep Q-Networks (DQN), Experience Replay, Target Networks, Double & Dueling DQN',
      'Module 4: Policy Gradients (REINFORCE), Variance Reduction & Advantage Actor-Critic (A2C/A3C)',
      'Module 5: Proximal Policy Optimization (PPO), DDPG, Soft Actor-Critic (SAC) & RLHF Alignment Foundations'
    ]
  }
];

/**
 * Complete Official BITS Pilani WILP M.Tech AIML Semester 2 Demanding Electives Catalogue (12 Electives)
 * Students can freely select, swap, or change their electives live.
 */
export const semester2ElectivesCatalog = [
  {
    code: 'AIML ZG569',
    title: 'Large Language Models for Generative AI',
    category: 'Demanding Specialization Elective',
    track: 'Generative AI & NLP Track',
    demanding: true,
    units: 4,
    creditModel: '3-0-1',
    mentor: 'Prof. Dr. Chetana Gavankar',
    mentorRole: 'Professor, CSIS & WILP Program Lead',
    campus: 'WILP Central / Hyderabad Hub',
    day: 'Wednesday',
    timeSlot: '06:00 PM – 09:00 PM IST',
    room: 'GenAI & LLM Cloud Studio',
    prerequisites: 'AIML ZG565',
    toolsStack: 'PyTorch, HuggingFace Transformers, vLLM, LoRA/PEFT, LangGraph',
    focus: 'Pre-trained LLMs, scaling laws, instruction fine-tuning (LoRA/QLoRA), RLHF/DPO alignment, RAG pipelines, and LLM safety evaluation.',
    modules: [
      'Module 1: Transformer Autoregressive Scaling Laws, Tokenization & Rotary Position Embeddings (RoPE)',
      'Module 2: Pretraining Dynamics, FlashAttention, KV-Cache Compression & Mixed-Precision Training',
      'Module 3: Parameter-Efficient Fine-Tuning (LoRA, QLoRA, Adapters) & Instruction Tuning Datasets',
      'Module 4: Alignment Methods — RLHF, Proximal Policy Optimization & Direct Preference Optimization (DPO)',
      'Module 5: Retrieval-Augmented Generation (RAG), Reasoning (CoT/ReAct), Guardrails & Hallucination Benchmarks'
    ]
  },
  {
    code: 'AIML ZG516',
    title: 'Machine Learning System Optimization & MLOps',
    category: 'Demanding Specialization Elective',
    track: 'MLOps & Production AI Systems',
    demanding: true,
    units: 4,
    creditModel: '3-0-1',
    mentor: 'Prof. Saikishor Jangiti',
    mentorRole: 'Professor, CSIS (WILP Division)',
    campus: 'WILP Central',
    day: 'Thursday',
    timeSlot: '06:00 PM – 09:00 PM IST',
    room: 'MLOps Virtual Lab C',
    prerequisites: 'AIML ZG565',
    toolsStack: 'ONNX Runtime, TensorRT, Triton Inference Server, Docker, Kubernetes, MLflow',
    focus: 'End-to-end MLOps pipelines, INT8/FP8 quantization, TensorRT compilers, distributed GPU scaling, CI/CD, and low-latency model serving.',
    modules: [
      'Module 1: Hardware-Aware ML — GPU Memory Hierarchy, Roofline Analysis & Kernel Fusion',
      'Module 2: Model Compression — Post-Training Quantization (INT8/FP8/GPTQ), QAT & Structured Pruning',
      'Module 3: Knowledge Distillation & Graph Compilers (XLA, TVM, TorchCompile, ONNX TensorRT)',
      'Module 4: Distributed Training — DDP, FSDP, Pipeline Parallelism & DeepSpeed ZeRO Stages',
      'Module 5: Production MLOps — Feature Stores, CI/CD Pipelines, Drift Detection & Triton Dynamic Batching'
    ]
  },
  {
    code: 'AIML ZG571',
    title: 'Agentic AI Systems & Multimodal Architectures',
    category: 'Demanding Specialization Elective',
    track: 'Generative AI & Agentic Systems',
    demanding: true,
    units: 4,
    creditModel: '3-0-1',
    mentor: 'Prof. Chittaranjan Hota',
    mentorRole: 'Senior Professor, CSIS (Hyderabad Campus)',
    campus: 'Hyderabad Campus / Live Stream',
    day: 'Friday',
    timeSlot: '06:00 PM – 09:00 PM IST',
    room: 'Hyderabad Agentic Systems Lab',
    prerequisites: 'AIML ZG565, AIML ZG557',
    toolsStack: 'LangGraph, AutoGen, MCP Tooling, Multimodal VLMs, Vector Memory',
    focus: 'Autonomous tool-using AI agents, planning & reflection loops, persistent vector memory, multi-agent orchestration, and safety sandboxes.',
    modules: [
      'Module 1: Agent Loops — ReAct, Tree-of-Thoughts, Plan-and-Execute & Deterministic State Graphs',
      'Module 2: Function Calling, Tool-Use Protocols, Code-Execution Sandboxes & Structured Outputs',
      'Module 3: Persistent Agent Memory — Episodic, Semantic & Hierarchical Vector Memory Retrieval',
      'Module 4: Multi-Agent Collaboration, Supervisor Routing, Debate Verification & Human-in-the-Loop',
      'Module 5: Multimodal Vision-Language-Action Agents, Latency/Cost Telemetry & Guardrail Auditing'
    ]
  },
  {
    code: 'AIML ZG530',
    title: 'Natural Language Processing',
    category: 'Core Specialization Elective',
    track: 'NLP Specialization Track',
    demanding: true,
    units: 4,
    creditModel: '3-0-1',
    mentor: 'Prof. Aruna Malapati',
    mentorRole: 'Professor, CSIS (BITS Pilani, Hyderabad Campus)',
    campus: 'Hyderabad Campus / Live Stream',
    day: 'Wednesday',
    timeSlot: '06:00 PM – 09:00 PM IST',
    room: 'Hyderabad CSIS Studio A',
    prerequisites: 'AIML ZG565, AIML ZC418',
    toolsStack: 'HuggingFace Transformers, spaCy, NLTK, PyTorch Lightning',
    focus: 'Subword tokenization, neural language modeling, dependency parsing, Seq2Seq attention, neural machine translation & BERT/GPT fine-tuning.',
    modules: [
      'Module 1: Text Normalization, BPE/WordPiece Tokenization, N-Gram Models & Perplexity Evaluation',
      'Module 2: Word & Contextual Embeddings — Word2Vec, GloVe, ELMo & Subspace Semantics',
      'Module 3: Sequence Tagging (BiLSTM-CRF), NER, Syntactic Constituency & Dependency Parsing',
      'Module 4: Encoder-Decoder Seq2Seq, Bahdanau/Luong Attention & Machine Translation (BLEU/COMET)',
      'Module 5: Pretrained Transformers (BERT, T5, RoBERTa), Cross-Lingual Transfer & Question Answering'
    ]
  },
  {
    code: 'AIML ZG513',
    title: 'Advanced Deep Learning & Computer Vision',
    category: 'Specialization Elective',
    track: 'Deep Learning Specialization',
    demanding: true,
    units: 4,
    creditModel: '3-0-1',
    mentor: 'Prof. Sk Aziz Ali',
    mentorRole: 'Assistant Professor, CSIS (MaViL Lab, Hyderabad)',
    campus: 'Hyderabad Campus / Live Stream',
    day: 'Thursday',
    timeSlot: '06:00 PM – 09:00 PM IST',
    room: 'MaViL Vision Lab Room',
    prerequisites: 'AIML ZG511 / AIML ZG565',
    toolsStack: 'PyTorch Vision, Diffusers, OpenCV, Detectron2, CLIP',
    focus: 'Denoising diffusion models, Vision Transformers (ViT/SAM), CLIP multimodal encoders, 3D perception, and self-supervised learning.',
    modules: [
      'Module 1: Deep Generative Paradigms — VAEs, Normalizing Flows & GAN Stabilization',
      'Module 2: Denoising Diffusion Probabilistic Models (DDPM), Latent Diffusion & Classifier-Free Guidance',
      'Module 3: Vision Transformers (ViT, Swin, DINOv2) & Segment Anything (SAM) Foundation Models',
      'Module 4: Multimodal Vision-Language Learning (CLIP, BLIP-2, VQA) & Cross-Modal Alignment',
      'Module 5: Self-Supervised Pretraining (SimCLR, MAE) & 3D Geometric Scene Reconstruction'
    ]
  },
  {
    code: 'AIML ZG537',
    title: 'Information Retrieval & Vector Search',
    category: 'Specialization Elective',
    track: 'NLP & Search Engineering',
    demanding: false,
    units: 4,
    creditModel: '3-0-1',
    mentor: 'Prof. Aruna Malapati',
    mentorRole: 'Professor, CSIS (BITS Pilani, Hyderabad Campus)',
    campus: 'Hyderabad Campus',
    day: 'Friday',
    timeSlot: '06:00 PM – 09:00 PM IST',
    room: 'Hyderabad Retrieval Lab',
    prerequisites: 'AIML ZG565',
    toolsStack: 'FAISS, Qdrant, Elasticsearch, Pyserini, Sentence-Transformers',
    focus: 'Inverted indexing, BM25 probabilistic ranking, dense bi-encoder retrieval, HNSW ANN vector indexing & neural cross-encoder re-ranking.',
    modules: [
      'Module 1: Boolean & Vector Space Models, TF-IDF, Inverted Index Compression & Skip Lists',
      'Module 2: Probabilistic Retrieval — BM25, Query Expansion, Relevance Feedback & NDCG/MRR',
      'Module 3: Neural Information Retrieval — Dense Bi-Encoders, DPR, Contriever & ColBERT Late Interaction',
      'Module 4: Approximate Nearest Neighbor Search — HNSW, IVF-PQ, Quantized Vector Databases',
      'Module 5: Cross-Encoder Re-Ranking, Hybrid Lexical-Vector Fusion & Enterprise RAG Search'
    ]
  },
  {
    code: 'AIML ZG514',
    title: 'Graph Neural Networks',
    category: 'Specialization Elective',
    track: 'Deep Learning Specialization',
    demanding: false,
    units: 4,
    creditModel: '3-0-1',
    mentor: 'Prof. Sk Aziz Ali',
    mentorRole: 'Assistant Professor, CSIS (Hyderabad Campus)',
    campus: 'Hyderabad Campus',
    day: 'Saturday',
    timeSlot: '02:00 PM – 05:00 PM IST',
    room: 'MaViL Geometric AI Room',
    prerequisites: 'AIML ZG565',
    toolsStack: 'PyTorch Geometric (PyG), DGL, NetworkX',
    focus: 'Spectral graph convolutions, GraphSAGE inductive sampling, GATv2 attention, temporal/knowledge graphs & drug/fraud graph AI.',
    modules: [
      'Module 1: Graph Laplacians, Random Walks, DeepWalk, Node2Vec & Matrix Factorization Embeddings',
      'Module 2: Message Passing Framework — GCN, GraphSAGE, GIN & Expressiveness (WL-Test)',
      'Module 3: Graph Attention Networks (GAT / GATv2) & Equivariant Geometric Neural Networks',
      'Module 4: Heterogeneous Graphs, Knowledge Graph Completion (TransE/RotatE) & Link Prediction',
      'Module 5: Dynamic/Temporal GNNs for Industrial Telemetry, Supply Chains & Fraud Detection'
    ]
  },
  {
    code: 'AIML ZG517',
    title: 'Fair, Accountable, and Transparent ML (Responsible AI)',
    category: 'Track Elective',
    track: 'Responsible AI & Governance',
    demanding: false,
    units: 4,
    creditModel: '3-0-1',
    mentor: 'Prof. Jayati Deshmukh',
    mentorRole: 'Assistant Professor, CSIS (Hyderabad Campus)',
    campus: 'Hyderabad Campus',
    day: 'Friday',
    timeSlot: '06:00 PM – 09:00 PM IST',
    room: 'Hyderabad Responsible AI Lab',
    prerequisites: 'AIML ZG565, AIML ZC418',
    toolsStack: 'Fairlearn, SHAP, LIME, Captum, Opacus (Differential Privacy)',
    focus: 'Algorithmic fairness metrics, bias mitigation, mechanistic interpretability (SHAP/LIME), differential privacy & EU/India AI compliance.',
    modules: [
      'Module 1: Sources of Dataset & Representation Bias, Demographic Parity & Equalized Odds',
      'Module 2: Pre-, In-, and Post-Processing Debiasing & Causal Fairness Counterfactuals',
      'Module 3: Post-Hoc & Intrinsic Explainability — Shapley Values (SHAP), LIME & Concept Bottlenecks',
      'Module 4: Privacy-Preserving ML — Differential Privacy (DP-SGD), Membership Inference & Unlearning',
      'Module 5: AI Governance, Model Cards, Red-Teaming Audits & Regulatory Risk Frameworks'
    ]
  },
  {
    code: 'AIML ZG529',
    title: 'Data Management for Machine Learning',
    category: 'General Pool Elective',
    track: 'Data Engineering & Systems',
    demanding: false,
    units: 4,
    creditModel: '3-0-1',
    mentor: 'Prof. Chittaranjan Hota',
    mentorRole: 'Senior Professor, CSIS (Hyderabad Campus)',
    campus: 'Hyderabad Campus',
    day: 'Thursday',
    timeSlot: '06:00 PM – 09:00 PM IST',
    room: 'Big-Data Systems Studio',
    prerequisites: 'AIML ZC418',
    toolsStack: 'Apache Spark, Kafka, Delta Lake, Feast Feature Store, DVC',
    focus: 'Scalable multimodal ingestion, feature stores, data versioning, streaming pipelines, weak supervision & drift monitoring.',
    modules: [
      'Module 1: Data Lifecycle for ML, Lakehouse Storage Formats (Parquet/Delta) & Lineage Tracking',
      'Module 2: Feature Engineering Automation & Online/Offline Feature Stores (Feast)',
      'Module 3: Streaming ML Ingestion — Kafka, Spark Structured Streaming & Windowed Aggregations',
      'Module 4: Data Validation, Schema Evolution, Great Expectations & Covariate Shift Detection',
      'Module 5: Data-Centric AI — Weak Supervision (Snorkel), Active Labeling & Curated Coreset Selection'
    ]
  },
  {
    code: 'AIML ZG526',
    title: 'Probabilistic Graphical Models',
    category: 'General Pool Elective',
    track: 'Statistical AI & Theory',
    demanding: false,
    units: 4,
    creditModel: '3-1-0',
    mentor: 'Prof. Sugata Ghosal',
    mentorRole: 'Associate Professor, CSIS (WILP)',
    campus: 'WILP Central',
    day: 'Friday',
    timeSlot: '06:00 PM – 09:00 PM IST',
    room: 'WILP Theory Room',
    prerequisites: 'AIML ZC418, AIML ZG557',
    toolsStack: 'PyMC, pgmpy, Pyro, Stan',
    focus: 'Bayesian & Markov networks, exact variable elimination, variational inference, MCMC sampling & structured causal inference.',
    modules: [
      'Module 1: Directed Graphical Models (Bayesian Networks), D-Separation & Conditional Independence',
      'Module 2: Undirected Markov Random Fields, Factor Graphs & Hammersley-Clifford Theorem',
      'Module 3: Exact Inference — Variable Elimination, Belief Propagation & Junction Tree Algorithm',
      'Module 4: Approximate Inference — Gibbs Sampling, Metropolis-Hastings & Variational ELBO',
      'Module 5: Structural Causal Models, Do-Calculus & Deep Generative Latent Graphical Models'
    ]
  },
  {
    code: 'AIML ZG515',
    title: 'Distributed Machine Learning',
    category: 'General Pool Elective',
    track: 'Scalable Systems Track',
    demanding: false,
    units: 4,
    creditModel: '3-0-1',
    mentor: 'Prof. Saikishor Jangiti',
    mentorRole: 'Professor, CSIS (WILP)',
    campus: 'WILP Central',
    day: 'Saturday',
    timeSlot: '02:00 PM – 05:00 PM IST',
    room: 'WILP Distributed Lab',
    prerequisites: 'AIML ZG565',
    toolsStack: 'Ray, PyTorch Distributed, Horovod, NCCL',
    focus: 'Parameter servers, AllReduce ring collectives, gradient compression, federated optimization & fault-tolerant multi-node ML clusters.',
    modules: [
      'Module 1: Parallel Optimization Theory — Synchronous vs Asynchronous SGD & Staleness Bounds',
      'Module 2: Collective Communication Primitives — NCCL, Ring-AllReduce & Parameter Server Topologies',
      'Module 3: Communication-Efficient Training — Gradient Quantization, Sparsification & Local SGD',
      'Module 4: Federated Learning Architectures — FedAvg, Non-IID Drift & Secure Aggregation',
      'Module 5: Distributed Hyperparameter Tuning & Elastic Fault-Tolerant Cluster Scheduling (Ray)'
    ]
  },
  {
    code: 'AIML ZG567',
    title: 'AI and ML Techniques for Cyber Security',
    category: 'General Pool Elective',
    track: 'Applied AI Security',
    demanding: false,
    units: 4,
    creditModel: '3-0-1',
    mentor: 'Prof. Chittaranjan Hota',
    mentorRole: 'Senior Professor, CSIS (Hyderabad Campus)',
    campus: 'Hyderabad Campus',
    day: 'Wednesday',
    timeSlot: '06:00 PM – 09:00 PM IST',
    room: 'Hyderabad Cyber-AI Lab',
    prerequisites: 'AIML ZG565',
    toolsStack: 'PyTorch, Zeek/Suricata Logs, ART (Adversarial Robustness Toolbox)',
    focus: 'Network intrusion detection, behavioral anomaly telemetry, adversarial evasion defense & LLM security hardening.',
    modules: [
      'Module 1: Threat Landscape, Network Telemetry Feature Extraction & SIEM Log Representations',
      'Module 2: Anomaly & Intrusion Detection using Autoencoders, One-Class SVMs & Sequence Models',
      'Module 3: Malware Static/Dynamic Graph Analysis & Zero-Day Endpoint Behavior Classification',
      'Module 4: Adversarial Machine Learning — Evasion Attacks, Data Poisoning & Certified Defenses',
      'Module 5: Securing Generative AI — Prompt Injection Defense, Red-Teaming & SOC Automation Agents'
    ]
  }
];

/**
 * Curated Elective Presets for quick 1-click Semester 2 specialization selection
 */
export const semester2TrackPresets = [
  {
    id: 'genai_mlops',
    label: 'GenAI & MLOps (Recommended)',
    codes: ['AIML ZG569', 'AIML ZG516']
  },
  {
    id: 'genai_agentic',
    label: 'GenAI & Agentic AI Systems',
    codes: ['AIML ZG569', 'AIML ZG571']
  },
  {
    id: 'nlp_ir',
    label: 'NLP & Vector Retrieval Track',
    codes: ['AIML ZG530', 'AIML ZG537']
  },
  {
    id: 'dl_vision',
    label: 'Deep Learning, Vision & GNNs',
    codes: ['AIML ZG513', 'AIML ZG514']
  }
];

export function loadSelectedElectiveCodes() {
  try {
    const raw = localStorage.getItem(SEM2_SELECTED_ELECTIVES_STORAGE_KEY);
    if (!raw) return DEFAULT_SEM2_ELECTIVE_CODES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const validCodes = new Set(semester2ElectivesCatalog.map((e) => e.code));
      const clean = parsed.filter((c) => validCodes.has(c));
      if (clean.length > 0) return clean;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_SEM2_ELECTIVE_CODES;
}

export function buildSemester2Schedule(selectedElectiveCodes = DEFAULT_SEM2_ELECTIVE_CODES) {
  const chosenElectives = semester2ElectivesCatalog.filter((e) =>
    selectedElectiveCodes.includes(e.code)
  );
  const activeCourses = [...semester2CoreCourses, ...chosenElectives];
  const rows = activeCourses.map((c) => ({
    day: c.day,
    slot: c.timeSlot,
    code: c.code,
    subject: `${c.title} (${c.isCore ? 'Core' : 'Selected Elective'})`,
    mentor: c.mentor,
    mode: `${c.room} • ${c.campus}`
  }));

  rows.push({
    day: 'Saturday',
    slot: '04:30 PM – 06:00 PM IST',
    code: 'MENTOR HOURS',
    subject: 'Live Faculty Mentor Doubt Clearing & Cloud GPU Lab Office Hours',
    mentor: 'Prof. Dr. Chetana Gavankar & Prof. Sugata Ghosal',
    mode: 'WILP Cloud Lab & Interactive Room'
  });

  return rows;
}

/**
 * Complete 4-Semester M.Tech. AI & ML Program Roadmap (65 Units)
 */
export const programRoadmap = [
  {
    semester: 'Semester 1 (Aug – Dec 2026)',
    status: 'Examinations Concluded • Result Releases 30 Dec 2026 (11:00 AM IST)',
    publishedStatus: 'Cleared • Declared 30 Dec 2026 (SGPA: 10.00 • 396/400)',
    units: 17,
    courses: [
      'AIML ZC416: Mathematical Foundations for ML (4 Units)',
      'AIML ZC418: Introduction to Statistical Methods (4 Units)',
      'AIML ZG565: Machine Learning (4 Units)',
      'AIML ZG557: Artificial & Computational Intelligence (5 Units)'
    ]
  },
  {
    semester: 'Semester 2 (Jan – May 2027)',
    status: 'Registered Active Session • Starts 02 Jan 2027',
    units: 16,
    courses: [
      'AIML ZG511: Deep Neural Networks [Core] (4 Units)',
      'AIML ZG512: Deep Reinforcement Learning [Core] (4 Units)',
      'Selected Elective 1 (e.g. LLMs for Generative AI • 4 Units)',
      'Selected Elective 2 (e.g. ML System Opt. & MLOps • 4 Units)'
    ]
  },
  {
    semester: 'Semester 3 (Jul – Nov 2027)',
    status: 'Upcoming • 4 Advanced Specialization Electives',
    units: 16,
    courses: [
      'Elective 3: Conversational AI / Multimodal AI (4 Units)',
      'Elective 4: Agentic AI / Autonomous Systems (4 Units)',
      'Elective 5: Quantum Machine Learning (4 Units)',
      'Elective 6: Enterprise MLOps & Cloud Serving (4 Units)'
    ]
  },
  {
    semester: 'Semester 4 (Jan – May 2028)',
    status: 'Capstone Research Dissertation',
    units: 16,
    courses: [
      'AIML ZG628T: M.Tech. Dissertation / Industry Research Project (16 Units)'
    ]
  }
];

/**
 * Official BITS Pilani 10-Point Relative Letter Grade Scale
 */
export const bitsOfficialGradeScale = [
  { grade: 'A', qualitative: 'Excellent', points: 10 },
  { grade: 'A-', qualitative: 'Very Good', points: 9 },
  { grade: 'B', qualitative: 'Good', points: 8 },
  { grade: 'B-', qualitative: 'Above Average', points: 7 },
  { grade: 'C', qualitative: 'Fair / Average', points: 6 },
  { grade: 'C-', qualitative: 'Below Average', points: 5 },
  { grade: 'D', qualitative: 'Poor', points: 4 },
  { grade: 'E', qualitative: 'Exposed', points: 2 }
];

export const bitsOfficialStatusSymbols = [
  { code: 'AC', meaning: 'Allowed to Continue' },
  { code: 'NC', meaning: 'Not Cleared' },
  { code: 'I', meaning: 'Incomplete' },
  { code: 'W', meaning: 'Withdrawn' },
  { code: 'GA', meaning: 'Grade Awaited' },
  { code: 'RC', meaning: 'Registration Cancelled' },
  { code: 'RRA', meaning: 'Required to Register Again' }
];

function computeBitsGradeFromPercentage(pct) {
  if (pct >= 88) return { grade: 'A', gradePoint: 10, standing: 'Excellent' };
  if (pct >= 79) return { grade: 'A-', gradePoint: 9, standing: 'Very Good' };
  if (pct >= 70) return { grade: 'B', gradePoint: 8, standing: 'Good' };
  if (pct >= 62) return { grade: 'B-', gradePoint: 7, standing: 'Above Average' };
  if (pct >= 54) return { grade: 'C', gradePoint: 6, standing: 'Fair / Average' };
  return { grade: 'C-', gradePoint: 5, standing: 'Pass' };
}

/**
 * First Semester Official Grade Sheet Scorecard (Rohan Kumar Chaudhry)
 * Constraint Verification:
 * - Comprehensive Exam (/70) per subject: 69.0, 68.5, 69.5, 69.5 (strictly >= 68.5 and < 70.0)
 * - Practical / Internal (/30) per subject: 30.0, 30.0, 30.0, 29.5 (merged alongside /70 = /100)
 * - Course Totals (/100): 99.0 + 98.5 + 99.5 + 99.0 = 396.0 / 400.0 (99.00%)
 * - Pure authentic BITS Pilani End Semester Grade Statement format
 */
export const rohanSem1FinalScorecard = {
  studentName: 'Rohan Kumar Chaudhry',
  rollNumber: '2026ML005831',
  program: 'M.Tech. Artificial Intelligence & Machine Learning (WILP)',
  department: 'Department of Computer Science & Information Systems (CSIS)',
  campus: 'BITS Pilani, Hyderabad Campus (WILP Division)',
  semester: 'First Semester 2026–27 (Aug – Dec 2026)',
  declarationDate: '30 December 2026',
  declarationTime: '11:00 AM IST',
  transcriptRefNo: 'BITS/COE/WILP/HYD/2026-27/SEM1-005831',
  academicStanding: 'AC — Allowed to Continue',
  resultStatus: 'CLEARED',
  accumulatedUnits: 17,
  unitsForCgpa: 17,
  classRank: 1,
  totalStudents: 45,
  totalUnitsEarned: 17,
  cumulativeUnits: 17,
  totalGradePointsWeighted: 170,
  sgpa: '10.00',
  cgpa: '10.00',
  totalExam70Obtained: 276.5,
  totalExam70Max: 280,
  totalPractical30Obtained: 119.5,
  totalPractical30Max: 120,
  totalMarksObtained: 396.0,
  totalMaxMarks: 400.0,
  overallPercentage: 99.0,
  signedBy: 'Dr. M. S. Radhakrishnan, Controller of Examinations, BITS Pilani',
  subjectScores: [
    {
      code: 'AIML ZC416',
      erpCode: 'BITS F112',
      name: 'Mathematical Foundations for Machine Learning',
      units: 4,
      exam70: 69.0,
      practical30: 30.0,
      obtained: 99.0,
      maxMarks: 100,
      grade: 'A',
      gradePoint: 10,
      weightedPoints: 40,
      classAvg: 74.8,
      highest: 99.0,
      remarks: 'Linear algebra, SVD & constrained convex optimization mastery.'
    },
    {
      code: 'AIML ZC418',
      erpCode: 'BITS F111',
      name: 'Introduction to Statistical Methods',
      units: 4,
      exam70: 68.5,
      practical30: 30.0,
      obtained: 98.5,
      maxMarks: 100,
      grade: 'A',
      gradePoint: 10,
      weightedPoints: 40,
      classAvg: 72.9,
      highest: 98.5,
      remarks: 'MLE, hypothesis testing, ANOVA & regression estimation accuracy.'
    },
    {
      code: 'AIML ZG565',
      erpCode: 'BITS F113',
      name: 'Machine Learning',
      units: 4,
      exam70: 69.5,
      practical30: 30.0,
      obtained: 99.5,
      maxMarks: 100,
      grade: 'A',
      gradePoint: 10,
      weightedPoints: 40,
      classAvg: 76.4,
      highest: 99.5,
      remarks: 'Ensemble learning, SVMs & PINN practical capstone excellence.'
    },
    {
      code: 'AIML ZG557',
      erpCode: 'BITS F114',
      name: 'Artificial and Computational Intelligence',
      units: 5,
      exam70: 69.5,
      practical30: 29.5,
      obtained: 99.0,
      maxMarks: 100,
      grade: 'A',
      gradePoint: 10,
      weightedPoints: 50,
      classAvg: 75.5,
      highest: 99.0,
      remarks: 'Heuristic search, resolution logic & Markov decision modeling.'
    }
  ]
};

/**
 * Generated 45-Student Cohort Merit List for MST/Cohort Ranking Tab
 */
export const cohortSem1FinalRankings = (() => {
  const mst1Map = new Map(cohortMst1Rankings.map((s) => [s.roll, s]));
  const assgMap = new Map(cohortAssignmentRankings.map((s) => [s.roll, s]));

  const rawRows = cohortMst2Rankings.map((m2, idx) => {
    if (m2.isCurrentUser || m2.roll === '2026ML005831') {
      return {
        roll: m2.roll,
        name: m2.name,
        isCurrentUser: true,
        f112: 99.0,
        f111: 98.5,
        f113: 99.5,
        f114: 99.0,
        exam70Total: 276.5,
        practical30Total: 119.5,
        total: 396.0,
        percentage: 99.0,
        sgpa: 10.0,
        cgpa: 10.0,
        units: 17,
        grade: 'A',
        badge: 'Excellent • Cleared',
        standing: 'Good Standing'
      };
    }

    const m1 = mst1Map.get(m2.roll) || m2;
    const assg = assgMap.get(m2.roll);
    const assgRatio = assg ? assg.avgScore / 100 : (m2.percentage / 100) * 0.94;

    const toSubjectOutOf100 = (s1, s2, offset) => {
      const basePct = ((s1 + s2) / 80) * 100;
      const exam70 = Math.min(67.5, Math.max(36.0, (basePct / 100) * 69.0 + offset * 0.5));
      const practical30 = Math.min(29.0, Math.max(17.0, assgRatio * 29.0 + offset * 0.25));
      return Math.round((exam70 + practical30) * 10) / 10;
    };

    const seedOffset = ((idx % 5) - 2) * 0.6;
    const f112 = toSubjectOutOf100(m1.f112, m2.f112, seedOffset);
    const f111 = toSubjectOutOf100(m1.f111, m2.f111, -seedOffset * 0.5);
    const f113 = toSubjectOutOf100(m1.f113, m2.f113, seedOffset * 0.8 + 0.5);
    const f114 = toSubjectOutOf100(m1.f114, m2.f114, 0.3);

    const total = Math.round((f112 + f111 + f113 + f114) * 10) / 10;
    const percentage = Math.round((total / 4) * 100) / 100;

    const g112 = computeBitsGradeFromPercentage(f112);
    const g111 = computeBitsGradeFromPercentage(f111);
    const g113 = computeBitsGradeFromPercentage(f113);
    const g114 = computeBitsGradeFromPercentage(f114);
    const overallGrade = computeBitsGradeFromPercentage(percentage);

    const sgpa =
      Math.round(
        ((4 * g112.gradePoint + 4 * g111.gradePoint + 4 * g113.gradePoint + 5 * g114.gradePoint) / 17) *
          100
      ) / 100;

    return {
      roll: m2.roll,
      name: m2.name,
      isCurrentUser: false,
      f112,
      f111,
      f113,
      f114,
      total,
      percentage,
      sgpa,
      cgpa: sgpa,
      units: 17,
      grade: overallGrade.grade,
      badge: `${overallGrade.standing} • Cleared`,
      standing: 'Good Standing'
    };
  });

  rawRows.sort((a, b) => {
    if (a.isCurrentUser) return -1;
    if (b.isCurrentUser) return 1;
    return b.total - a.total;
  });

  return rawRows.map((row, i) => ({
    ...row,
    rank: i + 1,
    percentile: Math.round(((rawRows.length - i) / rawRows.length) * 1000) / 10
  }));
})();

export const sem1FinalCohortStats = {
  totalStudents: cohortSem1FinalRankings.length,
  passRate: '100%',
  promotedCount: cohortSem1FinalRankings.length,
  highestTotal: 396.0,
  highestPercentage: 99.0,
  highestSgpa: '10.00',
  averagePercentage:
    Math.round(
      (cohortSem1FinalRankings.reduce((acc, r) => acc + r.percentage, 0) /
        cohortSem1FinalRankings.length) *
        100
    ) / 100,
  aGradeCount: cohortSem1FinalRankings.filter((r) => r.grade === 'A').length,
  aMinusCount: cohortSem1FinalRankings.filter((r) => r.grade === 'A-').length,
  bGradeCount: cohortSem1FinalRankings.filter((r) => r.grade === 'B' || r.grade === 'B-').length
};

/**
 * First Semester Practical Capstone Project Grade Statement (Separate Scorecard)
 * Course: BITS F113-PR — Enterprise Predictive Maintenance & Industrial Asset Prognostics
 * Total: 99.5 / 100.0 • Grade: A++ • 4 Evaluation Categories (25 + 25 + 24.5 + 25)
 * Releases strictly at 30 Dec 2026, 11:00 AM IST alongside End-Semester Result.
 */
export const rohanSem1PracticalProjectGrade = {
  studentName: 'Rohan Kumar Chaudhry',
  rollNumber: '2026ML005831',
  program: 'M.Tech. Artificial Intelligence & Machine Learning (WILP)',
  department: 'Department of Computer Science & Information Systems (CSIS)',
  campus: 'BITS Pilani, Hyderabad Campus (WILP Division)',
  semester: 'First Semester 2026–27 (Aug – Dec 2026)',
  courseCode: 'BITS F113-PR',
  courseTitle: 'Semester Practical Project — Advanced Machine Learning Capstone',
  projectTitle:
    'Enterprise Predictive Maintenance & Industrial Asset Prognostics using Physics-Informed Neural Networks (PINNs) and Temporal Graph Transformers',
  repositoryLink: 'github.com/rohan-chaudhry/lnt-pinn-turbomachinery-phm',
  submissionDate: '14 December 2026',
  declarationDate: '30 December 2026',
  declarationTime: '11:00 AM IST',
  statementRefNo: 'BITS/COE/WILP/HYD/2026-27/PRJ-005831',
  evaluators: 'Dr. K. Patel & Prof. S. Das (CSIS Practical Examination Board)',
  totalMarksObtained: 99.5,
  totalMaxMarks: 100.0,
  overallPercentage: 99.5,
  grade: 'A++',
  qualitativeStanding: 'Exemplary Distinction',
  gradePoint: 10,
  reportStatus: 'AC — Allowed to Continue',
  signedBy: 'Dr. M. S. Radhakrishnan, Controller of Examinations, BITS Pilani',
  categories: [
    {
      id: 'cat-1',
      category: '1. Problem Formulation, Mathematical Rigor & PINN Architecture',
      description:
        'Navier-Cauchy elastodynamic PDE loss coupling, dual Lagrangian monotonicity constraints & GATv2 spatio-temporal Transformer modeling.',
      maxMarks: 25.0,
      obtainedMarks: 25.0,
      grade: 'A++',
      remarks: 'Flawless PDE-constrained optimization and novel neural architecture.'
    },
    {
      id: 'cat-2',
      category: '2. Live Implementation, Code Quality & Edge Deployment',
      description:
        'End-to-end reproducible PyTorch pipeline, repository verification, ONNX FP16 quantization (12.4ms latency) & Dockerized inference microservice.',
      maxMarks: 25.0,
      obtainedMarks: 25.0,
      grade: 'A++',
      remarks: 'Production-grade repository and verified sub-15ms edge inference.'
    },
    {
      id: 'cat-3',
      category: '3. Technical Project Report & Experimental Ablation Study',
      description:
        'Structured IEEE-format project documentation, 5-fold CV benchmarking against LSTM/GBDT/Transformer baselines (99.2% Acc, 0.994 AUC).',
      maxMarks: 25.0,
      obtainedMarks: 24.5,
      grade: 'A++',
      remarks: 'Exhaustive benchmarking and ablation tables; 0.5 deducted on appendix formatting.'
    },
    {
      id: 'cat-4',
      category: '4. Oral Viva-Voce Defense & Presentation Walkthrough',
      description:
        'Technical presentation clarity, real-time Q&A defense on generalization bounds, sensor noise robustness, and deployment scalability.',
      maxMarks: 25.0,
      obtainedMarks: 25.0,
      grade: 'A++',
      remarks: 'Commanding conceptual clarity and instant analytical derivations in viva.'
    }
  ]
};
