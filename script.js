const asset = (path) => path.startsWith("video/") ? `images/${path}` : path;
const localAsset = (path) => path;

const srcWinners = "https://src.acm.org/winners/2026";
const hawkeyeHonor = "First Place (Graduate Category), ACM MobiCom 2025 Student Research Competition";

const news = [
  {
    date: "2026.10",
    text: '<span class="news-new"><strong>New!</strong></span> Xinlei Chen was included in the <a href="https://www.sigs.tsinghua.edu.cn/2026/1014/c7626a293802/page.htm" target="_blank" rel="noreferrer"><strong>2026 Stanford/Elsevier World\'s Top 2% Scientists list</strong></a> in the <strong>Single-year Impact</strong> category (<a href="https://doi.org/10.17632/btchxktzyw.9" target="_blank" rel="noreferrer">Elsevier data release</a>).'
  },
  {
    date: "2026.09",
    text: '<span class="news-new"><strong>New!</strong></span> Two works (<a href="https://arxiv.org/abs/2605.15964" target="_blank" rel="noreferrer"><strong>WorldVLN</strong></a> &amp; <a href="https://arxiv.org/abs/2605.19506" target="_blank" rel="noreferrer"><strong>EventPrune</strong></a>) are accepted by <strong>NeurIPS 2026</strong>! Congrats to all coauthors!'
  },
  {
    date: "2026.09",
    text: '<span class="news-new"><strong>New!</strong></span> Team foxlord (<strong>Zhengli Zhang</strong> and <strong>Chi Liu</strong>) won <strong>3rd Place</strong> in the <strong>Spatial Reasoning Track</strong> of the <a href="https://www.codabench.org/competitions/16303/" target="_blank" rel="noreferrer"><strong>EBMV 2026 Challenge</strong></a> at the ECCV 2026 workshop!'
  },
  {
    date: "2026.09",
    text: '<span class="news-new"><strong>New!</strong></span> Xinlei Chen received the <a href="https://sensys.acm.org/2026/awards.html" target="_blank" rel="noreferrer"><strong>Outstanding Reviewer Award</strong></a> at <strong>ACM/IEEE SenSys 2026</strong>!'
  },
  {
    date: "2026.08",
    text: '<span class="news-new"><strong>New!</strong></span> Our lab member <strong>Nan Zhou</strong>\'s <a href="https://arxiv.org/abs/2512.03369" target="_blank" rel="noreferrer"><strong>FireSentry</strong></a> received the <a href="https://kdd2026.kdd.org/awards/" target="_blank" rel="noreferrer"><strong>Best Paper Runner-Up — Datasets and Benchmark Track</strong></a> at <strong>ACM KDD 2026</strong>! Congrats to Nan and all coauthors!'
  },
  {
    date: "2026.07",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://arxiv.org/abs/2512.21887" target="_blank" rel="noreferrer"><strong>Aerial World Model</strong></a> is accepted by <strong>ACM MM 2026</strong>! Congrats to Weichen, Peizhi, and all coauthors!'
  },
  {
    date: "2026.06",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://arxiv.org/abs/2604.07973" target="_blank" rel="noreferrer"><strong>Embodied-Navigation-Bench</strong></a> is accepted by <strong>ACM KDD 2026</strong> and selected for <strong>oral (Top 5% of all submissions)</strong>! Congrats to Baining, Ziyou, Jianjie, and all coauthors!'
  },
  {
    date: "2026.06",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://ieeexplore.ieee.org/document/11456773" target="_blank" rel="noreferrer"><strong>STeP-Diff</strong></a> is featured as a <strong>cover article</strong> in <strong>IEEE TKDE</strong> (Vol. 38, No. 6)! Congrats to Nan and all coauthors!'
  },
  {
    date: "2026.05",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://arxiv.org/abs/2605.03941" target="_blank" rel="noreferrer"><strong>iWorld-Bench</strong></a> is accepted by <strong>ICML 2026</strong>! Congrats to Jianjie, Yingshan, and Qin!'
  },
  {
    date: "2026.03",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://ieeexplore.ieee.org/document/11456773" target="_blank" rel="noreferrer"><strong>STeP-Diff</strong></a> is accepted by <strong>IEEE TKDE</strong>! Congrats to Nan!'
  },
  {
    date: "2026.03",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://arxiv.org/abs/2603.16671" target="_blank" rel="noreferrer"><strong>x<sup>2</sup>-Fusion</strong></a> is accepted by <strong>CVPR 2026</strong> as a <strong>Highlight</strong> paper! Congrats to Ruishan!'
  },
  {
    date: "2026.03",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://arxiv.org/abs/2507.15428" target="_blank" rel="noreferrer"><strong>EgoPrune</strong></a> is accepted by <strong>IEEE ICME 2026</strong>! Congrats to Jiaao, Kaiyuan, and all coauthors!'
  },
  {
    date: "2026.02",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://arxiv.org/abs/2511.16546" target="_blank" rel="noreferrer"><strong>Progressive Supernet Training</strong></a> is accepted by <strong>CVPR 2026</strong>! Congrats to Xiaoyue and all coauthors!'
  },
  {
    date: "2026.02",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://doi.org/10.1109/JIOT.2026.3651903" target="_blank" rel="noreferrer"><strong>QUIDS</strong></a> is accepted by <strong>IEEE IoT-J</strong>! Congrats to Nan!'
  },
  {
    date: "2026.01",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://arxiv.org/abs/2509.14787" target="_blank" rel="noreferrer"><strong>COMPASS</strong></a> is accepted by <strong>ICRA 2026</strong>! Congrats to Qixuan and all coauthors!'
  },
  {
    date: "2025.12",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://arxiv.org/abs/2503.22943" target="_blank" rel="noreferrer">Our <strong>survey</strong></a> on event camera based mobile embodied perception is accepted by <strong>ACM Computing Surveys</strong>! Congrats to Haoyang!'
  },
  {
    date: "2025.11",
    text: '<span class="news-new"><strong>New!</strong></span> Two works (<a href="https://arxiv.org/abs/2511.11025" target="_blank" rel="noreferrer"><strong>AirCopBench</strong></a> &amp; <a href="https://arxiv.org/abs/2505.12340v1" target="_blank" rel="noreferrer"><strong>DIMM</strong></a>) are accepted by <strong>AAAI 2026</strong>! Congrats to Jirong and Yuxuan!'
  },
  {
    date: "2025.11",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://arxiv.org/abs/2512.03369" target="_blank" rel="noreferrer"><strong>FireSentry</strong></a> is accepted by <strong>ACM KDD 2026</strong>! Congrats to Nan!'
  },
  {
    date: "2025.11",
    text: `<span class="news-new"><strong>New!</strong></span> <strong>Wenhua Ding</strong> earned first place in the graduate category of the <a href="${srcWinners}" target="_blank" rel="noreferrer">ACM MobiCom 2025 Student Research Competition</a> for <em>HawkEye</em>.`
  },
  {
    date: "2025.10",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://ieeexplore.ieee.org/abstract/document/11186147" target="_blank" rel="noreferrer"><strong>Aerial shepherds</strong></a> is accepted by <strong>IEEE TMC</strong>! Congrats to Haoyang!'
  },
  {
    date: "2025.09",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://arxiv.org/abs/2511.13100" target="_blank" rel="noreferrer"><strong>Count Every Rotation</strong></a> is accepted by <strong>ACM SenSys 2026</strong>! Congrats to Xuecheng and Jingao!'
  },
  {
    date: "2025.09",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://arxiv.org/abs/2505.22038" target="_blank" rel="noreferrer"><strong>Balanced Token Pruning</strong></a> is accepted by <strong>NeurIPS 2025</strong>! Congrats to Kaiyuan and Xiaoyue!'
  },
  {
    date: "2025.09",
    text: '<span class="news-new"><strong>New!</strong></span> Xinlei Chen was recognized in the <a href="https://www.sigs.tsinghua.edu.cn/en/2025/0928/c1303a285905/page.psp" target="_blank" rel="noreferrer"><strong>Stanford-Elsevier World\'s Top 2% Scientists lists</strong></a> from <strong>2022 through 2025</strong>!'
  },
  {
    date: "2025.07",
    text: '<span class="news-new"><strong>New!</strong></span> Three works (<a href="https://doi.org/10.1145/3746027.3758180" target="_blank" rel="noreferrer"><strong>AirScape</strong></a>, <a href="https://doi.org/10.1145/3746027.3755703" target="_blank" rel="noreferrer"><strong>Embodied-R</strong></a>, <a href="https://doi.org/10.1145/3746027.3758219" target="_blank" rel="noreferrer"><strong>Open3D-VQA</strong></a>) are accepted by <strong>ACM MM 2025</strong>! Congrats to Baining, Rongze, Mingyuan, Ziyou, Jianjie, Weichen, Zile, and Xin!'
  },
  {
    date: "2025.06",
    text: '<span class="news-new"><strong>New!</strong></span> <a href="https://arxiv.org/abs/2505.05307" target="_blank" rel="noreferrer"><strong>PRE-Mamba</strong></a> is accepted by <strong>ICCV 2025</strong>! Congrats to Ciyu and Ruishan!'
  },
  {
    date: "2025.05",
    text: 'Three works (<a href="https://arxiv.org/abs/2505.24331" target="_blank" rel="noreferrer"><strong>Context-Aware Sentiment Forecasting</strong></a>, <a href="https://arxiv.org/abs/2505.05622" target="_blank" rel="noreferrer"><strong>CityNavAgent</strong></a>, <a href="https://dl.acm.org/doi/10.1145/3715014.3722048" target="_blank" rel="noreferrer"><strong>Urbanvideo-Bench</strong></a>) are accepted by <strong>ACL 2025</strong>! Congrats to Fanhang, Baining, and Weichen!'
  },
  {
    date: "2025.04",
    text: 'Our research project won a <strong>Silver Prize</strong> at the <a href="https://www.inventions-geneva.ch/" target="_blank" rel="noreferrer"><strong>50th International Exhibition of Inventions Geneva</strong></a>!'
  },
  {
    date: "2025.04",
    text: '<a href="https://ieeexplore.ieee.org/abstract/document/10966246" target="_blank" rel="noreferrer"><strong>MR-COGraphs</strong></a> is accepted by <strong>IEEE RA-L</strong>! Congrats to Qiuyi and Zhaocheng!'
  },
  {
    date: "2025.04",
    text: '<a href="https://ieeexplore.ieee.org/document/10962560" target="_blank" rel="noreferrer"><strong>CatUA</strong></a> is accepted by <strong>IEEE TMC</strong>! Congrats to Nan, Yuxuan, and Haoyang!'
  },
  {
    date: "2025.04",
    text: '<a href="https://ieeexplore.ieee.org/iel8/7755/4358975/10944224.pdf" target="_blank" rel="noreferrer"><strong>SmartSpr</strong></a> is accepted by <strong>IEEE TMC</strong>! Congrats to Ji!'
  },
  {
    date: "2025.01",
    text: 'Our work <a href="https://dl.acm.org/doi/10.1145/3715014.3722048" target="_blank" rel="noreferrer"><strong>mmE-Loc</strong></a> is conditionally accepted by <strong>ACM SenSys 2025</strong>! Congrats to Haoyang!'
  },
  {
    date: "2024.11",
    text: 'I\'m honored to be invited as a <strong>Technical Program Committee Member</strong> for <strong>ACM SenSys 2025</strong>!'
  },
  {
    date: "2024.06",
    text: 'Our work <a href="https://ieeexplore.ieee.org/abstract/document/10605737" target="_blank" rel="noreferrer"><strong>DDL</strong></a> is accepted by <strong>IEEE JSTSP</strong>! Congrats to Xuecheng and Haoyang!'
  },
  {
    date: "2024.06",
    text: 'Our work <a href="https://dl.acm.org/doi/abs/10.1145/3636534.3690699" target="_blank" rel="noreferrer"><strong>AirTouch</strong></a> is accepted by <strong>ACM MobiCom 2024</strong>! Congrats to Chenyu and Ciyu!'
  },
  {
    date: "2024.05",
    text: 'Our work on estimating and modeling spontaneous mobility changes is accepted by <strong>Humanities and social sciences communications</strong>! Congrats to Baining!'
  },
  {
    date: "2024.04",
    text: 'Our work <a href="https://ieeexplore.ieee.org/document/10502270" target="_blank" rel="noreferrer"><strong>SOScheduler</strong></a> is accepted by <strong>IEEE IOT-J</strong>! Congrats to Xuecheng!'
  },
  {
    date: "2024.03",
    text: 'Our work <a href="https://dl.acm.org/doi/abs/10.1145/3643832.3661872" target="_blank" rel="noreferrer"><strong>MobiAir</strong></a> is accepted by <strong>ACM MobiSys 2024</strong>! (Acceptance ratio: 16.3%)! Congrats to Yuxuan and Haoyang!'
  },
  {
    date: "2023.12",
    text: '<strong>Three works</strong> (<a href="https://arxiv.org/html/2403.08815v1" target="_blank" rel="noreferrer"><strong>TransformLoc</strong></a>, <a href="https://ieeexplore.ieee.org/abstract/document/10621374" target="_blank" rel="noreferrer"><strong>QUEST</strong></a>, <a href="https://ieeexplore.ieee.org/document/10621142" target="_blank" rel="noreferrer"><strong>BlueKey</strong></a>) are accepted by <a href="https://infocom2024.ieee-infocom.org/" target="_blank" rel="noreferrer"><strong>IEEE INFOCOM 2024</strong></a>! (Acceptance rate: 19.5%)! Congrats to Haoyang, Zuxin, and Yawen!'
  }
];

