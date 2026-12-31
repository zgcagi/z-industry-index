export interface SeriesTrack {
  id: string;
  code: string;
  status: 'released' | 'upcoming';
  releaseBadgeZh: string;
  releaseBadgeEn: string;
  nameZh: string;
  nameEn: string;
  capabilityZh: string;
  capabilityEn: string;
  industriesZh: string;
  industriesEn: string;
  questionZh: string;
  questionEn: string;
  metricsSummaryZh?: string;
  metricsSummaryEn?: string;
  route?: 'or';
}

export interface DomainInfo {
  key: 'chips' | 'logistics' | 'production' | 'transport' | 'math' | 'energy' | 'public_service' | 'networks';
  nameZh: string;
  nameEn: string;
  shortZh: string;
  shortEn: string;
  tasks: number;
  pct: number;
  hiddenInstances: number;
  color: string;
  exampleZh: string;
  exampleEn: string;
  scaleHighlightZh: string;
  scaleHighlightEn: string;
}

export interface SourceInfo {
  key: 'competition' | 'synthetic' | 'industrial' | 'library' | 'custom_chip';
  nameZh: string;
  nameEn: string;
  tasks: number;
  publicInstances: number;
  hiddenInstances: number;
  optZii: number;
  optExternal: number;
  planTargets: number;
  publishedTargets: number;
  boundTargets: number;
  descZh: string;
  descEn: string;
}

export interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  orgZh: string;
  orgEn: string;
  region: 'international' | 'domestic';
  openness: 'proprietary' | 'open_weights';
  ziiOrScore: number;
  meanCredit: number;
  feasible: number;
  feasiblePct: number;
  hits: number;
  hitsPct: number;
  fullyFeasible: number;
  fullPass: number;
  within5Once?: number;
  within5All?: number;
  tokensM: number | null;
  estUsd: number | null;
  medianTimePct: number | null;
  timeouts488: number | null;
  isCalibrationAnchor?: boolean;
  deliverySavingsVsLsPct: number;
  groundSavingsVsLsPct: number | null;
  domainHits: Record<DomainInfo['key'], number>;
}

