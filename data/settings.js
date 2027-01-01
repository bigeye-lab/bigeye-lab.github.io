// Dates may use YYYY, YYYY-MM, or YYYY-MM-DD. Use public announcement dates for ordering.
window.SITE = { featuredCount: 5, repository: "https://github.com/bigeye-lab/bigeye-lab.github.io", visitorOrigin: "https://bigeye-lab.github.io" };

// Local copies of institution marks keep the homepage independent of external image hosts.
window.PARTNERS = [
  {mark: "baai.png", name: ["北京智源人工智能研究院", "Beijing Academy of Artificial Intelligence"], url: "https://www.baai.ac.cn/"},
  {mark: "bigai.png", name: ["北京通用人工智能研究院", "Beijing Institute for General Artificial Intelligence"], url: "https://www.bigai.ai/"},
  {mark: "shlab.png", name: ["上海人工智能实验室", "Shanghai Artificial Intelligence Laboratory"], url: "https://www.shlab.org.cn/"},
  {mark: "iiis.png", name: ["清华大学交叉信息研究院", "Institute for Interdisciplinary Information Sciences, Tsinghua University"], url: "https://iiis.tsinghua.edu.cn/"},
  {mark: "collegeai.png", name: ["清华大学人工智能学院", "College of AI, Tsinghua University"], url: "https://collegeai.tsinghua.edu.cn/"},
  {mark: "sic.png", name: ["清华大学集成电路学院", "School of Integrated Circuits, Tsinghua University"], url: "https://www.sic.tsinghua.edu.cn/"},
  {mark: "riken.svg", name: ["日本理化学研究所", "RIKEN"], url: "https://www.riken.jp/"},
  {mark: "slai.png", name: ["深圳河套学院", "Shenzhen Loop Area Institute"], url: "https://www.slai.edu.cn/"},
  {mark: "bza.png", name: ["北京中关村学院", "Zhongguancun Academy"], url: "https://www.bza.edu.cn/"},
  {mark: "pcl.png?v=2", name: ["鹏城实验室", "Pengcheng Laboratory"], url: "https://www.pcl.ac.cn/"}
];

window.MILESTONES = [
  {
    year: "1992", title: ["张长水留校任教", "Zhang joins the faculty"],
    detail: ["7 月获清华大学博士学位，\n同月留校，在自动化系任讲师。", "After his doctorate in July,\nZhang joined as a lecturer."],
    url: "https://bigeye.au.tsinghua.edu.cn/Introduction.html"
  },
  {
    year: "1996", title: ["第一篇硕士论文", "First master’s thesis"],
    detail: ["宋扬、贾玮在张长水指导下，\n研究人脸图像压缩与人脸检测。", "Yang Song and Wei Jia studied\nface compression and detection."],
    url: "https://newetds.lib.tsinghua.edu.cn/qh/paper/summary?dbCode=ETDQH&sysId=191006"
  },
  {
    year: "2011", title: ["第一篇全国优秀博士论文", "First national excellent doctoral dissertation"],
    detail: ["张长水指导的博士生王飞，\n以图上半监督学习研究获奖。", "Fei Wang won for his work on\nsemi-supervised graph learning."],
    url: "https://www.tsinghua.org.cn/info/1012/3078.htm"
  },
  {
    year: "2018", title: ["张长水当选 IEEE Fellow", "Changshui Zhang elected IEEE Fellow"],
    detail: ["张长水因在信号处理中应用\n半监督学习而当选 IEEE 会士。", "Zhang applied semi-supervised\nlearning to signal processing."],
    url: "https://www.rd.tsinghua.edu.cn/info/1054/1497.htm"
  },
  {
    year: "2026", title: ["大眼睛（深圳）实验室成立", "BIGEYE (Shenzhen) Laboratory established"],
    detail: ["崔森任清华大学助理教授、\n智源学者，负责深圳实验室。", "Sen Cui, assistant professor and\nBAAI Scholar; leads Shenzhen lab."]
  }
];