const researchAreas = [
  {
    title: "AIoT and Cyber Physical Systems",
    text: "City-scale sensing, actuation, and computing systems for smart cities and industrial AIoT platforms."
  },
  {
    title: "Neuromorphic and Event-based Perception",
    text: "Event cameras, high-frequency sensing, robust perception, and mobile embodied perception."
  },
  {
    title: "Embodied and Multi-agent Intelligence",
    text: "Collaborative strategies for UAVs, robots, aerial navigation, spatial reasoning, and agent coordination."
  },
  {
    title: "Mobile Sensing and Wireless Networks",
    text: "Ubiquitous computing, mobile computing, smart sensing, wireless communication, and networked sensing."
  }
];

// Only preview clips around 10 MB or smaller should opt into full ahead-preloading.
const projectGroups = [
  {
    title: "Neuromorphic Perception",
    subtitle: "Event-driven perception for fast and challenging aerial scenarios.",
    items: [
      {
        title: "Drone Dynamics From Propeller Motion",
        venue: "ACM SenSys 2026",
        text: "A ground-based event camera <strong>reads differences in propeller speed to infer flight commands</strong> such as pitch, roll and yaw. In indoor tests, propeller-speed estimates had 0.23% mean relative error, with about 3 ms sensing latency.",
        link: "https://arxiv.org/abs/2511.13100",
        mediaType: "video",
        media: asset("video/基于高频视觉的无人机.mp4"),
        preloadAhead: true,
        poster: localAsset("images/project-video-cover-09.webp")
      },
      {
        title: "Long-range Drone Discovery",
        venue: "Project Video",
        text: "When a distant drone spans only a few pixels, EventRadar <strong>detects the repeating visual signal from its spinning propellers</strong>. Field tests reached a detection range of 1.5 km.",
        link: "https://zhouzt21.github.io/EventRadar-web/",
        linkLabel: "ACM SenSys 2026 Demo",
        mediaType: "video",
        media: asset("video/EventRadar_demo_video_11_11_muted.mp4"),
        poster: localAsset("images/eventradar-field-demo-poster.webp")
      },
      {
        title: "Thin Obstacle Detection",
        venue: "ACM MobiCom 2025 Poster",
        text: "As a thin line moves across the image, <strong>its two edges leave neighboring traces of brightening and darkening</strong>. SkyShield uses this pattern to detect obstacles including a 0.33 mm kite string.",
        link: "https://doi.org/10.1145/3680207.3765671",
        mediaType: "video",
        media: asset("video/thin-obstacle-detection-en.mp4"),
        poster: localAsset("images/thin-obstacle-detection-en-poster.webp")
      },
      {
        title: "In-flight Obstacle Avoidance",
        venue: "ACM MobiCom 2025 Demo",
        text: "HawkEye <strong>combines event-camera motion with LiDAR depth to decide whether to steer or brake</strong>. In the indoor demo, the drone turns around an incoming shuttlecock and brakes for a closer obstacle.",
        link: "https://dl.acm.org/doi/10.1145/3680207.3765594",
        mediaType: "video",
        media: asset("video/室内机载高灵敏避障.mp4"),
        honor: hawkeyeHonor,
        preloadAhead: true,
        poster: localAsset("images/project-video-cover-11.webp")
      },
      {
        title: "High-speed Outdoor Avoidance",
        venue: "ACM MobiCom 2025 Demo",
        text: "HawkEye <strong>uses event-camera motion to correct motion distortion in LiDAR measurements of a moving object</strong>. The outdoor clip shows the drone responding to an obstacle against trees and buildings.",
        link: "https://dl.acm.org/doi/10.1145/3680207.3765594",
        mediaType: "video",
        media: asset("video/室外高速无人机.mp4"),
        poster: localAsset("images/project-video-cover-13.webp")
      },
      {
        title: "Event-camera Deraining",
        venue: "ICCV 2025",
        text: "PRE-Mamba <strong>distinguishes rain from scene motion by tracking event patterns across two time scales</strong>. On 100,000 events, inference was 204.5× faster than EDnCNN on an RTX A6000.",
        link: "https://arxiv.org/abs/2505.05307",
        mediaType: "video",
        media: asset("video/去雨演示.mov"),
        preloadAhead: true,
        poster: localAsset("images/project-video-cover-08.webp")
      },
      {
        title: "Precision Drone Landing",
        venue: "ACM SenSys 2025",
        text: "To track a descending drone, the ground station <strong>pairs the event camera’s bearing estimate with the radar’s range measurement</strong>. Mean end-to-end localization latency was 3.58 ms.",
        link: "https://dl.acm.org/doi/10.1145/3715014.3722048",
        mediaType: "video",
        media: asset("video/mmeloc.mp4"),
        poster: localAsset("images/project-video-cover-05.webp")
      }
    ]
  },
  {
    title: "Neuromorphic Cognition",
    subtitle: "World modeling and spatial reasoning for embodied agents.",
    items: [
      {
        title: "Controllable Aerial World Modeling",
        venue: "ACM MM 2025",
        text: "AirScape <strong>predicts how the aerial view will change under a specified flight motion</strong>. A single command can combine sideways flight and a turn to keep a landmark in view.",
        link: "https://doi.org/10.1145/3746027.3758180",
        mediaType: "video",
        media: asset("video/AirScape.mp4"),
        preloadAhead: true,
        poster: localAsset("images/project-video-cover-02.webp")
      },
      {
        title: "Embodied Spatial Reasoning",
        venue: "ACM MM 2025",
        text: "Embodied-R <strong>separates reading each frame from reasoning across frames</strong>. A large vision-language model describes what it sees, and a smaller language model infers spatial relationships. In the collaboration ablation, mean accuracy rose from 34.8% to 51.1%.",
        link: "https://doi.org/10.1145/3746027.3755703",
        mediaType: "video",
        media: asset("video/Embodied-R.mp4"),
        poster: localAsset("images/project-video-cover-03.webp")
      },
      {
        title: "Question-guided Drone Perception",
        venue: "Project Demo 2026",
        text: "ActiveFly <strong>uses the question to choose its next viewpoint</strong>. When the first view leaves the answer unclear, the drone moves to gather more visual evidence.",
        link: "https://lvmolvmo.github.io/ActiveFly/",
        linkLabel: "Demo",
        mediaType: "video",
        media: asset("video/ActiveFly-Bench-demo.mp4"),
        preloadAhead: true,
        poster: localAsset("images/ActiveFly-Bench-poster.webp")
      },
      {
        title: "Indoor Target Navigation",
        venue: "Project Demo",
        text: "Asked to find a podium, the drone <strong>uses visual cues to decide which rooms to search and which areas to skip</strong>. The video shows a closed door and the plan changing as the drone explores.",
        mediaType: "video",
        media: asset("video/室内无人机导航.mp4"),
        showFullFrame: true,
        preloadAhead: true,
        poster: localAsset("images/project-video-cover-10.webp")
      },
      {
        title: "Large-scale Outdoor Search",
        venue: "Project Demo",
        text: "In a staged campus search, the drone <strong>uses the person’s last known route to prioritize search areas and updates the map as it gathers aerial observations</strong>. It then zooms in to check a possible match.",
        link: "",
        mediaType: "video",
        media: asset("video/large-scale-outdoor-search-en.mp4"),
        poster: localAsset("images/large-scale-outdoor-search-en-poster.webp")
      }
    ]
  },
  {
    title: "Embodied Intelligence",
    subtitle: "Multi-robot systems for collaborative perception, control, and decision-making.",
    items: [
      {
        title: "Collaborative Semantic Mapping",
        venue: "IEEE RA-L 2025",
        text: "Robots exchange <strong>compact 3D graphs of objects and their spatial relationships</strong> to build a shared map. MR-COGraphs reduced map data volume by over 80% against the evaluated baselines.",
        link: "https://ieeexplore.ieee.org/abstract/document/10966246",
        mediaType: "video",
        media: asset("video/MR-COGraphs_video.mp4"),
        poster: localAsset("images/project-video-cover-06.webp")
      },
      {
        title: "Multi-drone Strategic Play",
        venue: "NeurIPS 2025",
        text: "VolleyBots <strong>links turn-by-turn team decisions to agile flight control</strong> in a drone volleyball testbed. Its tasks range from individual drills to cooperative rallies and competitive play.",
        link: "https://arxiv.org/abs/2502.01932",
        mediaType: "video",
        media: asset("video/颠球.mp4"),
        poster: localAsset("images/volleybots-poster.webp")
      },
      {
        title: "Autonomous UAV Exploration",
        venue: "Project Demo",
        text: "SCOPE builds a skeleton graph as the drone explores so it can <strong>update the local flight path frequently and replan the global route only when needed</strong>. In simulation, this reduced average computation cost by 86.9%.",
        link: "https://arxiv.org/abs/2602.22707",
        linkLabel: "Preprint",
        mediaType: "video",
        media: asset("video/SCOPE.mp4"),
        preloadAhead: true,
        poster: localAsset("images/project-video-cover-07.webp")
      },
      {
        title: "Multi-UAV Coordination",
        venue: "Project Demo",
        text: "Multiple UAVs fly through the same indoor obstacle course. <strong>Three camera views alongside an evolving 3D point cloud</strong> show how the flight unfolds around the obstacles.",
        mediaType: "video",
        media: asset("video/mult-drone-coordinate.mp4"),
        poster: localAsset("images/multi-uav-coordination-poster.webp")
      }
    ]
  }
];