export const ZII_SERIES_TRACKS: SeriesTrack[] = [
  {
    id: 'or',
    code: 'ZII-OR',
    status: 'released',
    releaseBadgeZh: '首期发布 · v1.0',
    releaseBadgeEn: 'Release 01 · Live',
    nameZh: '运筹优化',
    nameEn: 'Operations Research',
    capabilityZh: '模型为每道题编写可反复使用的求解程序，在多批未公开新数据上限时满足业务约束并优化成本或产出',
    capabilityEn: 'Agents author reusable solver programs tested offline on unseen instance batches under strict deadlines and business rules',
    industriesZh: '芯片设计、物流供应链、交通运输、生产制造、能源电力、公共服务、通信网络',
    industriesEn: 'EDA & Chips, Logistics, Transport, Manufacturing, Power Grids, Healthcare & Telecom',
    questionZh: '面对每日波动的数千笔订单或机队排班，同一套程序能否持续按时交付合规且更低成本的方案？',
    questionEn: 'When orders and capacities shift daily, can one solver program consistently deliver feasible, lower-cost schedules on time?',
    metricsSummaryZh: '8 大领域 · 82 道题 · 511 个盲测实例 · 9 款大模型实测',
    metricsSummaryEn: '8 Domains · 82 Tasks · 511 Hidden Instances · 9 Frontier Systems',
    route: 'or',
  },
  {
    id: 'design',
    code: 'ZII-Design',
    status: 'upcoming',
    releaseBadgeZh: '后续方向 · 企业共建征集中',
    releaseBadgeEn: 'Upcoming · Call for Partners',
    nameZh: '工程设计',
    nameEn: 'Engineering Design',
    capabilityZh: '根据多维工程指标需求设计机械结构、气动外形或电路拓扑，并通过专业求解器独立验证性能',
    capabilityEn: 'Synthesize structural, aerodynamic, or circuit designs from engineering specs with independent solver verification',
    industriesZh: '航空航天、高端装备机械、建筑结构、模拟/射频电路',
    industriesEn: 'Aerospace, Mechanical Equipment, Structural Engineering, Circuit Design',
    questionZh: '典型业务问题：如何设计同时满足气动载荷、刚度安全裕度与制造工艺约束的轻量化机翼结构？',
    questionEn: 'Representative Challenge: How to design a lightweight wing structure meeting aerodynamic load and manufacturing constraints?',
  },
  {
    id: 'simulation',
    code: 'ZII-Sim',
    status: 'upcoming',
    releaseBadgeZh: '后续方向 · 企业共建征集中',
    releaseBadgeEn: 'Upcoming · Call for Partners',
    nameZh: '建模与仿真',
    nameEn: 'Modeling & Simulation',
    capabilityZh: '建立高保真多物理场或系统动力学模型，准确网格化并模拟复杂边界与极端工况下的系统响应',
    capabilityEn: 'Build multi-physics numerical models, mesh geometries, and simulate system responses across operating regimes',
    industriesZh: '集成电路热/电分析、新能源汽车、水利水电、化工过程',
    industriesEn: 'IC Thermal/EM Analysis, Automotive CAE, Hydraulic Engineering, Process Industry',
    questionZh: '典型业务问题：流片前，如何高精度快速算出 2.5D 多芯粒封装在满载工况下的三维瞬态温度分布？',
    questionEn: 'Representative Challenge: Before tape-out, how to accurately simulate full-load 3D thermal distribution across a chiplet package?',
  },
  {
    id: 'control',
    code: 'ZII-Control',
    status: 'upcoming',
    releaseBadgeZh: '后续方向 · 企业共建征集中',
    releaseBadgeEn: 'Upcoming · Call for Partners',
    nameZh: '实时反馈控制',
    nameEn: 'Real-Time Feedback Control',
    capabilityZh: '设计闭环控制律与模型预测控制（MPC）策略，根据传感器反馈持续调节，在强扰动下保持安全稳定',
    capabilityEn: 'Design closed-loop and MPC control policies that maintain stability and safety margins under external disturbances',
    industriesZh: '新能源风电/电网、现代化工、轨道交通列车控制、精密制造',
    industriesEn: 'Wind & Power Grids, Chemical Plants, Rail Transit Control, Precision Motion',
    questionZh: '典型业务问题：强阵风突变冲击下，如何毫秒级协同调节风机叶片变桨角度与转矩以稳住转速并抑制载荷？',
    questionEn: 'Representative Challenge: Under sudden wind gusts, how to coordinate blade pitch and torque to stabilize rotor speed?',
  },
  {
    id: 'diagnosis',
    code: 'ZII-Diag',
    status: 'upcoming',
    releaseBadgeZh: '后续方向 · 企业共建征集中',
    releaseBadgeEn: 'Upcoming · Call for Partners',
    nameZh: '故障诊断与恢复',
    nameEn: 'Fault Diagnosis & Recovery',
    capabilityZh: '基于大规模多源时序监测与日志数据快速定位根因故障，执行隔离修复并完成闭环回归复测',
    capabilityEn: 'Localize root causes from telemetry and logs, execute safe remediation, and verify full service recovery',
    industriesZh: '云计算基础设施、电信核心网、钢铁冶金连续产线、智能制造',
    industriesEn: 'Cloud Infrastructure, Telecom Core Networks, Steel Rolling Lines, Smart Factories',
    questionZh: '典型业务问题：核心云服务升级后出现间歇性长尾超时，如何在千级微服务依赖中精准排查根因并无损恢复？',
    questionEn: 'Representative Challenge: After a cloud rollout causes tail-latency spikes, how to pinpoint the root cause and recover safely?',
  },
];

