import { Project } from "../types";

export const CUSTOM_PROJECTS: Project[] = [
  {
    id: "liminal-resonance",
    title: "《阈限共振》",
    englishTitle: "Liminal Resonance",
    type: "脑电艺术 / 交互式投影 / 生成艺术",
    year: "2025",
    description: "一件通过脑电（EEG）信号直接驱动的沉浸式声光交互装置。观众佩戴脑电波感应设备，其实时的脑波谱频数据，经由自定义WebGL/MaxMSP转换算法，直接变异周围的霓虹流体网格与空间次低音，将不可见的潜意识活动物化为先锋感官场域。",
    englishDescription: "An immersive audio-visual interactive installation driven strictly by real-time EEG brainwave telemetry. Spectators wear a brainwave scanning headset whose raw spectral metrics deform webGL shader fluid grids and spatial infra-sub frequencies, materializing unconscious neural actions directly.",
    techStack: [
      "OpenBCI EEG Hardware",
      "WebGL Shader Fragment",
      "Fourier Transform (FFT)",
      "Max/MSP Audio Synthesis"
    ],
    concept: "数字化肉体主权：我们如何将不可捉摸的、流动的意念，规导并坍缩为可视、可听的技术共振形态？在这个作品里，大脑不仅是感知器官，它是生成新媒介美学的第一动力。",
    englishConcept: "Digital Corporeality: How do we collapse elusive somatic intent into visible, acoustic technoid resonances? Here, the brain acts not merely as a sensory organ, but as the generative trigger of critical digital aesthetics.",
    image: "/src/assets/images/holographic_eye_tech_1781510654958.jpg",
    bgColor: "from-[#080210] to-[#040008]",
    neonColor: "text-acid-green border-acid-green/40 shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:shadow-[0_0_25px_rgba(57,255,20,0.6)]"
  },
  {
    id: "bioluminescent-mimicry",
    title: "《机体拟态》",
    englishTitle: "Bioluminescent Mimicry",
    type: "生物艺术 / 软硬件交互 / 人工生命",
    year: "2026",
    description: "利用真菌（Mycelium）神经网络的弱电信号调制的生态数字艺术。真菌在培养皿中的生长阻抗与对环境刺激的生物电压，被Arduino微控制器实时捕获，并映射至一个以激光投影悬浮于空中的数字拟生荧光体，探索机体信号在非人维度上的延伸。",
    englishDescription: "An ecological digital art piece modulated by micro-voltage signals gathered from living Mycelium neural pathways. Growth impedances and biological bio-voltage fluctuations are captured in real-time, morphing a laser-projected hologram of anomalous organic architecture.",
    techStack: [
      "Mycelial Electrodes",
      "Arduino Micro-controllers",
      "TouchDesigner Generators",
      "Digital Holography"
    ],
    concept: "非人意志的自述：技术是否可以成为转译非人类智能与人类直觉的桥梁。去中心化的真菌之网，通过电压斑驳变异出属于非人主体性的数字痕迹。",
    englishConcept: "Decentered Non-Human Manifest: Technology as an interface translating alien botanical neurality to human synapses. Decentered mycelium matrices construct an algorithmic topography expressing post-human aesthetics.",
    image: "/src/assets/images/acid_cyber_plant_1781510666933.jpg",
    bgColor: "from-[#00040a] to-[#010105]",
    neonColor: "text-neon-pink border-neon-pink/40 shadow-[0_0_15px_rgba(255,0,127,0.3)] hover:shadow-[0_0_25px_rgba(255,0,127,0.6)]"
  },
  {
    id: "entropy-mapping",
    title: "《熵之映射》",
    englishTitle: "Entropy Mapping",
    type: "网络社会学 / 数据雕塑 / 实时噪声",
    year: "2024",
    description: "该作品把全球互联网海底光缆由于环境震动与网络拥堵产生的丢包率、噪声、和抖动数据序列，转换为流动的液态金属文字雕塑与粗粝的工业排版。字体的拉伸与扭曲程度伴随全球信息流量的紊乱，形成反映当代信息地缘政治的虚拟纪念碑。",
    englishDescription: "A virtual spatial monument morphing global submarine network packet loss, latency jitter, and electromagnetic noises into a high-contrast liquid metal typographical structure on a reactive Web3D grid.",
    techStack: [
      "Submarine Cable API",
      "Three.js Chrome Shaders",
      "WebSocket Real-time Feed",
      "Industrial Font Glitchers"
    ],
    concept: "信息基础设施的幽灵：互联网并非纯粹抽象，它有其物质性。数据包在物理海缆中的丢失和摩擦，成为了全球信息网格上自发生成的粗粝艺术乐章。",
    englishConcept: "The Ghost in the Pipe: The internet is not purely weightless; it has rigorous material friction. Package losses and tectonic vibrations transform into standard raw industrial typographies detailing modern digital geopolitics.",
    image: "/src/assets/images/acid_chrome_fluid_1_1781510643459.jpg",
    bgColor: "from-[#030908] to-[#010202]",
    neonColor: "text-neon-blue border-neon-blue/40 shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.6)]"
  }
];

export const MANIFESTO_PARAGRAPHS = [
  {
    chinese: "艺术与科技的交叉点，不是简单的‘工具使用’。它是对数字主权、物质本源、与非人主体性的严苛拷问。",
    english: "The vector between Art & Technology is not merely tool utility. It is a critical inquiry into digital sovereignty, material origin, and post-human subjectivity."
  },
  {
    chinese: "在酸性美学的扭曲金属、先锋声响与不可预测的生化数据中，我们将隐藏于系统褶皱中的秩序进行激进的物质化。",
    english: "Within the warped metallic fluidics, neon feedback loops, and chaotic biochemical datasets of acid aesthetics, we seek immediate, radical externalization of systemic friction."
  },
  {
    chinese: "人机非对称性并不是一种限制，而是一场实验艺术极佳的异质性演出。在此，肉体、代码、和硅晶体互相坍缩。",
    english: "Human-machine asymmetry is not a bottleneck, but the ultimate catalyst for alien, high-fidelity experimental expression, where nodes, flesh, and silicon collapse mutually."
  }
];

export const ORACLE_PRESETS = {
  keywords: [
    "生化信号 (Bio-signals)", "脑机共识 (BCI Consensus)", "地电噪声 (Telluric Noise)", 
    "量子坍缩 (Quantum Collapse)", "液态水银 (Liquid Chrome)", "异质生态 (Alien Ecologies)", 
    "失真脉冲 (Distorted Pulses)", "暗物质映射 (Dark-matter Topology)", "算法突变 (Algorithmic Mutants)",
    "数据拟真 (Data Hyper-reality)", "后人本主义 (Post-Humanist)", "电磁幽灵 (EMF Specters)"
  ],
  themes: [
    "赛博格拟态 (Cyborg Mimicry)",
    "临界生态混沌 (Critical Ecological Chaos)",
    "网络地缘噪声 (Infrastructural Network Noises)",
    "跨维度知觉放大 (Interdimensional Cognitive Amplification)"
  ]
};