const publications = [
  {
    title: "When RGB goes blind: Robust Depth Estimation via Event-LiDAR Fusion",
    venue: "ACM SenSys 2027",
    type: "Conference",
    year: "2027",
    note: "Accepted",
    image: asset("images/when-rgb-goes-blind-figure-3.webp"),
    authors: "Wenhua Ding, Chi Liu, Shihan Peng, Haoyang Wang, Shilong Ji, Zhengli Zhang, Yude Li, Jingao Xu, Yunhao Liu, Xinlei Chen"
  },
  {
    title: "WorldVLN: Autoregressive World Action Model for Aerial Vision-Language Navigation",
    venue: "NeurIPS 2026",
    type: "Conference",
    year: "2026",
    note: "",
    image: asset("images/WorldVLN.png"),
    link: "https://arxiv.org/abs/2605.15964",
    authors: "Baining Zhao, Jiacheng Xu, Weicheng Feng, Xin Zhang, Zhaolu Wang, Haoyang Wang, Shilong Ji, Ziyou Wang, Jianjie Fang, Zhiheng Zheng, Weichen Zhang, Yu Shang, Wei Wu, Chen Gao, Xinlei Chen†, Yong Li"
  },
  {
    title: "EventPrune: Cascaded Event-Assisted Token Pruning for Efficient First-Person Dynamic Spatial Reasoning",
    venue: "NeurIPS 2026",
    type: "Conference",
    year: "2026",
    note: "",
    image: asset("images/EventPrune.png"),
    link: "https://arxiv.org/abs/2605.19506",
    authors: "Pengtao Ma, Ziliang Zhou, Ciyu Ruan, Haoyang Wang, Kaiyuan Li, Zihang Gong, Wenhua Ding, Chen Gao, Jingao Xu, Xinlei Chen†"
  },
  {
    title: "EgoPrune: Efficient Token Pruning for Egomotion Video Reasoning in Embodied Agent",
    venue: "IEEE ICME 2026",
    type: "Conference",
    year: "2026",
    note: "",
    image: asset("images/EgoPrune-overview.webp"),
    link: "https://arxiv.org/abs/2507.15428",
    authors: "Jiaao Li, Kaiyuan Li, Chen Gao, Yong Li, Xinlei Chen"
  },
  {
    title: "Aerial World Model for Long-horizon Visual Generation and Navigation in 3D Space",
    venue: "ACM MM 2026",
    type: "Conference",
    year: "2026",
    note: "",
    image: asset("images/ANWM-optimized.webp"),
    link: "https://arxiv.org/abs/2512.21887",
    authors: "Weichen Zhang*, Peizhi Tang*, Xin Zeng, Fanhang Man, Shiquan Yu, Zichao Dai, Baining Zhao, Hongjin Chen, Yu Shang, Wei Wu, Chen Gao, Xinlei Chen†, Xin Wang, Yong Li, Wenwu Zhu"
  },
  {
    title: "Progressive Supernet Training for Efficient Visual Autoregressive Modeling",
    venue: "CVPR 2026",
    type: "Conference",
    year: "2026",
    note: "",
    image: asset("images/Progressive-Supernet.png"),
    link: "https://arxiv.org/abs/2511.16546",
    authors: "Xiaoyue Chen*, Yuling Shi*, Kaiyuan Li*, Huandong Wang, Yong Li, Xiaodong Gu, Xinlei Chen†, Mingbao Lin†"
  },
  {
    title: "COMPASS: Confined-space Manipulation Planning with Active Sensing Strategy",
    venue: "ICRA 2026",
    type: "Conference",
    year: "2026",
    note: "",
    image: asset("images/COMPASS-optimized.webp"),
    link: "https://arxiv.org/abs/2509.14787",
    authors: "Qixuan Li*, Chen Le*, Dongyue Huang, Jincheng Yu†, Xinlei Chen†"
  },
  {
    title: "How Far Are Large Multimodal Models from Human-Level Spatial Action? A Benchmark for Goal-Oriented Embodied Navigation in Urban Airspace",
    venue: "ACM KDD 2026 Oral",
    type: "Conference",
    year: "2026",
    note: "Oral",
    image: asset("images/Embodied-navigation-bench-optimized.webp"),
    link: "https://arxiv.org/abs/2604.07973",
    authors: "Baining Zhao, Ziyou Wang, Jianjie Fang, Zile Zhou, Yanggang Xu, Yatai Ji, Jiacheng Xu, Qian Zhang, Weichen Zhang, Chen Gao, Xinlei Chen†"
  },
  {
    title: "iWorld-Bench: A Benchmark for Interactive World Models with a Unified Action Generation Framework",
    venue: "ICML 2026",
    type: "Conference",
    year: "2026",
    note: "",
    image: asset("images/iworld-bench-overview-optimized.webp"),
    link: "https://arxiv.org/abs/2605.03941",
    authors: "Jianjie Fang*, Yingshan Lei*, Qin Wan*, Ziyou Wang, Yuchao Huang, Yongyan Xu, Baining Zhao, Weichen Zhang, Chen Gao, Xinlei Chen†, Yong Li"
  },
  {
    title: "x2-Fusion: Cross-Modality and Cross-Dimension Flow Estimation in Event Edge Space",
    venue: "CVPR 2026 Highlight",
    type: "Conference",
    year: "2026",
    note: "Highlight",
    image: asset("images/X-fusion-optimized.webp"),
    link: "https://arxiv.org/abs/2603.16671",
    authors: "Ruishan Guo*, Ciyu Ruan*, Haoyang Wang*, Zihang Gong, Jingao Xu, Xinlei Chen†"
  },
  {
    title: "AirCopBench: A Benchmark for Multi-drone Collaborative Embodied Perception and Reasoning",
    venue: "AAAI 2026",
    type: "Conference",
    year: "2026",
    note: "",
    image: asset("images/AircopBench-optimized.webp"),
    link: "https://arxiv.org/abs/2511.11025",
    authors: "Jirong Zha*, Yuxuan Fan*, Tianyu Zhang, Geng Chen, Yingfeng Chen, Chen Gao, Xinlei Chen†"
  },
  {
    title: "DIMM: Decoupled Multi-hierarchy Kalman Filter via Reinforcement Learning",
    venue: "AAAI 2026",
    type: "Conference",
    year: "2026",
    note: "",
    image: asset("images/DIMM.png"),
    link: "https://arxiv.org/abs/2505.12340v1",
    authors: "Jirong Zha, Yuxuan Fan, Kai Li, Han Li, Chen Gao, Xinlei Chen†, Yong Li"
  },
  {
    title: "FireSentry: A Multi-Modal Spatio-temporal Benchmark Dataset for Fine-Grained Wildfire Spread Forecasting",
    venue: "ACM KDD 2026",
    type: "Conference",
    year: "2026",
    note: "Datasets and Benchmarks Track · Best Paper Runner-Up",
    hostVenue: true,
    image: asset("images/FireSentry-optimized.webp"),
    link: "https://arxiv.org/abs/2512.03369",
    authors: "Nan Zhou, Huandong Wang, Jiahao Li, Han Li, Yali Song, Qiuhua Wang, Yong Li, Xinlei Chen†"
  },
  {
    title: "Count Every Rotation and Every Rotation Counts: Exploring Drone Dynamics via Propeller Sensing",
    venue: "ACM SenSys 2026",
    type: "Conference",
    year: "2026",
    note: "",
    image: asset("images/Count_every_rotation_EventPro.png"),
    link: "https://arxiv.org/abs/2511.13100",
    authors: "Xuecheng Chen*, Jingao Xu*, Wenhua Ding, Haoyang Wang, Xinyu Luo, Ruiyang Duan, Jialong Chen, Xueqian Wang, Yunhao Liu, Xinlei Chen†"
  },
  {
    title: "Balanced Token Pruning: Accelerating Vision Language Models Beyond Local Optimization",
    venue: "NeurIPS 2025",
    type: "Conference",
    year: "2025",
    note: "",
    image: asset("images/Balanced_token_pruning.png"),
    link: "https://arxiv.org/abs/2505.22038",
    authors: "Kaiyuan Li*, Xiaoyue Chen*, Chen Gao, Yong Li, Xinlei Chen†"
  },
  {
    title: "AirScape: An Aerial Generative World Model with Motion Controllability",
    venue: "ACM MM 2025",
    type: "Conference",
    year: "2025",
    note: "",
    image: asset("images/AirScape.png"),
    link: "https://doi.org/10.1145/3746027.3758180",
    authors: "Baining Zhao*, Rongze Tang*, Mingyuan Jia*, Ziyou Wang*, Fanhang Man, Xin Zhang, Yu Shang, Weichen Zhang, Wei Wu, Chen Gao, Xinlei Chen†, Yong Li"
  },
  {
    title: "Open3D-VQA: A Benchmark for Embodied Spatial Concept Reasoning with Multimodal Large Language Model in Open Space",
    venue: "ACM MM 2025",
    type: "Conference",
    year: "2025",
    note: "",
    image: asset("images/Open3D-VQA-optimized.webp"),
    link: "https://doi.org/10.1145/3746027.3758219",
    authors: "Weichen Zhang*, Zile Zhou*, Xin Zeng*, Liu Xuchen, Jianjie Fang, Chen Gao, Jinqiang Cui, Yong Li, Xinlei Chen†, Xiao-Ping Zhang"
  },
  {
    title: "Embodied-R: Collaborative Framework for Activating Embodied Spatial Reasoning in Foundation Models via Reinforcement Learning",
    venue: "ACM MM 2025",
    type: "Conference",
    year: "2025",
    note: "No. 11 in Paper Digest’s Most Influential MM Papers (March 2026 edition)",
    image: asset("images/Embodied-R.png"),
    link: "https://doi.org/10.1145/3746027.3755703",
    authors: "Baining Zhao*, Ziyou Wang*, Jianjie Fang*, Chen Gao, Fanhang Man, Jinqiang Cui, Xin Wang, Xinlei Chen†, Yong Li, Wenwu Zhu"
  },
  {
    title: "PRE-Mamba: A 4D State Space Model for Ultra-High-Frequent Event Camera Deraining",
    venue: "ICCV 2025",
    type: "Conference",
    year: "2025",
    note: "",
    image: asset("images/Pre-mamba-optimized.webp"),
    link: "https://arxiv.org/abs/2505.05307",
    authors: "Ciyu Ruan*, Ruishan Guo*, Zihang Gong, Jingao Xu, Wenhan Yang, Xinlei Chen†"
  },
  {
    title: "Context-Aware Sentiment Forecasting via LLM-based Multi-Perspective Role-Playing Agents",
    venue: "ACL 2025",
    type: "Conference",
    year: "2025",
    note: "",
    image: asset("images/Context-aware.png"),
    link: "https://arxiv.org/abs/2505.24331",
    authors: "Fanhang Man, Huandong Wang, Jianjie Fang, Zhaoyi Deng, Baining Zhao, Xinlei Chen†, Yong Li"
  },
  {
    title: "CityNavAgent: Aerial Vision-and-Language Navigation with Hierarchical Semantic Planning and Global Memory",
    venue: "ACL 2025",
    type: "Conference",
    year: "2025",
    note: "",
    image: asset("images/CityNavAgent.png"),
    link: "https://arxiv.org/abs/2505.05622",
    authors: "Weichen Zhang, Chen Gao, Shiquan Yu, Ruiying Peng, Baining Zhao, Qian Zhang, Jinqiang Cui, Xinlei Chen†, Yong Li"
  },
  {
    title: "UrbanVideo-Bench: Benchmarking Vision-Language Models on Embodied Intelligence with Video Data in Urban Spaces",
    venue: "ACL 2025",
    type: "Conference",
    year: "2025",
    note: "",
    image: asset("images/UrbanVideoBench-optimized.webp"),
    link: "https://arxiv.org/abs/2503.06157",
    authors: "Baining Zhao*, Jianjie Fang*, Zichao Dai*, Ziyou Wang, Jirong Zha, Weichen Zhang, Chen Gao, Yue Wang, Jinqiang Cui, Xinlei Chen†, Yong Li"
  },
  {
    title: "Ultra-High-Frequency Harmony: mmWave Radar and Event Camera Orchestrate Accurate Drone Landing",
    venue: "ACM SenSys 2025",
    type: "Conference",
    year: "2025",
    note: "Acceptance ratio: 46/245=18.7%",
    image: asset("images/mmeloc_SenSys.png"),
    link: "https://dl.acm.org/doi/10.1145/3715014.3722048",
    authors: "Haoyang Wang, Jingao Xu, Xinyu Luo, Xuecheng Chen, Ting Zhang, Ruiyang Duan, Yunhao Liu, Xinlei Chen†"
  },
  {
    title: "Foes or Friends: Embracing Ground Effect for Edge Detection on Lightweight Drones",
    venue: "ACM MobiCom 2024",
    type: "Conference",
    year: "2024",
    note: "",
    image: asset("images/airtouch_mobicom.png"),
    link: "https://dl.acm.org/doi/abs/10.1145/3636534.3690699",
    authors: "Chenyu Zhao*, Ciyu Ruan*, Jingao Xu†, Haoyang Wang, Shengbo Wang, Jiaqi Li, Jirong Zha, Zheng Yang, Yunhao Liu, Xiao-Ping Zhang, Xinlei Chen†"
  },
  {
    title: "Distill Drops into Data: Event-based Rain-Background Decomposition Network",
    venue: "ACM MobiCom 2024 Workshop",
    isWorkshop: true,
    hostVenueKey: "MobiCom",
    type: "Conference",
    year: "2024",
    note: "",
    image: asset("images/Distill_drop.png"),
    link: "https://doi.org/10.1145/3636534.3694737",
    authors: "Ciyu Ruan*, Chenyu Zhao*, Chenxin Liang, Xinyu Luo, Jingao Xu, Xinlei Chen†"
  },
  {
    title: "MobiAir: Unleashing Sensor Mobility for City-scale and Fine-grained Air-Quality Monitoring with AirBERT",
    venue: "ACM MobiSys 2024",
    type: "Conference",
    year: "2024",
    note: "Acceptance ratio: 43/263 = 16.3%",
    image: asset("images/MobiAir_MobiSys.png"),
    link: "https://dl.acm.org/doi/abs/10.1145/3643832.3661872",
    authors: "Yuxuan Liu*, Haoyang Wang*, Fanhang Man, Jingao Xu, Fan Dang, Yunhao Liu, Xiao-Ping Zhang, Xinlei Chen†"
  },
  {
    title: "Physics-informed Neural ODE for Post-disaster Mobility Recovery",
    venue: "KDD 2024",
    type: "Conference",
    year: "2024",
    note: "",
    image: asset("images/Physics_informed_NN-optimized.webp"),
    link: "https://dl.acm.org/doi/10.1145/3637528.3672027",
    authors: "Jiahao Li*, Huandong Wang*, Xinlei Chen†"
  },
  {
    title: "TransformLoc: Transforming MAVs into Mobile Localization Infrastructures in Heterogeneous Swarms",
    venue: "IEEE INFOCOM 2024",
    type: "Conference",
    year: "2024",
    note: "Acceptance ratio: 256/1307=19.5%",
    image: asset("images/TransformLoc_INFOCOM.png"),
    link: "https://arxiv.org/html/2403.08815v1",
    authors: "Haoyang Wang, Jingao Xu, Chenyu Zhao, Zihong Lu, Yuhan Cheng, Xuecheng Chen, Xiao-Ping Zhang, Yunhao Liu, Xinlei Chen†"
  },
  {
    title: "QUEST: Quality-informed Multi-agent Dispatching System for Optimal Mobile Crowdsensing",
    venue: "IEEE INFOCOM 2024",
    type: "Conference",
    year: "2024",
    note: "Acceptance ratio: 256/1307=19.5%",
    image: asset("images/QUEST_INFOCOM.png"),
    link: "https://ieeexplore.ieee.org/abstract/document/10621374",
    authors: "Zuxin Li, Fanhang Man, Xuecheng Chen, Susu Xu, Fan Dang, Xiao-Ping Zhang, Xinlei Chen†"
  },
  /*
  Commented out after corresponding-author audit:
  the available PDF identifies Fan Dang as corresponding author.
  {
    title: "BlueKey: Exploiting Bluetooth Low Energy for Enhanced Physical-Layer Key Generation",
    venue: "IEEE INFOCOM 2024",
    type: "Conference",
    year: "2024",
    note: "Acceptance ratio: 256/1307=19.5%",
    image: asset("images/Bluekey.png"),
    link: "https://ieeexplore.ieee.org/document/10621142",
    authors: "Yawen Zheng, Fan Dang, Zihao Yang, Jinyan Jiang, Xu Wang, Lin Wang, Kebin Liu, Xinlei Chen, Yunhao Liu"
  },
  */
  /*
  Commented out after corresponding-author audit:
  current evidence marks other authors, not Xinlei Chen, as corresponding authors.
  {
    title: "StreamingTag: A Scalable Piracy Tracking Solution for Mobile Streaming Services",
    venue: "ACM MobiCom 2022",
    type: "Conference",
    year: "2022",
    note: "",
    image: asset("images/StreamTag.png"),
    link: "https://dl.acm.org/doi/abs/10.1145/3495243.3560521",
    authors: "Xinqi Jin*, Fan Dang*†, Qi-An Fu, Lingkun Li, Guanyan Peng, Xinlei Chen, Kebin Liu, Yunhao Liu†"
  },
  */
  {
    title: "LSync: A Universal Event-Synchronizing Solution for Live Streaming",
    venue: "IEEE INFOCOM 2022",
    type: "Conference",
    year: "2022",
    note: "",
    image: localAsset("images/lsync-infocom-2022.png"),
    link: "https://ieeexplore.ieee.org/abstract/document/9796933/",
    authors: "Yifan Xu, Fan Dang, Rongwu Xu, Xinlei Chen†, Yunhao Liu"
  },
  {
    title: "Califormer: Leveraging Unlabeled Measurements to Calibrate Sensors with Self-supervised Learning",
    venue: "ACM UbiComp CPD 2023 Workshop",
    isWorkshop: true,
    hostVenueKey: "UbiComp",
    type: "Conference",
    year: "2023",
    note: "",
    image: localAsset("images/califormer-ubicomp-2023.png"),
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=Ha8rlUgAAAAJ&cstart=20&pagesize=80&sortby=pubdate&citation_for_view=Ha8rlUgAAAAJ:EUQCXRtRnyEC",
    authors: "Haoyang Wang*, Yuxuan Liu*, Chenyu Zhao, Jiayou He, Wenbo Ding, Xinlei Chen†"
  },
  {
    title: "DeliverSense: Efficient Delivery Drone Scheduling for Crowdsensing with Deep Reinforcement Learning",
    venue: "ACM UbiComp CPD 2022 Workshop",
    isWorkshop: true,
    hostVenueKey: "UbiComp",
    type: "Conference",
    year: "2022",
    note: "",
    image: localAsset("images/DeliverSense.png"),
    link: "https://dl.acm.org/doi/abs/10.1145/3544793.3560412",
    authors: "Xuecheng Chen, Haoyang Wang, Zuxin Li, Wenbo Ding, Fan Dang, Chengye Wu, Xinlei Chen† \nBest Paper Award (1 out of all submissions)"
  },
  {
    title: "PGA: Physics Guided and Adaptive Approach for Mobile Fine-Grained Air Pollution Estimation",
    venue: "ACM UbiComp CPD 2018 Workshop",
    isWorkshop: true,
    hostVenueKey: "UbiComp",
    type: "Conference",
    year: "2018",
    note: "",
    image: localAsset("images/pga-ubicomp-2018.png"),
    link: "https://dl.acm.org/doi/10.1145/3267305.3274179",
    authors: "Xinlei Chen†, Xiangxiang Xu, Xinyu Liu, Shijia Pan, Jiayou He, Hae Young Noh, Lin Zhang, Pei Zhang"
  },
  {
    title: "DrunkWalk: Collaborative and Adaptive Planning for Navigation of Micro-Aerial Sensor Swarms",
    venue: "ACM SenSys 2015",
    type: "Conference",
    year: "2015",
    note: "",
    image: localAsset("images/drunkwalk-sensys-2015.png"),
    link: "https://dl.acm.org/doi/10.1145/2809695.2809724",
    authors: "Xinlei Chen†, Aveek Purohit, Carlos Ruiz Dominguez, Stefano Carpin, Pei Zhang†"
  },
  {
    title: "mmE-Loc: Facilitating Accurate Drone Landing with Ultra-High-Frequency Localization",
    venue: "IEEE TMC",
    type: "Journal",
    year: "2026",
    note: "",
    image: asset("images/mmeloc_SenSys.png"),
    link: "https://doi.org/10.1109/tmc.2026.3666235",
    authors: "Haoyang Wang, Jingao Xu, Xinyu Luo, Ting Zhang, Xuecheng Chen, Ruiyang Duan, Yunhao Liu, Jianfeng Zheng, Weijie Hong, Xiaoqiang Ji, Yuqing Tang, Xinlei Chen†"
  },
  {
    title: "STeP-Diff: Spatio-Temporal Physics-Informed Diffusion Models for Mobile Fine-Grained Pollution Forecasting",
    venue: "IEEE TKDE",
    type: "Journal",
    year: "2026",
    note: "Featured article · June 2026 cover",
    image: asset("images/STiP-Diff.jpg"),
    link: "https://ieeexplore.ieee.org/document/11456773",
    authors: "Nan Zhou, Weijie Hong, Huandong Wang, Jianfeng Zheng, Qiuhua Wang, Yali Song, Xiao-Ping Zhang, Yong Li, Xinlei Chen†"
  },
  {
    title: "Event Camera Meets Mobile Embodied Perception: Abstraction, Algorithm, Acceleration, Application",
    venue: "ACM CSUR",
    type: "Journal",
    year: "2026",
    note: "",
    image: asset("images/Event_Survey.png"),
    link: "https://doi.org/10.1145/3786332",
    authors: "Haoyang Wang, Ruishan Guo, Pengtao Ma, Ciyu Ruan, Xinyu Luo, Wenhua Ding, Tianyang Zhong, Jingao Xu, Yunhao Liu, Xinlei Chen†"
  },
  {
    title: "Aerial Shepherds: Enabling Hierarchical Localization in Heterogeneous MAV Swarms",
    venue: "IEEE TMC",
    type: "Journal",
    year: "2025",
    note: "",
    image: asset("images/AerialShepherds.png"),
    link: "https://ieeexplore.ieee.org/abstract/document/11186147",
    authors: "Haoyang Wang, Jingao Xu, Chenyu Zhao, Yuhan Cheng, Xuecheng Chen, Chaopeng Hong, Xiao-Ping Zhang, Yunhao Liu, Xinlei Chen†"
  },
  {
    title: "A Novel Integrated Sensing and Communication Scheme in UAVs-Enabled Vehicular Networks with MARL-Driven Adaptive Control",
    venue: "IEEE TMC",
    type: "Journal",
    year: "2025",
    note: "",
    image: asset("images/ANovelIntegratedSensing.png"),
    link: "https://ieeexplore.ieee.org/abstract/document/11087623",
    authors: "Ziyuan Wang, Xiao-Ping Zhang, Wenbo Ding, Yuhan Dong, Xinlei Chen†"
  },
  /*
  Commented out after corresponding-author audit:
  the available PDF identifies Fan Dang as corresponding author.
  {
    title: "BlueKey: Exploiting Bluetooth Low Energy for Enhanced Physical-Layer Key Generation",
    venue: "IEEE TMC",
    type: "Journal",
    year: "2025",
    note: "",
    image: asset("images/Bluekey.png"),
    link: "https://ieeexplore.ieee.org/abstract/document/11134804",
    authors: "Yawen Zheng, Fan Dang, Zihao Yang, Jinyan Jiang, Xu Wang, Lin Wang, Kebin Liu, Xinlei Chen, Yunhao Liu"
  },
  */
  {
    title: "QUIDS: Quality-informed Incentive-driven Multi-agent Dispatching System for Mobile Crowdsensing",
    venue: "IEEE IoT-J",
    type: "Journal",
    year: "2026",
    note: "",
    image: asset("images/QUIDS.png"),
    link: "https://doi.org/10.1109/JIOT.2026.3651903",
    authors: "Nan Zhou, Zuxin Li, Fanhang Man, Xuecheng Chen, Susu Xu, Fan Dang, Xinlei Chen†"
  },
  {
    title: "Phy-APMR: A Physics-informed Air Pollution Map Reconstruction Approach with Mobile Crowd-sensing for Fine-grained Measurement",
    venue: "Building and Environment",
    type: "Journal",
    year: "2025",
    note: "",
    image: asset("images/Phy-APMR.png"),
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=Ha8rlUgAAAAJ&sortby=pubdate&citation_for_view=Ha8rlUgAAAAJ:XiVPGOgt02cC",
    authors: "Rongye Shi*, Ji Luo*, Nan Zhou, Yuxuan Liu, Chaopeng Hong, Xiao-Ping Zhang, Xinlei Chen†"
  },
  {
    title: "MR-COGraphs: Communication-efficient Multi-Robot Open-vocabulary Mapping System via 3D Scene Graphs",
    venue: "IEEE RA-L",
    type: "Journal",
    year: "2025",
    note: "",
    image: asset("images/MR-CPGraphs.png"),
    link: "https://ieeexplore.ieee.org/abstract/document/10966246",
    authors: "Qiuyi Gu*, Zhaocheng Ye*, Jincheng Yu, Jiahao Tang, Tinghao Yi, Yuhan Dong, Jian Wang, Jinqiang Cui, Xinlei Chen†, Yu Wang"
  },
  {
    title: "SmartSpr: A Physics-informed Mobile Sprinkler Scheduling System for Reducing Urban Particulate Matter Pollution",
    venue: "IEEE TMC",
    type: "Journal",
    year: "2025",
    note: "",
    image: asset("images/SmartSpr.png"),
    link: "https://ieeexplore.ieee.org/iel8/7755/4358975/10944224.pdf",
    authors: "Ji Luo, Zijian Xiao, Zuxin Li, Xuecheng Chen, Chaopeng Hong, Xiao-Ping Zhang, Xinlei Chen†"
  },
  {
    title: "CatUA: Catalyzing Urban Air Quality Intelligence through Mobile Crowd-sensing",
    venue: "IEEE TMC",
    type: "Journal",
    year: "2025",
    note: "",
    image: asset("images/CatUA.png"),
    link: "https://ieeexplore.ieee.org/document/10962560",
    authors: "Nan Zhou*, Yuxuan Liu*, Haoyang Wang*, Fanhang Man, Jingao Xu, Fan Dang, Chaopeng Hong, Yunhao Liu, Xiao-Ping Zhang, Xinlei Chen†"
  },
  {
    title: "DDL: Empowering Delivery Drones With Large-Scale Urban Sensing Capability",
    venue: "IEEE J-STSP",
    type: "Journal",
    year: "2024",
    note: "",
    image: asset("images/DDL_JSTSP.png"),
    link: "https://ieeexplore.ieee.org/abstract/document/10605737",
    authors: "Xuecheng Chen*, Haoyang Wang*, Yuhan Cheng, Haohao Fu, Yuxuan Liu, Fan Dang, Yunhao Liu, Jinqiang Cui, Xinlei Chen†"
  },
  {
    title: "SOScheduler: Toward Proactive and Adaptive Wildfire Suppression via Multi-UAV Collaborative Scheduling",
    venue: "IEEE IoT-J",
    type: "Journal",
    year: "2024",
    note: "",
    image: asset("images/SOScheduler.png"),
    link: "https://ieeexplore.ieee.org/document/10502270",
    authors: "Xuecheng Chen, Zijian Xiao, Yuhan Cheng, ChenChun Hsia, Haoyang Wang, Jingao Xu, Susu Xu, Fan Dang, Xiao-Ping Zhang, Yunhao Liu, Xinlei Chen†"
  },
  {
    title: "BEANet: An Energy-efficient BLE Solution for High-capacity Equipment Area Network",
    venue: "ACM TOSN",
    type: "Journal",
    year: "2024",
    note: "",
    image: asset("images/BEANet.png"),
    link: "https://dl.acm.org/doi/abs/10.1145/3641280",
    authors: "Yifan Xu, Fan Dang, Kebin Liu, Zhui Zhu, Xinlei Chen†, Xu Wang, Xin Miao, Haitian Zhao"
  },
  {
    title: "LSync: A Universal Timeline-Synchronizing Solution for Live Streaming",
    venue: "IEEE/ACM Transactions on Networking",
    type: "Journal",
    year: "2024",
    note: "",
    image: localAsset("images/lsync-ton-2024.png"),
    link: "https://ieeexplore.ieee.org/abstract/document/10555015",
    authors: "Fan Dang, Yifan Xu, Rongwu Xu, Xinlei Chen†, Yunhao Liu"
  },
  {
    title: "Path Generation for Wheeled Robots Autonomous Navigation on Vegetated Terrain",
    venue: "IEEE RA-L",
    type: "Journal",
    year: "2023",
    note: "",
    image: localAsset("images/path-generation-ral-2023.png"),
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=Ha8rlUgAAAAJ&cstart=20&pagesize=80&sortby=pubdate&citation_for_view=Ha8rlUgAAAAJ:b0M2c_1WBrUC",
    authors: "Zhuozhu Jian*, Zejia Liu*, Haoyu Shao, Xueqian Wang, Xinlei Chen†, Bin Liang†"
  },
  {
    title: "A Wearable Low-power Collaborative Sensing System for High-quality SSVEP-BCI Signal Acquisition",
    venue: "IEEE IoT-J",
    type: "Journal",
    year: "2021",
    note: "",
    image: localAsset("images/wearable-ssvep-bci-2021.png"),
    link: "https://ieeexplore.ieee.org/abstract/document/9542927/",
    authors: "Rui Na, Dezhi Zheng, Ying Sun, Mingzhe Han, Shuai Wang, Shuailei Zhang, Qianxin Hui, Xinlei Chen†, Jun Zhang, Chun Hu"
  },
  {
    title: "Ultralow-power Sensing Framework for Internet of Things: A Smart Gas Meter as a Case",
    venue: "IEEE IoT-J",
    type: "Journal",
    year: "2021",
    note: "",
    image: localAsset("images/ultralow-power-smart-gas-meter-2021.png"),
    link: "https://ieeexplore.ieee.org/document/9530553",
    authors: "Ziteng Wang, Chun Hu, Dezhi Zheng, Xinlei Chen†"
  },
  {
    title: "Adaptive Hybrid Model-enabled Sensing System (HMSS) for Mobile Fine-Grained Air Pollution Estimation",
    venue: "IEEE TMC",
    type: "Journal",
    year: "2020",
    note: "",
    image: localAsset("images/hmss-tmc-2020.png"),
    link: "https://ieeexplore.ieee.org/abstract/document/9241405/",
    authors: "Xinlei Chen†, Susu Xu, Xinyu Liu, Xiangxiang Xu, Hae Young Noh, Lin Zhang, Pei Zhang"
  },
  {
    title: "H-DrunkWalk: Collaborative and Adaptive Navigation for Heterogeneous MAV Swarm",
    venue: "ACM TOSN",
    type: "Journal",
    year: "2020",
    note: "",
    image: localAsset("images/h-drunkwalk-tosn-2020.png"),
    link: "https://dl.acm.org/doi/abs/10.1145/3382094",
    authors: "Xinlei Chen†, Carlos Ruiz, Sihan Zeng, Liyao Gao, Aveek Purohit, Stefano Carpin, Pei Zhang"
  },
  {
    title: "PAS: Prediction-based Actuation System for City-scale Ridesharing Vehicular Mobile Crowdsensing",
    venue: "IEEE IoT-J",
    type: "Journal",
    year: "2020",
    note: "",
    image: localAsset("images/pas-iotj-2020.png"),
    link: "https://ieeexplore.ieee.org/ielaam/6488907/9091956/8964368-aam.pdf",
    authors: "Xinlei Chen†, Susu Xu, Jun Han, Haohao Fu, Xidong Pi, Carlee Joe-Wong, Yong Li, Lin Zhang, Hae Young Noh, Pei Zhang"
  },
  {
    title: "QoE-Aware Wireless Video Communications for Emotion-Aware Intelligent Systems: A Multi-layered Collaboration Approach",
    venue: "Information Fusion",
    type: "Journal",
    year: "2019",
    note: "",
    image: localAsset("images/QoE-Aware.png"),
    link: "https://doi.org/10.1016/j.inffus.2018.06.007",
    authors: "Xinlei Chen†, Yulei Zhao, Yong Li"
  },
  {
    title: "CAP: Context-aware App Usage Prediction with Heterogeneous Graph Embedding",
    venue: "ACM IMWUT",
    type: "Journal",
    year: "2019",
    note: "",
    image: localAsset("images/CAP.png"),
    link: "https://doi.org/10.1145/3314391",
    authors: "Xinlei Chen†, Yu Wang, Jiayou He, Shijia Pan, Yong Li, Pei Zhang"
  },
  {
    title: "iLocus: Incentivizing Vehicle Mobility to Optimize Sensing Distribution in Crowd Sensing",
    venue: "IEEE TMC",
    type: "Journal",
    year: "2019",
    note: "",
    image: localAsset("images/ilocus-tmc-2019.png"),
    link: "https://ieeexplore.ieee.org/abstract/document/8712442",
    authors: "Susu Xu*, Xinlei Chen*†, Xidong Pi, Carlee Joe-Wong, Pei Zhang, Hae Young Noh"
  },
  {
    title: "Social Trust Aided D2D Communications: Performance Bound and Implementation Mechanism",
    venue: "IEEE JSAC",
    type: "Journal",
    year: "2018",
    note: "",
    image: localAsset("images/Social_Trust_Aided_D2D_Communications.png"),
    link: "https://doi.org/10.1109/jsac.2018.2825658",
    authors: "Xinlei Chen†, Yulei Zhao, Yong Li, Xu Chen, Ning Ge, Sheng Chen"
  },
  {
    title: "Large-Scale Mobile Fitness App Usage Analysis for Smart Health",
    venue: "IEEE Communications Magazine",
    type: "Journal",
    year: "2018",
    note: "",
    image: localAsset("images/Large-Scale_Mobile_Fitness.png"),
    link: "https://doi.org/10.1109/mcom.2018.1700807",
    authors: "Xinlei Chen†, Zheqi Zhu, Min Chen, Yong Li"
  },
  {
    title: "Design Experiences in Minimalistic Flying Sensor Node Platform through SensorFly",
    venue: "ACM TOSN",
    type: "Journal",
    year: "2017",
    note: "",
    image: localAsset("images/sensorfly-tosn-2017.png"),
    link: "https://dl.acm.org/doi/10.1145/3131779",
    authors: "Xinlei Chen†, Aveek Purohit, Shijia Pan, Carlos Ruiz, Jun Han, Zheng Sun, Frank Mokaya, Patric Tague, Pei Zhang"
  }];