export const ZII_OR_DOMAINS: DomainInfo[] = [
  {
    key: 'chips',
    nameZh: '芯片设计与制造',
    nameEn: 'Chip Design & Manufacturing',
    shortZh: '芯片设计',
    shortEn: 'Chips & EDA',
    tasks: 18,
    pct: 22.0,
    hiddenInstances: 102,
    color: '#1D4ED8',
    exampleZh: '标准单元布局、3D 全局/详细布线、2.5D 芯粒划分、DFT 扫描链与晶圆光刻指派',
    exampleEn: 'Standard-cell placement, 3D global/detailed routing, 2.5D chiplets, DFT scan chains & fab matching',
    scaleHighlightZh: '单套最高 217 万个标准单元、223 万条线网（ISPD 竞赛与自研芯片全流程）',
    scaleHighlightEn: 'Up to 2.17M cells and 2.23M nets per instance across placement, routing & lithography',
  },
  {
    key: 'logistics',
    nameZh: '物流与供应链',
    nameEn: 'Logistics & Supply Chain',
    shortZh: '物流',
    shortEn: 'Logistics',
    tasks: 14,
    pct: 17.1,
    hiddenInstances: 90,
    color: '#0F766E',
    exampleZh: '城配到店预约、两次交验载重均衡、三维多站装车、班轮舱盖配载与大宗气体库存路径',
    exampleEn: 'Urban delivery appointments, two-visit load balance, 3D truck loading, liner stowage & bulk gas IRP',
    scaleHighlightZh: '单套最高 1,485 家门店双次预约、8,252 笔建材订单与异构车队三维车厢避障装载',
    scaleHighlightEn: 'Up to 1,485 dual-visit stores, 8,252 building-material orders & 3D heterogeneous loading',
  },
  {
    key: 'production',
    nameZh: '生产制造',
    nameEn: 'Production & Manufacturing',
    shortZh: '生产制造',
    shortEn: 'Production',
    tasks: 12,
    pct: 14.6,
    hiddenInstances: 81,
    color: '#C25E28',
    exampleZh: '含缺陷板材三阶段二维裁切、多产线工单拖期排程、特钢多炉配料、3D 打印粉床嵌套与主轴动平衡',
    exampleEn: 'Defect-aware 2D panel cutting, multi-line order tardiness, specialty-steel charge & 3D powder-bed nesting',
    scaleHighlightZh: '覆盖离散排程、三维几何排样与半定/二阶锥混合整数精密制造校准（MISDP/MISOCP）',
    scaleHighlightEn: 'Spans discrete shop scheduling, 3D polycube nesting & MISDP/MISOCP mechanical calibration',
  },
  {
    key: 'transport',
    nameZh: '交通运输',
    nameEn: 'Transportation',
    shortZh: '交通运输',
    shortEn: 'Transport',
    tasks: 12,
    pct: 14.6,
    hiddenInstances: 67,
    color: '#2E6F9E',
    exampleZh: '高铁四周联排与车底周转、枢纽站咽喉进路重排、航司机型指派联保、机场过站监装接力与干线绿波',
    exampleEn: 'HSR corridor timetabling, rail hub route allocation, airline fleet connections & airport ground relay',
    scaleHighlightZh: '单套最高 100 对往返高铁列车、1.21 万条备选时刻路径与 2,573 架次航班地面保障接力',
    scaleHighlightEn: 'Up to 100 round-trip HSR trains, 12.1K candidate paths & 2,573 aircraft ground-handling turns',
  },
  {
    key: 'math',
    nameZh: '数学优化',
    nameEn: 'Mathematical Optimization',
    shortZh: '数学优化',
    shortEn: 'Math Opt',
    tasks: 8,
    pct: 9.8,
    hiddenInstances: 56,
    color: '#6D597A',
    exampleZh: '非凸混合整数二次规划（QPLIB）、双层整数规划（BOBILib）、图树深/孪生宽度分解、加权 MaxSAT 与伪布尔优化',
    exampleEn: 'Nonconvex MIQP (QPLIB), bilevel MIP (BOBILib), graph treedepth/twin-width, MaxSAT & Pseudo-Boolean',
    scaleHighlightZh: '精选国际权威数学规划标准库与 PACE 图论算法竞赛高难组合结构实例',
    scaleHighlightEn: 'Curated from QPLIB, BOBILib, PACE 2020/2023, MaxSAT Evaluation & PB24 benchmarks',
  },
  {
    key: 'energy',
    nameZh: '能源及过程工业',
    nameEn: 'Energy & Process Industry',
    shortZh: '能源工业',
    shortEn: 'Energy',
    tasks: 7,
    pct: 8.5,
    hiddenInstances: 52,
    color: '#16796F',
    exampleZh: '安全约束交流最优潮流（ARPA-E SCOPF）、PGLib 多时段机组组合、GasLib 天然气管网与情景树水火电调度',
    exampleEn: 'Security-constrained AC-OPF (ARPA-E), PGLib unit commitment, GasLib compressor MINLP & hydrothermal SDDP',
    scaleHighlightZh: '电网单套最高 1.68 万个节点、2.3 万条支路与 238 类 N-1 预想故障安全校核',
    scaleHighlightEn: 'Power grids up to 16.8K buses, 23K branches and 238 N-1 contingency security checks',
  },
  {
    key: 'public_service',
    nameZh: '公共服务调度',
    nameEn: 'Public Service Scheduling',
    shortZh: '公共服务',
    shortEn: 'Public Service',
    tasks: 7,
    pct: 8.5,
    hiddenInstances: 40,
    color: '#C84B6B',
    exampleZh: '综合医疗排程（IHTC-2024）、多团队手术室排程、多周护士排班（INRC-II）、高校与高中教务排课及体育赛程',
    exampleEn: 'Integrated healthcare (IHTC-2024), operating rooms, nurse rostering (INRC-II), university & sports timetabling',
    scaleHighlightZh: '融合病房床位、手术室时段、医护资质连续出勤与大规模多约束教务选课分班',
    scaleHighlightEn: 'Couples ward capacity, operating-theater blocks, multi-week nurse shifts & student sectioning',
  },
  {
    key: 'networks',
    nameZh: '通信与网络',
    nameEn: 'Telecom & Networks',
    shortZh: '网络',
    shortEn: 'Networks',
    tasks: 4,
    pct: 4.9,
    hiddenInstances: 23,
    color: '#7C5AC2',
    exampleZh: 'ROADEF 2026 检修期骨干网分段路由、SNDlib 抗毁电信网设计、低轨卫星星座点波束划分与边缘服务链',
    exampleEn: 'ROADEF 2026 segment routing under maintenance, SNDlib survivable backbone, LEO satellite beams & edge chains',
    scaleHighlightZh: '涵盖数万条链路字典序最大负载控制、单链路故障 100% 抗毁保护与联合机会约束',
    scaleHighlightEn: 'Covers high-dimensional lexicographic link-load control, single-link survivability & JCCP',
  },
];

