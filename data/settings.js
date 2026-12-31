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
    detail: ["崔森任清华大学助理教授、\n智源学者，负责深圳实验室。", "Sen Cui, assistant professor and\nBAAI Scholar; leads Shenzhen lab."],
    url: "#/news/website-renewal"
  }
];

// News paragraphs support links in the form [label](URL).
window.NEWS = [{
  id: "website-renewal",
  title: "大眼睛实验室主页改版",
  en: "The BIGEYE website has been redesigned",
  date: "2026-11-27",
  summary: "实验室主页改版，旧站继续开放。",
  summaryEn: "The redesigned lab website is ready. The original site remains available.",
  author: ["刘翔", "Xiang Liu"],
  reviewersPending: ["崔森、张长水", "Sen Cui and Changshui Zhang"],
  paragraphs: [
    [
      "11 月 27 日，清华大学大眼睛实验室新版主页发布。网站更新了师生名录和论文目录，并收录了历年学术交流与集体活动的照片。早期项目资料仍可在[实验室旧主页](https://bigeye.au.tsinghua.edu.cn/index.html)查阅。",
      "Tsinghua University’s BIGEYE Laboratory released its redesigned website on 27 November. The site includes updated directories of people and publications, along with photographs from workshops and lab gatherings. The [original website](https://bigeye.au.tsinghua.edu.cn/index.html) remains available for records of earlier projects."
    ],
    [
      "大眼睛实验室隶属于[清华大学自动化系信息处理研究所](https://www.au.tsinghua.edu.cn/info/1013/1010.htm)，早年是智能技术与系统国家重点实验室在自动化系的组成部分。1992 年，张长水在清华大学获得博士学位后留校任教。1996 年，宋扬和贾玮在他指导下完成硕士论文，分别研究人脸图像压缩和人脸检测与定位。",
      "BIGEYE is part of the [Institute of Information Processing in Tsinghua’s Department of Automation](https://www.au.tsinghua.edu.cn/info/1013/1010.htm). In its early years, the lab belonged to the department’s branch of the State Key Laboratory of Intelligent Technology and Systems. Changshui Zhang joined the faculty after earning his doctorate at Tsinghua in 1992. In 1996, under his supervision, Yang Song studied face image compression and Wei Jia studied face detection and localization."
    ],
    [
      "此后，半监督学习逐渐成为实验室的研究方向之一，关注如何结合少量标注数据和大量未标注数据训练模型。2011 年，张长水指导王飞完成的《图上的半监督学习算法研究》入选全国优秀博士学位论文。张长水因将半监督学习方法用于信号处理而当选 [2018 年度 IEEE 会士](https://www.rd.tsinghua.edu.cn/info/1054/1497.htm)。近年来，团队也开展了小样本学习、因果学习与大模型推理研究。",
      "The lab later began studying semi-supervised learning, which uses a small set of labelled examples alongside a larger set of unlabelled data. In 2011, Fei Wang received a national doctoral dissertation award for his work on graph-based semi-supervised learning under Zhang’s supervision. Zhang was named an [IEEE Fellow in the Class of 2018](https://www.rd.tsinghua.edu.cn/info/1054/1497.htm) for contributions to semi-supervised learning in signal processing. Recent research also covers few-shot learning, causal learning and reasoning in large models."
    ],
    [
      "[崔森](https://sencui-thu.github.io/zh.html)于 2024 年在张长水指导下获得博士学位，随后以智源学者身份继续从事研究。2026 年，他受聘为清华大学助理教授，负责实验室在深圳的科研工作。深圳团队是大眼睛实验室的重要延伸，与北京团队共同开展世界模型和 AI for science 等前沿研究，一起逼近“智能究竟是什么”这一终极问题的答案。崔森也与清华大学交叉信息研究院、清华大学人工智能学院、北京智源人工智能研究院、北京通用人工智能研究院等机构的青年学者开展密切且实质性的科研合作。",
      "[Sen Cui](https://sencui-thu.github.io/) earned his doctorate under Zhang in 2024 and continued his research as a BAAI Scholar. In 2026, he joined Tsinghua University as an assistant professor and leads the lab’s work in Shenzhen. The Shenzhen team is an important extension of BIGEYE. Together with the Beijing team, it pursues frontier research in world models and AI for science, moving closer to answering the ultimate question of what intelligence is. Cui also maintains close and substantive research collaborations with early-career scholars at Tsinghua’s Institute for Interdisciplinary Information Sciences and College of AI, the Beijing Academy of Artificial Intelligence, and the Beijing Institute for General Artificial Intelligence."
    ],
    [
      "三十多年来，大眼睛实验室在一代代师生的接续奋斗中砥砺前行。衷心祝福每一位曾在这里学习、工作的校友，愿你们在各自的领域继续闪光；也欢迎新加入的师生，愿你们在这里锤炼本领、找到值得长期投入的问题。大眼睛实验室将带着这份积累与热爱，继续向前。",
      "For more than three decades, BIGEYE has moved forward through the sustained efforts of each generation of students and faculty. Our warmest wishes go to every alumnus who studied or worked here; may you continue to shine in your own fields. To those just joining us: may you sharpen your skills here and find questions worth pursuing for years to come. The lab will carry this accumulated experience and love of research forward."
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