const awards = [
  {
    title: "Stanford/Elsevier World’s Top 2% Scientists",
    years: "2023–2026",
    organization: "Single-year impact list, four consecutive years (2023–2026).",
    highlight: true
  },
  {
    title: "Best Paper Runner-Up, ACM KDD 2026 (Top 1.10% of accepted papers)",
    venueKey: "KDD",
    hostVenue: true,
    years: "2026",
    organization: "FireSentry · 2 of 182 accepted papers in the Datasets and Benchmarks Track.",
    highlight: true
  },
  {
    title: "Featured Article and June 2026 Cover, IEEE TKDE (Top 1.96% of accepted papers)",
    venueKey: "IEEE TKDE",
    years: "2026",
    organization: "STeP-Diff · 1 featured article among 51 accepted papers in the selection pool.",
    highlight: true
  },
  {
    title: "Outstanding Reviewer Award",
    venueKey: "SenSys",
    years: "2026",
    organization: "ACM SenSys"
  },
  {
    title: "Best Paper Finalist",
    venueKey: "IROS",
    isWorkshop: true,
    years: "2026",
    organization: "IROS SeMaNa Workshop · doctoral advisee Qiuyi Gu and coauthors."
  },
  {
    title: "Academic Rising Star Award, Tsinghua SIGS (2026)",
    years: "2026",
    organization: '<strong>Approximately <a href="https://gzzdjs.sigs.tsinghua.edu.cn/2026/0210/c146a186/page.htm" target="_blank" rel="noreferrer">10 awardees annually</a> (≈0.16% of SIGS enrollment).</strong> Doctoral advisee Nan Zhou received the award in 2026. SIGS reported <a href="https://www.sigs.tsinghua.edu.cn/2026/0511/c7626a290783/page.htm" target="_blank" rel="noreferrer">6,100 students</a> in May 2026.',
    highlight: true
  },
  {
    title: "No. 11, Paper Digest’s Most Influential MM Papers (ACM MM 2025)",
    years: "2026",
    organization: 'Embodied-R · March 2026 edition. Top 0.88% using the <a href="https://mail.acmmm.hosting2.acm.org/" target="_blank" rel="noreferrer">1,250</a> accepted research-track papers as the reference.',
    source: "https://resources.paperdigest.org/2026/03/most-influential-mm-papers-2026-03-version/",
    venueKey: "MM",
    venueLabel: "Paper venue"
  },
  {
    title: "Silver Medal",
    years: "2025",
    organization: "50th International Exhibition of Inventions of Geneva · doctoral advisees Haoyang Wang and Zhuozhu Jian."
  },
  {
    title: "Best Paper Award",
    venueKey: "ICLR",
    isWorkshop: true,
    years: "2025",
    organization: "ICLR 2025 Workshop on Embodied Intelligence with LLM in Open City Environment"
  },
  {
    title: "Best Paper Runner-up",
    venueKey: "UbiComp",
    isWorkshop: true,
    years: "2025",
    organization: "ACM UbiComp/ISWC PICASSO Workshop"
  },
  {
    title: "Outstanding Scientific Research Innovation Award",
    years: "2025",
    organization: "27th China Hi-Tech Fair, 2025 · doctoral advisee Zhuozhu Jian."
  },
  {
    title: "Annual Outstanding Educator Award",
    years: "2023–2025",
    organization: "Tsinghua Shenzhen International Graduate School, 2023–2025.",
    highlight: true
  },
  {
    title: hawkeyeHonor,
    source: srcWinners,
    venueKey: "MobiCom",
    hostVenue: true,
    years: "2025",
    organization: "Wenhua Ding (master’s student), for HawkEye."
  },
  {
    title: "Best Paper Award",
    venueKey: "UbiComp",
    isWorkshop: true,
    years: "2023",
    organization: "ACM UbiComp CPD Workshop"
  },
  {
    title: "Best Paper Award",
    venueKey: "UbiComp",
    isWorkshop: true,
    years: "2022",
    organization: "ACM UbiComp CPD Workshop"
  },
  {
    title: "National Overseas Early Career Award",
    years: "2022",
    organization: "National Natural Science Foundation of China (NSFC)",
    highlight: true
  },
  {
    title: "Best Poster Award",
    venueKey: "IPSN",
    hostVenue: true,
    years: "2017",
    organization: "ACM/IEEE IPSN"
  },
  {
    title: "Best Demo Award",
    venueKey: "SenSys",
    hostVenue: true,
    years: "2016",
    organization: "ACM SenSys"
  },
  {
    title: "Best Poster Runner-up Award",
    venueKey: "SenSys",
    hostVenue: true,
    years: "2016",
    organization: "ACM SenSys"
  },
  {
    title: "Dean's Fellowship",
    years: "2013",
    organization: "Carnegie Mellon University"
  },
  {
    title: "Excellent Master's Thesis Award",
    years: "2012",
    organization: "Tsinghua University"
  }
];