export const ZII_OR_SOURCES: SourceInfo[] = [
  {
    key: 'competition',
    nameZh: '国际顶级竞赛',
    nameEn: 'International Competitions',
    tasks: 23,
    publicInstances: 43,
    hiddenInstances: 143,
    optZii: 0,
    optExternal: 7,
    planTargets: 74,
    publishedTargets: 62,
    boundTargets: 0,
    descZh: '源自 ROADEF、ISPD、ITC、IHTC、INRC-II、XHSTT、ARPA-E GO、PACE、VeRoLog 等赛事，其中 12 题经多轮 3 小时扩展搜索刷紧已知最优参考方案',
    descEn: 'From ROADEF, ISPD, ITC, IHTC, INRC-II, XHSTT, ARPA-E GO, PACE & VeRoLog; 12 tasks tightened via extended 3-hour multi-trial search',
  },
  {
    key: 'synthetic',
    nameZh: '精选合成运筹',
    nameEn: 'Synthetic Optimization',
    tasks: 19,
    publicInstances: 38,
    hiddenInstances: 130,
    optZii: 130,
    optExternal: 0,
    planTargets: 0,
    publishedTargets: 0,
    boundTargets: 0,
    descZh: '130 个隐藏实例 100% 具备严格数学最优性证明（零间隙），并经频次对称化与捷径筛查防止生成痕迹泄露',
    descEn: 'All 130 hidden instances carry mathematically certified optima (zero gap) and undergo shortcut & frequency-leakage screening',
  },
  {
    key: 'industrial',
    nameZh: '真实工业项目',
    nameEn: 'Industrial Projects',
    tasks: 16,
    publicInstances: 32,
    hiddenInstances: 96,
    optZii: 0,
    optExternal: 0,
    planTargets: 96,
    publishedTargets: 0,
    boundTargets: 0,
    descZh: '依据合作企业与一线实践业务规则构建，96 个隐藏实例均配独立数学下界证书（88 例最优间隙 ≤2%，全部 <2.93%）',
    descEn: 'Built from operating rules supplied by companies and practitioners; all 96 instances paired with lower bounds (88 within ≤2% of optimum, all <2.93%)',
  },
  {
    key: 'library',
    nameZh: '权威标准问题库',
    nameEn: 'Problem Libraries',
    tasks: 14,
    publicInstances: 27,
    hiddenInstances: 89,
    optZii: 1,
    optExternal: 27,
    planTargets: 6,
    publishedTargets: 19,
    boundTargets: 36,
    descZh: '选自 PGLib、GasLib、QPLIB、BOBILib、MINLPLib、MIPLIB、SNDlib、MaxSAT 等权威库，严格保持原输入、约束与目标一致',
    descEn: 'Selected from PGLib, GasLib, QPLIB, BOBILib, MINLPLib, MIPLIB, SNDlib & MaxSAT with exact original inputs, constraints and objectives',
  },
  {
    key: 'custom_chip',
    nameZh: '自研芯片设计专项',
    nameEn: 'Custom Chip Tasks',
    tasks: 10,
    publicInstances: 20,
    hiddenInstances: 53,
    optZii: 23,
    optExternal: 0,
    planTargets: 30,
    publishedTargets: 0,
    boundTargets: 0,
    descZh: '面向 2.5D Chiplet 中介层、异构 FPGA、HLS 综合、DFT 扫描链、光刻四维指派与高速 PCB 等核心 EDA 环节构建',
    descEn: 'Custom EDA tasks spanning 2.5D chiplets, column-striped FPGAs, HLS binding, DFT scan chains, fab lithography & high-speed PCB routing',
  },
];