// News paragraphs support links in the form [label](URL).
window.NEWS = [{
  id: "etherwm-worldoracle",
  title: "EtherWM 登顶 WorldOracle 双榜",
  en: "EtherWM tops both WorldOracle leaderboards",
  date: "2026-12-17",
  featured: true,
  figure: "https://raw.githubusercontent.com/EtherWM/EtherWM.github.io/main/assets/figures/oracle.webp",
  figureAlt: "EtherWM 在 WorldOracle-Core 和 WorldOracle-Long 榜单上的成绩",
  figureAltEn: "EtherWM scores on WorldOracle-Core and WorldOracle-Long",
  summary: "EtherWM 在 AgiBot G2 单视角评测中，以 81.79 和 74.40 分分别登顶 WorldOracle-Core 和 WorldOracle-Long 榜单。",
  summaryEn: "EtherWM ranked first on the AgiBot G2 single-view WorldOracle-Core (81.79) and WorldOracle-Long (74.40) leaderboards.",
  paragraphs: [
    [
      "2026 年 12 月 17 日，EtherWM 在 WorldOracle 的 AgiBot G2 单视角评测中取得双榜第一：WorldOracle-Core 81.79 分，WorldOracle-Long 74.40 分。",
      "On December 17, 2026, EtherWM ranked first on both WorldOracle single-view leaderboards for AgiBot G2: 81.79 on Core and 74.40 on Long."
    ],
    [
      "[论文](https://arxiv.org/abs/2612.26939) · [项目主页](https://etherwm.github.io/)",
      "[Paper](https://arxiv.org/abs/2612.26939) · [Project page](https://etherwm.github.io/)"
    ]
  ]
}, {
  id: "aaai-2027",
  title: "实验室两项研究工作被 AAAI 2027 接收",
  en: "Two BIGEYE research works accepted by AAAI 2027",
  date: "2026-12",
  summary: "ElasticTTT 与 I-HWM 被 AAAI 2027 接收。",
  summaryEn: "ElasticTTT and I-HWM have been accepted by AAAI 2027.",
  paragraphs: [
    [
      "2026 年 12 月，实验室两项研究工作被 AAAI 2027 接收。",
      "In December 2026, two BIGEYE research works were accepted by AAAI 2027."
    ],
    [
      "我们的工作 [ElasticTTT: Prior-Preserving Test-Time Tuning for Video Editing](#/papers/elasticttt) 被 AAAI 2027 接收。",
      "Our work [ElasticTTT: Prior-Preserving Test-Time Tuning for Video Editing](#/papers/elasticttt) has been accepted by AAAI 2027."
    ],
    [
      "我们的工作 I-HWM: Identifiable Phase Space for Hamiltonian World Models 被 AAAI 2027 接收。",
      "Our work I-HWM: Identifiable Phase Space for Hamiltonian World Models has been accepted by AAAI 2027."
    ]
  ]
}, {
  id: "iclr-2027",
  title: "实验室四项研究工作被 ICLR 2027 接收",
  en: "Four BIGEYE research works accepted by ICLR 2027",
  date: "2026-12",
  summary: "RoboCoach、Unifying Distributional Training for One-Step Visual Generation、StateCommit 与 HamiFormer 被 ICLR 2027 接收。",
  summaryEn: "RoboCoach, Unifying Distributional Training for One-Step Visual Generation, StateCommit and HamiFormer have been accepted by ICLR 2027.",
  paragraphs: [
    [
      "2026 年 12 月，实验室四项研究工作被 ICLR 2027 接收。",
      "In December 2026, four BIGEYE research works were accepted by ICLR 2027."
    ],
    [
      "我们的工作 [RoboCoach: World Models as Active Coaches for Compositional Robot Skills](#/papers/robocoach) 被 ICLR 2027 接收。",
      "Our work [RoboCoach: World Models as Active Coaches for Compositional Robot Skills](#/papers/robocoach) has been accepted by ICLR 2027."
    ],
    [
      "我们的工作 Unifying Distributional Training for One-Step Visual Generation 被 ICLR 2027 接收。",
      "Our work Unifying Distributional Training for One-Step Visual Generation has been accepted by ICLR 2027."
    ],
    [
      "我们的工作 Retaining History Is Not Maintaining State: StateCommit for Persistent World Models 被 ICLR 2027 接收。",
      "Our work Retaining History Is Not Maintaining State: StateCommit for Persistent World Models has been accepted by ICLR 2027."
    ],
    [
      "我们的工作 [HamiFormer: Dual-Expert Diffusion Fields with Affine Symplectic Maps](#/papers/hamiformer) 被 ICLR 2027 接收。",
      "Our work [HamiFormer: Dual-Expert Diffusion Fields with Affine Symplectic Maps](#/papers/hamiformer) has been accepted by ICLR 2027."
    ]
  ]
}];