const grants = [
  "<strong>G15</strong> — Shenzhen Key R&amp;D Program / Computable Element Extraction and Semantic Relationship Construction Technology for Full-Space Modeling, 2026-2027, <strong>Role: PI</strong>, 7.5M CNY (2.3M CNY).",
  "<strong>G14</strong> — Shenzhen Key R&amp;D Program / Full-Time and Full-Domain Adaptive Dynamic Perception Technology and Equipment System, 2026-2027, <strong>Role: Co-PI</strong>, 7M CNY (2M CNY).",
  "<strong>G13</strong> — Shenzhen Key Industrial R&amp;D Program for Sustainable Development / Integrated Space-Air-Ground Sensing for Ecological Monitoring and Anomaly Detection, 2026-2028, <strong>Role: Co-PI</strong>, 5M CNY (1M CNY).",
  "<strong>G12</strong> — Shenzhen-Tsinghua Program for Fundamental and Frontier AI Research / Integrated Development and Testing Platform for Embodied Intelligence, 2026-2030, <strong>Role: co-PI</strong>, 1M CNY.",
  "<strong>G11</strong> — AGIBOT / Autonomous Continual Learning for Robots, 2026-2027, <strong>Role: PI</strong>, 600K CNY.",
  "<strong>G10</strong> — Tsinghua University-Meituan Joint Research Program / Detection of Submillimeter Obstacles with Event Cameras for UAV Safe Flying, 2026-2027, <strong>Role: PI</strong>, 200K CNY.",
  "<strong>G9</strong> — Shenzhen Low-Altitude Economy Program / Foundation Model for Autonomous Coordination and Control of Low-Altitude UAV Swarms, 2025-2026, <strong>Role: Co-PI</strong>, 6M CNY (810K CNY).",
  "<strong>G8</strong> — Tsinghua University-Meituan Joint Research Program / Robust UAV Perception and Localization in Challenging Environments Using Event Cameras, 2025-2026, <strong>Role: PI</strong>, 230K CNY.",
  "<strong>G7</strong> — Tencent Collaborative Education Program / Foundations of AI Course Design: Reinforcement Learning for Intelligent Decision-Making, 2025-2026, <strong>Role: PI</strong>, 100K CNY.",
  "<strong>G6</strong> — NSFC General Grant / Intelligent Sparse Sensing in Large-Scale Complex Environments, 2024-2027, <strong>Role: PI</strong>, 500K CNY.",
  "<strong>G5</strong> — Tsinghua SIGS Cross-Disciplinary Research and Innovation Fund / Multi-Agent Collaborative Sensing for Fine-Grained Air Pollution Analysis, 2023-2025, <strong>Role: PI</strong>, 250K CNY (175K CNY).",
  "<strong>G4</strong> — Guangdong Innovative and Entrepreneurial Research Team Program / Research on Human Body Area Network Based on Wearable Technology, 2022-2027, <strong>Role: Co-PI</strong>, 10M CNY (2M CNY).",
  "<strong>G3</strong> — Overseas Early Career Award / Collaborative Sensing with Lightweight Multi-Agent Systems in Complex Environments, 2022-2024, <strong>Role: PI</strong>, 2M CNY.",
  "<strong>G2</strong> — National Key R&amp;D Program of China / Rapid Contraband Detection and Collaborative Sensing with Multiple Mobile Platforms in Complex Environments, 2022-2025, <strong>Role: co-PI</strong>, 3.4M CNY (1.3M CNY).",
  "<strong>G1</strong> — Shenzhen Stabilization Support Program / Mean-Field Game-Based Collaborative Sensing in Multi-Agent Systems, 2022-2024, <strong>Role: PI</strong>, 600K CNY."
];

