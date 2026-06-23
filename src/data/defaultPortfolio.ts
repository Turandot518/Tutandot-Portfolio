import { PortfolioData } from "../types";

export const DEFAULT_PORTFOLIO: PortfolioData = {
  about: {
    name: "涂兰朵",
    englishName: "Turandot",
    title: "ART & TECHNOLOGY",
    subtitle: "艺术与科技 · 数字媒介突变",
    avatar: "/assets/avatar_default.jpg",
    bio: "涂兰朵（Turandot）深植于艺术与科技 (Art & Technology) 交叉领域，致力于打破人、媒介、生态系统与硬壳硬件之间的主客体界限。擅长利用生物传感、软硬件协议、以及高度异质的生成式算法，创造具备肉体温度与数字质感的实验空间。",
    manifestos: [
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
    ],
    modules: [
      {
        id: "MODULE_01",
        title: "Mycelium & Bio-Sensing",
        description: "利用真菌、脑电波、皮肤电阻等有机非人信号调制代码运行。反思人类世背景下的技术生态，用生物电压为数字视觉注入随机、力度的生命节律。"
      },
      {
        id: "MODULE_02",
        title: "Analog & WebGL Mesh",
        description: "研究模拟信号与底层计算机图形着色器（Fragment Shaders）的物质性摩擦。让互联网噪点、光纤丢包转化为震撼、流动的液态金属与粗粝极端的字体表现。"
      },
      {
        id: "MODULE_03",
        title: "Critical Art-Tech",
        description: "不仅仅是技术展示，更是批判性的实验艺术媒介。审视人工智能、网络监控与意识商品化对当代个体心智的规训。"
      }
    ]
  },
  resume: {
    education: [
      {
        id: "edu-njtech",
        school: "南京工业大学艺术设计学院",
        schoolEn: "School of Art and Design, Nanjing Tech University",
        major: "艺术与科技专业",
        majorEn: "Art and Technology Major",
        degree: "24级",
        degreeEn: "Grade 24 / Sophomore",
        years: "2024 - 至今",
        details: "在校主修数字媒介艺术、新媒体交互、物理计算与思辨设计。保持强烈的跨界实操热情，探究物理介质与人机交互在装置、空间、屏幕等深度场景的落地融合。"
      }
    ],
    work: [
      {
        id: "work-lab-njtech",
        company: "南京工业大学艺术设计学院 · 新媒体展示实验室",
        companyEn: "New Media Exhibition Lab, School of Art & Design",
        role: "联合硬件协助 / 交互主导创作者",
        roleEn: "Co-Hardware Assistant & Interaction Architect",
        years: "2024 - 至今",
        points: [
          "主导实验室内交互传感装置与多屏交互协议的软硬件联调部署，负责多套TouchDesigner展示环境的搭建。",
          "协同推进学院多媒体汇报展览，开发基于Arduino的环境光电反射装置、脑电微控制器波形捕获。"
        ],
        pointsEn: [
          "Led internal multi-screen UI interactive nodes design, managing sensor telemetry configurations with TouchDesigner pipeline assets.",
          "Nurtured ambient reflection art installation platforms based on custom micro-controller arrays."
        ]
      },
      {
        id: "work-club-njtech",
        company: "南京工业大学 · 艺术与科技研习会 (Art-Tech Club)",
        companyEn: "Nanjing Tech University Art & Tech Speculative Club",
        role: "创意程序员 (Creative Coder)",
        roleEn: "Speculative Creative Coder",
        years: "2024 - 2025",
        points: [
          "组织策划多场面向学院同学的交互物理传感（Arduino & Teensy）工作坊，普及Max/MSP声学调频基础知识。",
          "主导重构研习会官方跨媒介交互展位，使用ESP32设计基于光敏阻抗和红外热成像的互动展示墙。"
        ],
        pointsEn: [
          "Managed campus creative hardware hackathons and organized basic sound synthesis and workshops.",
          "Programmed real-time heat mapping layouts for student interactive projection spaces."
        ]
      }
    ],
    skills: [
      { id: "s-1", name: "TouchDesigner & Real-time Visuals", category: "Interactive // 实时视觉生成", level: 90 },
      { id: "s-2", name: "Arduino & ESP32 Microcontrollers", category: "Hardware // 物理计算与连通", level: 85 },
      { id: "s-3", name: "Blender & Rhino 3D Modeling", category: "Graphics // 三维空间与仿真", level: 80 },
      { id: "s-4", name: "Adobe Creative Suite (PS/PR/AE)", category: "Aesthetic // 视觉艺术与剪辑", level: 90 },
      { id: "s-5", name: "Figma & UIUX Interface Systems", category: "Design // 原型交互设计", level: 85 }
    ],
    awards: [
      {
        id: "award-1",
        title: "全国高校数字艺术设计大赛（NCDA）一等奖",
        titleEn: "National College Digital Art Design Exhibition (NCDA) First Prize",
        year: "2025",
        details: "凭借沉浸式数字艺术与思辨硬件交互空间装置荣获全国一等奖、省特等奖，展现优异的创意交互系统集成水准。"
      },
      {
        id: "award-2",
        title: "米兰设计周暨全国高校设计学科优秀作品展二等奖",
        titleEn: "Milan Design Week China Exhibition Second Prize",
        year: "2025",
        details: "参展作品通过极富酸气质感的液态金属与智能算法生成式美学，探讨非人类尺度感知，荣获二级卓越表彰。"
      },
      {
        id: "award-3",
        title: "南京工业大学优秀学业一等奖学金及科艺实践先锋",
        titleEn: "Nanjing Tech University Academic Scholarship & Art-Tech Pioneer Award",
        year: "2024 - 2025",
        details: "致力于科艺研究与优异的班级学业成就，荣获校级综合奖项及学院学术双料标兵表彰。"
      }
    ]
  },
  projects: [
    {
      id: "liminal-resonance",
      title: "《阈限共振》",
      englishTitle: "Liminal Resonance",
      type: "脑电艺术 / 交互式投影 / 生成艺术",
      category: "交互设计",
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
      image: "assets/images/holographic_eye_tech_1781510654958.jpg",
      bgColor: "from-[#080210] to-[#040008]",
      neonColor: "text-acid-green border-acid-green/40 shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:shadow-[0_0_25px_rgba(57,255,20,0.6)]",
      elements: [
        {
          id: "el-resonance-img1",
          type: "image",
          contentCn: "装置现场近景：高灵敏脑电极感应器在霓虹灯下散发荧光。",
          contentEn: "Detailed context of high-sensitivity brainwave electrode scanning receivers glowing in fluorescent arrays.",
          imageSrc: "assets/images/holographic_eye_tech_1781510654958.jpg",
          layout: "centered"
        },
        {
          id: "el-resonance-txt1",
          type: "text",
          contentCn: "该装置探讨了认知控制与偶发性变异之间的张力。当参与者进入冥想状态，流体着色器会从刺眼的酸性绿过渡为深邃的晶核蓝，波形也趋向平缓。这形成了观者内部生理景观与外部建筑空间的双向耦合。",
          contentEn: "This installation interrogates constraints between conscious control and raw mutation. When users enter static meditation, the shaders adjust from acidic green spikes to high-contrast deep sapphire waves, creating bi-directional mental and physical loops.",
          layout: "full"
        }
      ]
    },
    {
      id: "bioluminescent-mimicry",
      title: "《机体拟态》",
      englishTitle: "Bioluminescent Mimicry",
      type: "生物艺术 / 软硬件交互 / 人工生命",
      category: "空间设计",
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
      image: "assets/images/acid_cyber_plant_1781510666933.jpg",
      bgColor: "from-[#00040a] to-[#010105]",
      neonColor: "text-neon-pink border-neon-pink/40 shadow-[0_0_15px_rgba(255,0,127,0.3)] hover:shadow-[0_0_25px_rgba(255,0,127,0.6)]",
      elements: [
        {
          id: "el-mimicry-img-1",
          type: "image",
          contentCn: "真菌培育生态模块特写。",
          contentEn: "Close up details of custom micro-volt biological mushroom nodes.",
          imageSrc: "assets/images/acid_cyber_plant_1781510666933.jpg",
          layout: "half"
        }
      ]
    },
    {
      id: "entropy-mapping",
      title: "《熵之映射》",
      englishTitle: "Entropy Mapping",
      type: "网络社会学 / 数据雕塑 / 实时噪声",
      category: "平面设计",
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
      image: "assets/images/acid_chrome_fluid_1_1781510643459.jpg",
      bgColor: "from-[#030908] to-[#010202]",
      neonColor: "text-neon-blue border-neon-blue/40 shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.6)]",
      elements: []
    }
  ],
  contact: {
    email: "turandot518@gmail.com",
    phone: "+86 188-5180-2026",
    wechat: "turandot518",
    github: "turandot518",
    instagram: "turandot_critical"
  }
};