// Official Table 1, Figure 4, Table 3, Figure 7 & Table 4 from ZII-OR Technical Report (Dec 2026)
export const ZII_OR_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    id: 'gpt-6.3-astra',
    name: 'GPT-6.3 Astra',
    orgZh: '国外前沿闭源',
    orgEn: 'International · Proprietary',
    region: 'international',
    openness: 'proprietary',
    ziiOrScore: 58.41,
    meanCredit: 61.12,
    feasible: 500,
    feasiblePct: 97.8,
    hits: 127,
    hitsPct: 24.9,
    fullyFeasible: 75,
    fullPass: 1,
    within5Once: 56,
    within5All: 16,
    tokensM: 29.43,
    estUsd: 23.81,
    medianTimePct: 97.6,
    timeouts488: 5,
    deliverySavingsVsLsPct: 25.8,
    groundSavingsVsLsPct: 34.9,
    domainHits: {
      chips: 24,
      logistics: 24,
      production: 34,
      transport: 8,
      math: 28,
      energy: 3,
      public_service: 4,
      networks: 2,
    },
  },
  {
    rank: 2,
    id: 'gpt-6.2-sol',
    name: 'GPT-6.2 Sol',
    orgZh: '国外前沿闭源',
    orgEn: 'International · Proprietary',
    region: 'international',
    openness: 'proprietary',
    ziiOrScore: 35.10,
    meanCredit: 35.15,
    feasible: 465,
    feasiblePct: 91.0,
    hits: 27,
    hitsPct: 5.3,
    fullyFeasible: 68,
    fullPass: 0,
    within5Once: 33,
    within5All: 7,
    tokensM: 35.75,
    estUsd: 8.75,
    medianTimePct: 96.0,
    timeouts488: 5,
    deliverySavingsVsLsPct: 16.2,
    groundSavingsVsLsPct: 17.5,
    domainHits: {
      chips: 5,
      logistics: 1,
      production: 1,
      transport: 4,
      math: 10,
      energy: 3,
      public_service: 1,
      networks: 2,
    },
  },
  {
    rank: 3,
    id: 'gemini-4-neon',
    name: 'Gemini 4 Neon (High)',
    orgZh: '国外前沿闭源',
    orgEn: 'International · Proprietary',
    region: 'international',
    openness: 'proprietary',
    ziiOrScore: 29.72,
    meanCredit: 32.56,
    feasible: 433,
    feasiblePct: 84.7,
    hits: 27,
    hitsPct: 5.3,
    fullyFeasible: 59,
    fullPass: 0,
    tokensM: null,
    estUsd: null,
    medianTimePct: null,
    timeouts488: null,
    deliverySavingsVsLsPct: 21.0,
    groundSavingsVsLsPct: -577.8,
    domainHits: {
      chips: 11,
      logistics: 1,
      production: 2,
      transport: 0,
      math: 12,
      energy: 0,
      public_service: 1,
      networks: 0,
    },
  },
  {
    rank: 4,
    id: 'deepseek-1214',
    name: 'DeepSeek-1214',
    orgZh: '国内 · 开源权重',
    orgEn: 'Domestic · Open Weights',
    region: 'domestic',
    openness: 'open_weights',
    ziiOrScore: 13.63,
    meanCredit: 9.77,
    feasible: 380,
    feasiblePct: 74.4,
    hits: 6,
    hitsPct: 1.2,
    fullyFeasible: 54,
    fullPass: 0,
    tokensM: 37.37,
    estUsd: null,
    medianTimePct: 90.7,
    timeouts488: 30,
    isCalibrationAnchor: true,
    deliverySavingsVsLsPct: -7.2,
    groundSavingsVsLsPct: -122.7,
    domainHits: {
      chips: 3,
      logistics: 0,
      production: 0,
      transport: 0,
      math: 1,
      energy: 0,
      public_service: 0,
      networks: 2,
    },
  },
  {
    rank: 5,
    id: 'minimax-m4',
    name: 'MiniMax-M4',
    orgZh: '国内 · 开源权重',
    orgEn: 'Domestic · Open Weights',
    region: 'domestic',
    openness: 'open_weights',
    ziiOrScore: 10.96,
    meanCredit: 12.91,
    feasible: 395,
    feasiblePct: 77.3,
    hits: 11,
    hitsPct: 2.2,
    fullyFeasible: 50,
    fullPass: 0,
    tokensM: 15.69,
    estUsd: null,
    medianTimePct: 76.9,
    timeouts488: 27,
    deliverySavingsVsLsPct: -9.3,
    groundSavingsVsLsPct: 10.0,
    domainHits: {
      chips: 2,
      logistics: 0,
      production: 0,
      transport: 0,
      math: 7,
      energy: 0,
      public_service: 0,
      networks: 2,
    },
  },
  {
    rank: 6,
    id: 'hy4',
    name: 'HY4',
    orgZh: '国内 · 商业闭源',
    orgEn: 'Domestic · Proprietary',
    region: 'domestic',
    openness: 'proprietary',
    ziiOrScore: 9.84,
    meanCredit: 9.29,
    feasible: 378,
    feasiblePct: 74.0,
    hits: 7,
    hitsPct: 1.4,
    fullyFeasible: 47,
    fullPass: 0,
    tokensM: 13.97,
    estUsd: null,
    medianTimePct: 88.7,
    timeouts488: 29,
    deliverySavingsVsLsPct: -52.1,
    groundSavingsVsLsPct: -26.9,
    domainHits: {
      chips: 0,
      logistics: 0,
      production: 0,
      transport: 0,
      math: 5,
      energy: 0,
      public_service: 0,
      networks: 2,
    },
  },
  {
    rank: 7,
    id: 'kimi-k3.1-pro',
    name: 'Kimi K3.1 Pro',
    orgZh: '国内 · 开源权重',
    orgEn: 'Domestic · Open Weights',
    region: 'domestic',
    openness: 'open_weights',
    ziiOrScore: 9.59,
    meanCredit: 9.27,
    feasible: 380,
    feasiblePct: 74.4,
    hits: 7,
    hitsPct: 1.4,
    fullyFeasible: 45,
    fullPass: 0,
    tokensM: 16.37,
    estUsd: null,
    medianTimePct: 94.2,
    timeouts488: 46,
    deliverySavingsVsLsPct: -4.1,
    groundSavingsVsLsPct: null,
    domainHits: {
      chips: 0,
      logistics: 0,
      production: 0,
      transport: 0,
      math: 5,
      energy: 0,
      public_service: 0,
      networks: 2,
    },
  },
  {
    rank: 8,
    id: 'glm-5.4',
    name: 'GLM-5.4',
    orgZh: '国内 · 开源权重',
    orgEn: 'Domestic · Open Weights',
    region: 'domestic',
    openness: 'open_weights',
    ziiOrScore: 9.02,
    meanCredit: 9.12,
    feasible: 370,
    feasiblePct: 72.4,
    hits: 5,
    hitsPct: 1.0,
    fullyFeasible: 48,
    fullPass: 0,
    tokensM: 21.06,
    estUsd: null,
    medianTimePct: 85.1,
    timeouts488: 46,
    deliverySavingsVsLsPct: -19.3,
    groundSavingsVsLsPct: -6.1,
    domainHits: {
      chips: 1,
      logistics: 1,
      production: 0,
      transport: 0,
      math: 2,
      energy: 0,
      public_service: 0,
      networks: 1,
    },
  },
  {
    rank: 9,
    id: 'qwen4-max',
    name: 'Qwen4 Max',
    orgZh: '国内 · 商业闭源',
    orgEn: 'Domestic · Proprietary',
    region: 'domestic',
    openness: 'proprietary',
    ziiOrScore: 8.41,
    meanCredit: 9.04,
    feasible: 370,
    feasiblePct: 72.4,
    hits: 7,
    hitsPct: 1.4,
    fullyFeasible: 45,
    fullPass: 0,
    tokensM: 19.90,
    estUsd: null,
    medianTimePct: 94.4,
    timeouts488: 68,
    deliverySavingsVsLsPct: -1.9,
    groundSavingsVsLsPct: -33.7,
    domainHits: {
      chips: 0,
      logistics: 0,
      production: 0,
      transport: 0,
      math: 6,
      energy: 0,
      public_service: 0,
      networks: 1,
    },
  },
];