const professionalServices = [
  "<strong>ACM SenSys</strong> — Technical Program Committee Member (2025–2027) · Web Chair (2018) · Outstanding Reviewer Award (2026).",
  "<strong>ACM MobiCom</strong> — Technical Program Committee Member (2027) · TPC Co-Chair, PICASSO Workshop (2024).",
  "<strong>ACM WWW</strong> — Area Chair (2027).",
  "<strong>Tsinghua Science and Technology</strong> — Associate Editor (2026–present).",
  "<strong>Signal, Image and Video Processing</strong> — Associate Editor (2024–present).",
  "<strong>npj Engineering Intelligence</strong> — Guest Editor (2026).",
  "<strong>Low-Altitude Working Group, Tsinghua SIGS</strong> — Deputy Leader (2025–present).",
  "<strong>Guangdong Engineering Technology Research Center of Low-Altitude Integrated Flight and Safe Evaluation</strong> — Deputy Director (2026–present).",
  "<strong>Strategy Seminar on Low-Altitude Intelligent Technology, IDI Department, Tsinghua SIGS</strong> — General Co-Chair (2026).",
  "<strong>X-Lake Forum of Shenzhen</strong> — General Co-Chair, Workshop on Low-Altitude Intelligent Technology (2025) · General Co-Chair, Workshop on Sustainable Development Technology (2024).",
  "<strong>ACM BuildSys</strong> — Industrial Relations Chair (2024) · Technical Program Committee Member (2024) · Web Chair (2018).",
  "<strong>IEEE ITW</strong> — Financial Co-Chair (2024).",
  "<strong>ACM HotMobile</strong> — Technical Program Committee Member (2024).",
  "<strong>International Conference on Mobility, Sensing and Networking (MSN)</strong> — Technical Program Committee Member (2023).",
  "<strong>4th Tsinghua-Berkeley Shenzhen Institute (TBSI) Workshop on Learning Theory</strong> — General Chair (2022).",
  "<strong>IEEE ICPADS</strong> — IoT &amp; CPS Track Co-Chair (2024) · Technical Program Committee Member (2021).",
  "<strong>ACM UbiComp</strong> — TPC Co-Chair, CPD Workshop (2021) · General Co-Chair, CPD Workshop (2018–2020).",
  "<strong>CPS-IoT Week</strong> — Competition Co-Chair (2020).",
  "<strong>IJCAI</strong> — Technical Program Committee Member (2019–2020).",
  "<strong>AAAI</strong> — Technical Program Committee Member (2019)."
];

const teaching = [
  "<strong>Interdisciplinary Innovation Practice Course — Urban Low-Altitude Messenger</strong> · 65990272<br>Spring 2024, 2025 and 2026. <em>(Top 5% in university-wide teaching evaluations twice, in Spring 2025 and Spring 2026.)</em>",
  "<strong>Data Visualization</strong> · 80240683<br>Spring 2022–2026 and Fall 2026. <em>(Top 5% in university-wide teaching evaluations twice, in Spring 2025 and Spring 2026.)</em>",
  "<strong>Introduction to Artificial Intelligence of Things</strong> · 75990333<br>Fall 2023–2026. <em>(Top 5% in university-wide teaching evaluations in Fall 2024.)</em>",
  "<strong>Data Mining: Theory and Algorithms</strong> · 80240372<br>Fall 2022, co-taught with Yansong Tang."
];

const venueSources = {
  areas: "https://csrankings.org/",
  icore: "https://portal.core.edu.au/conf-ranks/?by=acronym&source=ICORE2026&search=",
  ccf: "https://www.ccf.org.cn/Academic_Evaluation/By_category/2026-03-31/870181.shtml",
  acmJcr: "https://www.acm.org/media-center/2026/july/impact-factors-2026",
  acmJcr2024: "https://www.acm.org/binaries/content/assets/press-releases/2025/july/news-release_impact_factors_2025_final.pdf",
  ieeeJcr: "https://open.ieee.org/wp-content/uploads/IEEE-Title-List-September-2026-CAPES.pdf",
  jcr2024: "https://uefiscdi.gov.ro/resource-865584-JCR_2024.iunie2025.pdf",
  jcr2025: "https://uefiscdi.gov.ro/resource-832709-JCR-2025.iunie-2026.site.pdf"
};

const venueMetadata = {
  AAAI: { area: "Artificial intelligence", icore: "A*", ccf: "A" },
  ACL: { area: "Natural language processing", icore: "A*", ccf: "A" },
  CVPR: { area: "Computer vision", icore: "A*", ccf: "A" },
  ICCV: { area: "Computer vision", icore: "A*", ccf: "A" },
  ICLR: { area: "Machine learning", icore: "A*", ccf: "A" },
  ICME: { icore: "A", ccf: "B" },
  ICML: { area: "Machine learning", icore: "A*", ccf: "A" },
  ICRA: { area: "Robotics", icore: "A*", ccf: "B" },
  INFOCOM: { icore: "A*", ccf: "A" },
  IPSN: { ccf: "B" },
  IROS: { area: "Robotics", icore: "A", ccf: "C" },
  KDD: { area: "Machine learning", icore: "A*", ccf: "A" },
  MM: { icore: "A*", catalogueName: "ACMMM", ccf: "A" },
  MobiCom: { area: "Mobile computing", icore: "A*", ccf: "A" },
  MobiSys: { area: "Mobile computing", icore: "A", ccf: "B" },
  NeurIPS: { area: "Machine learning", icore: "A*", ccf: "A" },
  SenSys: { area: "Mobile computing" },
  UbiComp: { area: "Human-computer interaction", ccf: "A" },
  "ACM CSUR": { jif: "30.4", quartile: "Q1", category: "Computer Science, Theory & Methods", quartileSource: venueSources.jcr2025, jcrSource: venueSources.acmJcr },
  "ACM TOSN": { jif: "4.7", jifYear: 2024, quartile: "Q1", category: "Computer Science, Information Systems", quartileSource: venueSources.jcr2024, jcrSource: venueSources.acmJcr2024, ccf: "B" },
  "ACM IMWUT": { jif: "4.5", jifYear: 2024, quartile: "Q1", category: "Computer Science, Information Systems", quartileSource: venueSources.jcr2024, jcrSource: venueSources.acmJcr2024 },
  "Building and Environment": { jif: "8.4", quartile: "Q1", category: "Construction & Building Technology", quartileSource: venueSources.jcr2025, jcrSource: "https://shop.elsevier.com/journals/building-and-environment/0360-1323" },
  "Information Fusion": { jif: "17.4", quartile: "Q1", category: "Computer Science, Artificial Intelligence", quartileSource: venueSources.jcr2025, jcrSource: "https://shop.elsevier.com/journals/information-fusion/1566-2535" },
  "IEEE TKDE": { jif: "11.6", quartile: "Q1", category: "Computer Science, Information Systems", ccf: "A" },
  "IEEE TMC": { jif: "8.8", quartile: "Q1", ccf: "A" },
  "IEEE IoT-J": { jif: "8.7", quartile: "Q1", ccf: "C" },
  "IEEE RA-L": { jif: "5.3", quartile: "Q2" },
  "IEEE J-STSP": { jif: "8.5", quartile: "Q1" },
  // The September 2026 IEEE title list assigns the JCR metrics to the former joint title.
  "IEEE/ACM Transactions on Networking": { jif: "5.3", quartile: "Q1", ccf: "A" },
  "IEEE JSAC": { jif: "16.8", quartile: "Q1", ccf: "A" },
  "IEEE Communications Magazine": { jif: "8.3", quartile: "Q1" }
};

function publicationVenueKey(item) {
  if (item.type === "Journal") return item.venue;
  // Match the venue and edition only. Workshop names and paper titles cannot inherit a rank.
  return item.venue.match(/^(?:(?:ACM|IEEE) )?([A-Za-z]+) \d{4}(?: Oral| Highlight)?$/)?.[1];
}

function venueMarkup(key, { hostVenue, venueLabel, isWorkshop, year } = {}) {
  const venue = venueMetadata[key];
  if (!venue || isWorkshop) return "";
  const tags = [];
  const add = (label, source, edition) => tags.push(
    `<a href="${source}" title="${key} · ${edition}" target="_blank" rel="noreferrer">${label}</a>`
  );
  if (venue.area) add(`CSRankings · ${venue.area}`, venueSources.areas, "CSRankings areas, December 2026");
  if (venue.icore === "A*" || venue.icore === "A") {
    add(`CORE Ranking ${venue.icore} (2026)`, venueSources.icore + (venue.catalogueName || key), "ICORE 2026");
  }
  const jcrSource = venue.jcrSource || venueSources.ieeeJcr;
  const jifYear = venue.jifYear || 2025;
  if (venue.quartile) {
    const scope = venue.category || "IEEE title list, September 2026";
    add(`JCR ${venue.quartile} (${jifYear})`, venue.quartileSource || jcrSource, `${jifYear} JIF quartile, ${scope}`);
  }
  if (venue.jif) add(`IF ${venue.jif} (${jifYear})`, jcrSource, `${jifYear} Journal Citation Reports`);
  // The 7th edition lists the pre-merger ACM Conference on Embedded Networked Sensor Systems.
  const ccf = key === "SenSys" && Number(year) < 2026 ? "B" : venue.ccf;
  if (ccf === "A") add("CCF A", venueSources.ccf, "CCF catalogue, 7th edition (2026)");
  if (!tags.length) return "";
  const label = venueLabel || (hostVenue ? "Host venue" : "");
  return `<div class="venue-tags">${label ? `<span>${label}</span>` : ""}${tags.join("")}</div>`;
}

const renderHtml = (container, html) => {
  container.innerHTML = html;
};

function renderNews() {
  const list = document.querySelector("#news-list");
  const toggle = document.querySelector("#toggle-news");
  const collapsedCount = 9;

  renderHtml(
    list,
    news
      .map(
        (item, index) => `
          <li class="${index >= collapsedCount ? "is-hidden" : ""}">
            <span class="timeline-date">[${item.date}]</span>
            <span>${item.text}</span>
          </li>
        `
      )
      .join("")
  );

  if (news.length <= collapsedCount) {
    toggle.hidden = true;
    return;
  }

  toggle.addEventListener("click", () => {
    const hiddenItems = list.querySelectorAll(".is-hidden");
    const isExpanded = hiddenItems.length === 0;

    if (isExpanded) {
      [...list.children].forEach((item, index) => {
        item.classList.toggle("is-hidden", index >= collapsedCount);
      });
      toggle.textContent = "Show more";
    } else {
      hiddenItems.forEach((item) => item.classList.remove("is-hidden"));
      toggle.textContent = "Show less";
    }
  });
}

function renderResearch() {
  const list = document.querySelector("#research-list");
  renderHtml(
    list,
    researchAreas
      .map(
        (item) => `
          <article class="research-card">
            <h3>${item.title}</h3>
            <p>${item.text}</p>
          </article>
        `
      )
      .join("")
  );
}