// Development time progression (656 runs across 82 tasks, Paper §6.5)
export const DEV_TIME_CHECKPOINTS = [
  { minutes: 15, meanCredit: 5.51 },
  { minutes: 30, meanCredit: 11.51 },
  { minutes: 60, meanCredit: 15.38 },
  { minutes: 90, meanCredit: 17.46 },
  { minutes: 120, meanCredit: 19.21 },
];

// Offline execution time sensitivity on 16 industrial tasks (96 hidden instances, Paper §6.5)
export const EXEC_LIMIT_REPLAY = [
  { seconds: 300, label: '5 min (300s)', astraCredit: 51.61, astraFeasible: 96, solCredit: 25.29, solFeasible: 94 },
  { seconds: 900, label: '15 min (900s)', astraCredit: 53.64, astraFeasible: 96, solCredit: 27.10, solFeasible: 94 },
  { seconds: 1800, label: '30 min (1800s)', astraCredit: 54.74, astraFeasible: 96, solCredit: 31.76, solFeasible: 96 },
];

// Operating cost comparison cases (Paper Table 3 & Slide 9)
export const OPERATING_COST_CASES = [
  {
    id: 'delivery',
    titleZh: '建材预约配送协同调度',
    titleEn: 'Building Materials Appointment Delivery',
    workloadZh: '8,252 笔订单（6 批未公开盲测实例合计 · 模拟元）',
    workloadEn: '8,252 Orders across 6 Hidden Workloads (Simulated CNY)',
    savingVsLocalSearchPct: 25.8,
    savingVsCpSatPct: 25.7,
    noteZh: '9 款参评系统中全部优于简单固定配对规则（599.6 万），但仅前 3 款（Astra / Neon / Sol）优于传统局部搜索与 CP-SAT 修复基线。',
    noteEn: 'All 9 systems beat a simple fixed-pair dispatch rule (5.996M), but only 3 systems (Astra, Neon, Sol) outperformed Local Search and CP-SAT repair.',
    bars: [
      { labelZh: '简单派单规则 (Dispatch Rule)', labelEn: 'Simple Dispatch Rule', value: 5995585, displayZh: '599.6 万', displayEn: '5.996M', kind: 'rule' },
      { labelZh: '传统局部搜索 (Local Search)', labelEn: 'Simulated Annealing Local Search', value: 1767926, displayZh: '176.8 万', displayEn: '1.768M', kind: 'baseline' },
      { labelZh: 'CP-SAT 邻域修复 (CP-SAT Repair)', labelEn: 'CP-SAT Neighborhood Repair', value: 1765119, displayZh: '176.5 万', displayEn: '1.765M', kind: 'baseline' },
      { labelZh: '次名模型 (GPT-6.2 Sol)', labelEn: 'Runner-up (GPT-6.2 Sol)', value: 1481326, displayZh: '148.1 万', displayEn: '1.481M', kind: 'runnerup' },
      { labelZh: '第三名模型 (Gemini 4 Neon)', labelEn: '3rd Place (Gemini 4 Neon)', value: 1396779, displayZh: '139.7 万', displayEn: '1.397M', kind: 'runnerup' },
      { labelZh: '榜首模型 (GPT-6.3 Astra)', labelEn: 'Top System (GPT-6.3 Astra)', value: 1312141, displayZh: '131.2 万', displayEn: '1.312M', kind: 'winner' },
    ],
  },
  {
    id: 'ground-handling',
    titleZh: '枢纽机场过站地面保障接力',
    titleEn: 'Airport Turnaround Ground Handling',
    workloadZh: '2,573 架次过站航班（6 批未公开盲测实例合计 · 计费单位）',
    workloadEn: '2,573 Aircraft Turns across 6 Hidden Workloads (Task Fee Units)',
    savingVsLocalSearchPct: 34.9,
    savingVsCpSatPct: 34.7,
    noteZh: '同一名具备资质的员工需连续负责监卸与监装并满足吃饭与交接间隔；Astra 在全部 6 批隐藏数据上均稳定比 CP-SAT 修复降低 30.4%–40.0% 成本。',
    noteEn: 'The same qualified supervisor must cover unloading and loading under break and handover rules; Astra beat CP-SAT repair by 30.4%–40.0% on every instance.',
    bars: [
      { labelZh: '简单先到先派规则 (Dispatch Rule)', labelEn: 'First-Available Rule', value: 570907, displayZh: '57.1 万', displayEn: '570.9K', kind: 'rule' },
      { labelZh: '传统局部搜索 (Local Search)', labelEn: 'Simulated Annealing Local Search', value: 273790, displayZh: '27.4 万', displayEn: '273.8K', kind: 'baseline' },
      { labelZh: 'CP-SAT 邻域修复 (CP-SAT Repair)', labelEn: 'CP-SAT Neighborhood Repair', value: 273052, displayZh: '27.3 万', displayEn: '273.1K', kind: 'baseline' },
      { labelZh: '次名模型 (GPT-6.2 Sol)', labelEn: 'Runner-up (GPT-6.2 Sol)', value: 225913, displayZh: '22.6 万', displayEn: '225.9K', kind: 'runnerup' },
      { labelZh: '榜首模型 (GPT-6.3 Astra)', labelEn: 'Top System (GPT-6.3 Astra)', value: 178178, displayZh: '17.8 万', displayEn: '178.2K', kind: 'winner' },
    ],
  },
];

export const ZII_OR_BIBTEX = `@techreport{zii_or_2026,
  title       = {ZII Z-Industry-Index: Evaluating AI for Industrial Operations Research (ZII-OR)},
  author      = {Guan, Haoxiang and He, Jiyan and Li, Yatao and Liu, Ying and Liu, Yu and Ren, Xiaoming and Wei, Chuyang and Xie, Yantai and Zhao, Wanghongxuan and Zhu, Minghang and Zhu, Wenhui},
  institution = {Zhongguancun Academy and Zhongguancun Institute of Artificial Intelligence},
  year        = {2026},
  month       = dec,
  note        = {ZII Technical Report, Release 01 (82 Tasks across 8 Industrial Domains)}
}`;