function projectMediaMarkup(item) {
  if (item.mediaType === "video" && item.media) {
    const poster = item.poster ? ` data-poster-src="${item.poster}"` : "";
    const ahead = item.preloadAhead ? ' data-preload-ahead="true"' : "";
    return `<video aria-label="${item.title}" data-src="${item.media}"${poster}${ahead} muted loop playsinline controls preload="none"></video>`;
  }
  if (item.mediaType === "image" && item.media) {
    return `<img src="${item.media}" alt="${item.title}" loading="lazy">`;
  }
  return `<span class="project-placeholder">${item.placeholder || "Video forthcoming."}</span>`;
}

function renderProjects() {
  const list = document.querySelector("#project-list");
  renderHtml(
    list,
    projectGroups
      .map(
        (group) => `
          <div class="project-category">
            <div class="project-category-header">
              <h3>${group.title}</h3>
              <span class="project-category-subtitle">${group.subtitle}</span>
            </div>
            <div class="project-grid">
              ${group.items
                .map((item) => `
                    <article class="project-card">
                      <div class="project-media${item.showFullFrame ? " project-media-full-frame" : ""}">${projectMediaMarkup(item)}</div>
                      <div class="project-body">
                        ${item.venue ? `<div class="project-meta-row">
                          <span class="project-venue">${item.venue}</span>
                          ${
                            item.link
                              ? `<a class="project-paper-link" href="${item.link}" target="_blank" rel="noreferrer">${item.linkLabel || "Paper"}</a>`
                              : ""
                          }
                        </div>` : ""}
                        <h3>${item.title}</h3>
                        ${item.text ? `<p>${item.text}</p>` : ""}
                        ${item.honor ? `<p class="project-honor"><strong><a href="${srcWinners}" target="_blank" rel="noreferrer">Wenhua Ding · ${item.honor}</a></strong></p>` : ""}
                      </div>
                    </article>
                  `)
                .join("")}
            </div>
          </div>
        `
      )
      .join("")
  );
}

function publicationMarkup(item) {
  const note = item.note ? `<span>${item.note}</span>` : "";
  return `
    <article class="publication-item${item.image ? "" : " text-only"}" data-type="${item.type}" data-year="${item.year}">
      ${item.image ? `<div class="publication-thumb">
        <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async" fetchpriority="low">
      </div>` : ""}
      <div>
        <h3>${item.title}</h3>
        <div class="publication-meta">
          <span>${item.venue}</span>
          <span>${item.year}</span>
          <span>${item.type}</span>
          ${note}
        </div>
        ${venueMarkup(item.hostVenueKey || publicationVenueKey(item), item)}
        <p class="publication-authors">${item.authors}</p>
        ${item.link ? `<a class="publication-link" href="${item.link}" target="_blank" rel="noreferrer">Paper</a>` : ""}
      </div>
    </article>
  `;
}

function setupLazyProjectMedia() {
  const videos = [...document.querySelectorAll(".project-media video[data-src]")];
  if (!videos.length) return;

  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const prefersLessData =
    connection?.saveData || ["slow-2g", "2g", "3g"].includes(connection?.effectiveType);
  const canPreloadAhead = !prefersLessData;
  const posterMargin = prefersLessData ? "700px 0px" : "1400px 0px";
  let progressiveLoadingStarted = false;
  let aheadVideo = null;
  let scrollFrame = 0;

  const attachVideoSource = (video, preload = "metadata") => {
    if (!video.src) {
      video.preload = preload;
      video.src = video.dataset.src;
      video.load();
    } else if (preload === "auto" && video.preload !== "auto") {
      video.preload = "auto";
      video.load();
    }

    if (video.dataset.inViewport === "true") {
      video.play().catch(() => {});
    }
  };

  const posterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (!entry.isIntersecting || !video.dataset.posterSrc) return;

        video.poster = video.dataset.posterSrc;
        delete video.dataset.posterSrc;
        posterObserver.unobserve(video);
      });
    },
    { rootMargin: posterMargin, threshold: 0.01 }
  );

  const playbackObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        entry.target.dataset.inViewport = entry.isIntersecting ? "true" : "false";

        if (entry.isIntersecting) {
          if (!progressiveLoadingStarted) startProgressiveLoading();
          if (!video.src) attachVideoSource(video, "none");
          if (video.src) video.play().catch(() => {});
          if (aheadVideo === video) aheadVideo = null;
          scheduleAheadVideo();
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.25 }
  );

  function scheduleAheadVideo() {
    if (!canPreloadAhead) return;

    if (aheadVideo) {
      const bounds = aheadVideo.getBoundingClientRect();
      if (aheadVideo.dataset.inViewport === "true") {
        aheadVideo = null;
      } else if (bounds.bottom <= 0) {
        aheadVideo.pause();
        aheadVideo.preload = "none";
        aheadVideo.removeAttribute("src");
        aheadVideo.load();
        delete aheadVideo.dataset.autoPreloaded;
        aheadVideo = null;
      } else {
        return;
      }
    }

    const preloadLimit = window.innerHeight + Math.min(750, window.innerHeight * 0.8);
    const nextVideo = videos
      .filter(
        (video) =>
          video.dataset.preloadAhead === "true" &&
          video.dataset.autoPreloaded !== "true" &&
          video.dataset.inViewport !== "true"
      )
      .map((video) => ({ video, top: video.getBoundingClientRect().top }))
      .filter(({ top }) => top > 0 && top <= preloadLimit)
      .sort((a, b) => a.top - b.top)[0]?.video;

    if (!nextVideo) return;
    nextVideo.dataset.autoPreloaded = "true";
    aheadVideo = nextVideo;
    attachVideoSource(nextVideo, "auto");
  }

  function startProgressiveLoading() {
    if (progressiveLoadingStarted) return;
    progressiveLoadingStarted = true;

    videos.forEach((video) => {
      if (video.dataset.posterSrc) posterObserver.observe(video);
    });

    scheduleAheadVideo();
  }

  function onScroll() {
    startProgressiveLoading();
    if (scrollFrame) return;

    scrollFrame = window.requestAnimationFrame(() => {
      scrollFrame = 0;
      scheduleAheadVideo();
    });
  }

  videos.forEach((video) => {
    video.dataset.inViewport = "false";
    playbackObserver.observe(video);
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("wheel", startProgressiveLoading, { passive: true, once: true });
  window.addEventListener("touchstart", startProgressiveLoading, { passive: true, once: true });

  if (window.scrollY > 0) startProgressiveLoading();
}

function renderPublications() {
  const list = document.querySelector("#publication-list");
  const filterHost = document.querySelector("#publication-filters");
  const count = document.querySelector("#publication-count");
  const typeFilters = ["All", "Conference", "Journal"];
  const yearFilters = [
    "All years",
    ...[...new Set(publications.map((item) => item.year).filter(Boolean))].sort(
      (a, b) => Number(b) - Number(a)
    )
  ];

  renderHtml(
    filterHost,
    `
      <div class="filter-group" aria-label="Publication type filter">
        <span class="filter-label">Type</span>
        ${typeFilters
          .map(
            (filter, index) =>
              `<button type="button" aria-pressed="${index === 0}" class="${index === 0 ? "active" : ""}" data-filter-group="type" data-filter="${filter}">${filter}</button>`
          )
          .join("")}
      </div>
      <div class="filter-group" aria-label="Publication year filter">
        <span class="filter-label">Year</span>
        ${yearFilters
          .map(
            (filter, index) =>
              `<button type="button" aria-pressed="${index === 0}" class="${index === 0 ? "active" : ""}" data-filter-group="year" data-filter="${filter}">${filter}</button>`
          )
          .join("")}
      </div>
    `
  );

  // Array.sort is stable, preserving the editorial order within each priority.
  const byEdition = [...publications].sort((a, b) =>
    Number(b.year) - Number(a.year) ||
    Number(publicationVenueKey(b) === "SenSys") - Number(publicationVenueKey(a) === "SenSys")
  );
  renderHtml(list, byEdition.map(publicationMarkup).join(""));
  function updateCount(total) {
    count.textContent = `Showing ${total} selected publication${total === 1 ? "" : "s"}`;
  }
  updateCount(byEdition.length);

  filterHost.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const group = button.dataset.filterGroup;
    filterHost
      .querySelectorAll(`button[data-filter-group="${group}"]`)
      .forEach((item) => {
        item.classList.toggle("active", item === button);
        item.setAttribute("aria-pressed", String(item === button));
      });

    const activeType = filterHost.querySelector('button[data-filter-group="type"].active').dataset.filter;
    const activeYear = filterHost.querySelector('button[data-filter-group="year"].active').dataset.filter;

    let visible = 0;
    list.querySelectorAll(".publication-item").forEach((item) => {
      const matchesType = activeType === "All" || item.dataset.type === activeType;
      const matchesYear = activeYear === "All years" || item.dataset.year === activeYear;
      const shouldShow = matchesType && matchesYear;
      item.classList.toggle("is-filtered-out", !shouldShow);
      if (shouldShow) visible++;
    });
    updateCount(visible);
  });
}

function renderSimpleList(selector, items) {
  const list = document.querySelector(selector);
  renderHtml(list, items.map((item) => `<li>${item}</li>`).join(""));
}

function renderAwards() {
  const list = document.querySelector("#award-list");
  renderHtml(
    list,
    awards
      .map(
        (item) => `
          <li class="award-row${item.highlight ? " is-highlight" : ""}">
            <span class="award-years">${item.years}</span>
            <div class="award-details">
              <h3 class="award-title"><strong>${item.source ? `<a href="${item.source}" target="_blank" rel="noreferrer">${item.title}</a>` : item.title}</strong></h3>
              <p class="award-organization">${item.organization}</p>
              ${venueMarkup(item.venueKey, { ...item, year: item.years })}
            </div>
          </li>
        `
      )
      .join("")
  );
}

function setupActiveNavigation() {
  const nav = document.querySelector(".quick-nav");
  const navLinks = [...nav.querySelectorAll("a")];
  const sections = navLinks.map((link) => document.querySelector(link.hash));
  const topbar = document.querySelector(".topbar");
  let frame = 0;
  let activeSection;

  function update() {
    frame = 0;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const readingLine = Math.max(topbar.offsetHeight + 24, window.innerHeight / 4);
    const current = atBottom ? sections.at(-1) :
      sections.filter((section) => section.getBoundingClientRect().top <= readingLine).at(-1) || sections[0];
    if (current === activeSection) return;
    activeSection = current;
    navLinks.forEach((link) => {
      const active = link.hash === `#${current.id}`;
      link.classList.toggle("active", active);
      if (active) {
        link.setAttribute("aria-current", "location");
        const item = link.getBoundingClientRect();
        const bar = nav.getBoundingClientRect();
        if (item.left < bar.left) nav.scrollLeft += item.left - bar.left;
        if (item.right > bar.right) nav.scrollLeft += item.right - bar.right;
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function scheduleUpdate() {
    if (!frame) frame = window.requestAnimationFrame(update);
  }
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  update();
}

function init() {
  renderNews();
  // Research section is temporarily hidden until the content is finalized.
  // renderResearch();
  renderProjects();
  setupLazyProjectMedia();
  renderPublications();
  renderAwards();
  renderSimpleList("#grant-list", grants);
  renderSimpleList("#professional-service-list", professionalServices);
  renderSimpleList("#teaching-list", teaching);
  setupActiveNavigation();
}

document.addEventListener("DOMContentLoaded", init);
