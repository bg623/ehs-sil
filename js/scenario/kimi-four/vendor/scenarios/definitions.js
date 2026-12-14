export const SCENARIOS = [
  {
    id: 'methanol-pool-fire', code: 'M01', title: '甲醇储罐泄漏 → 液池形成 → 池火', shortTitle: '甲醇池火',
    conditions: ['30 m³', '20°C', '101.325 kPa(a)', '固定顶常压罐'],
    assist: '轮廓与淡蓝火焰结构已增强', natural: '自然外观：甲醇火焰较弱可见',
    phases: [
      { id: 'normal', at: 0, end: 0.12, name: '正常设备与库存', description: '固定顶常压罐与根部阀保持正常状态；液位为教学示意。' },
      { id: 'release', at: 0.12, end: 0.28, name: '阀后泄漏', description: '短管在根部阀后出现液流，受重力弯曲下落并产生少量飞沫。' },
      { id: 'pool', at: 0.28, end: 0.46, name: '液池形成', description: '湿润前沿从实际落点连续铺展，最终半径 1.2 m 为视觉预设。' },
      { id: 'ignition', at: 0.46, end: 0.60, name: '局部点燃', description: '液池局部表面点燃，燃烧面从明确起点逐步扩展。' },
      { id: 'development', at: 0.60, end: 0.86, name: '池火发展', description: '淡蓝火焰上升、卷吸、分裂与翻卷；低烟尘，不代表无热危险。' },
      { id: 'review', at: 0.86, end: 1.001, name: '减弱与回顾', description: '预设供料减弱，液流与地面残留分别过渡；不据此宣称隔离成功。' },
    ],
    cameras: {
      overview: { label: '总览', position: [11.8, 8, 14.8], target: [0, 2.2, 0.65] },
      leak: { label: '泄漏点', position: [4.25, 2.55, 6.15], target: [0.9, 0.82, 2.85], close: true },
      pool: { label: '液池近景', position: [4.5, 3.5, 7.4], target: [0.9, 1.35, 3.95], close: true },
      side: { label: '侧面', position: [14.5, 6, 1], target: [0, 2.1, 0.8] },
      back: { label: '背面', position: [-10.8, 7, -13.8], target: [0, 2.15, 0.4] },
      top: { label: '俯视', position: [0.01, 18.5, 0.9], target: [0, 0, 0.85] },
    },
    labels: [
      { text: '固定顶甲醇罐 · D4m / H4m', position: [0, 5.75, 0] },
      { text: 'Anchor_Leak · 阀后泄漏', position: [0.9, 1.62, 3.1], min: 0.10, scale: [2.1, 0.53, 1] },
      { text: '液池 R1.2m · 视觉预设', position: [0.9, 1.35, 4.15], min: 0.22, accent: '#e6c768', scale: [2.05, 0.51, 1] },
    ],
    anchors: { Anchor_TankBase: [0, 0.22, 0], Anchor_Leak: [0.9, 0.72, 3.08], Anchor_Pool: [0.9, 0.035, 4] },
  },
  {
    id: 'jet-fire', code: 'J01', title: '丙烷气相管线 → 定向喷放 → 喷射火', shortTitle: '丙烷喷射火',
    conditions: ['丙烷气相', '20°C', '400 kPa(a)', '25 kg 教学边界'],
    assist: '稀薄释放轮廓仅为辅助，不代表浓度', natural: '自然外观：无色释放不画成白烟',
    phases: [
      { id: 'normal', at: 0, end: 0.12, name: '正常管线', description: '主管、法兰、支架和根部隔离阀完整，喷口位置可辨认。' },
      { id: 'release', at: 0.12, end: 0.28, name: '带压释放', description: '无色气体沿既定喷口方向释放；稀薄轮廓仅为教学可见性辅助。' },
      { id: 'ignition', at: 0.28, end: 0.42, name: '喷流点火', description: '指定位置点火，火焰根部、近端混合区与喷流主轴建立关系。' },
      { id: 'development', at: 0.42, end: 0.62, name: '定向火焰发展', description: '近端保持方向与动量，远端扩展、上升并发生不规则卷吸与分裂。' },
      { id: 'steady', at: 0.62, end: 0.86, name: '稳定喷射燃烧', description: '连续供料的视觉状态；内部明暗由统一演示进度确定。' },
      { id: 'review', at: 0.86, end: 1.001, name: '预设供料减弱', description: '喷放与火焰连贯缩短减弱；不据此宣称阀门动作或残压状态。' },
    ],
    cameras: {
      overview: { label: '总览', position: [11.8, 7.2, 12.8], target: [0.8, 1.8, 0] },
      leak: { label: '法兰／喷口', position: [-3.6, 2.8, 4.3], target: [-1.1, 1.65, 0], close: true },
      side: { label: '火焰全貌', position: [2.2, 4.5, 10.8], target: [1.0, 2.2, 0] },
      back: { label: '背面', position: [2.5, 4.3, -10.5], target: [0.8, 2.0, 0] },
      top: { label: '俯视', position: [1.0, 15.5, 0.01], target: [1.0, 0, 0] },
    },
    labels: [
      { text: '主管 D0.15m · 高1.6m', position: [-3.2, 2.55, -0.2] },
      { text: 'Anchor_Nozzle · +X', anchor:'Anchor_Nozzle', min: 0.08, scale: [2.0, 0.5, 1] },
      { text: 'Anchor_Ignition', position: [0.28, 2.25, 0], min: 0.24, max: 0.48, accent: '#e6c768', scale: [1.8, 0.45, 1] },
    ],
    anchors: { Anchor_Leak: [-1.28, 1.6, 0], Anchor_Nozzle: [-1.28, 1.6, 0], Anchor_Ignition: [0.28, 1.72, 0] },
    nozzleDirection: [1, 0.06, 0],
  },
  {
    id: 'flash-fire', code: 'F01', title: '丙烷释放 → 室外云团 → 闪火', shortTitle: '室外云团闪火',
    conditions: ['丙烷气相', '20°C', '400 kPa(a)', '25 kg 教学边界'],
    assist: '青色未燃区／亮带前沿／暗暖已燃区', natural: '自然外观：隐藏无色云团辅助',
    phases: [
      { id: 'conditions', at: 0, end: 0.12, name: '释放条件', description: '辨认室外管线、泄漏锚点与预设点火位置。' },
      { id: 'cloud', at: 0.12, end: 0.28, name: '云团形成', description: '预设三维气体区域逐渐展开；轮廓不代表真实颜色、浓度或 LFL。' },
      { id: 'ignition', at: 0.28, end: 0.43, name: '指定位置点火', description: '点火位置与释放点保持空间距离，先释放、后点火。' },
      { id: 'front', at: 0.43, end: 0.64, name: '火焰前沿传播', description: '亮带从点火点穿过云团；未燃区、前沿与已燃区在同一画面区分。' },
      { id: 'consumption', at: 0.64, end: 0.80, name: '云团消耗', description: '前沿经过后辅助云团和燃烧场分别衰减，不重新循环燃烧。' },
      { id: 'review', at: 0.80, end: 1.001, name: '余燃与消散', description: '少量余燃消退并进入回顾，不推断真实隔离成功。' },
    ],
    cameras: {
      overview: { label: '总览', position: [11.5, 7.5, 12.5], target: [0.8, 1.5, 0] },
      leak: { label: '释放点', position: [-3.8, 3.0, 4.3], target: [-1.28, 1.6, 0], close: true },
      ignition: { label: '点火点', position: [5.3, 3.1, 4.4], target: [2.65, 1.52, 0.72], close: true },
      side: { label: '前沿侧面', position: [1.4, 4.1, 11.8], target: [0.9, 1.55, 0.2] },
      top: { label: '俯视', position: [0.9, 15.8, 0.21], target: [0.9, 0, 0.2] },
    },
    labels: [
      { text: 'Anchor_Leak · 释放点', position: [-1.28, 2.18, 0], scale: [2.0, 0.5, 1] },
      { text: 'Anchor_Ignition · 远端点火', position: [2.65, 2.20, 0.72], min: 0.24, accent: '#e6c768', scale: [2.2, 0.55, 1] },
      { text: '未燃区 · 辅助轮廓', position: [-2.25, 2.75, 0.9], min: 0.34, max: 0.573, cloudOnly: true, scale: [1.9, 0.48, 1] },
      { text: '前沿已通过', position: [2.65, 2.75, -0.6], min: 0.48, max: 0.74, accent: '#e6c768', scale: [1.35, 0.40, 1] },
    ],
    anchors: { Anchor_Leak: [-1.28, 1.6, 0], Anchor_Ignition: [2.65, 1.52, 0.72] },
    cloudDomain: { center: [0.9, 1.55, 0.2], half: [5.0, 1.48, 2.30] }, cloudToggle: true,
  },
  {
    id: 'vce', code: 'E01', title: '丙烷云团 → 局部拥塞管廊 → 蒸气云爆炸', shortTitle: '拥塞管廊 VCE',
    conditions: ['丙烷气相', '20°C', '400 kPa(a)', '25 kg 教学边界'],
    assist: '燃烧／压力／扬尘分层；压力环非波前计算', natural: '自然外观：不显示彩色压力球或云团',
    phases: [
      { id: 'congestion', at: 0, end: 0.12, name: '拥塞环境与释放点', description: '多层管线、立柱、横梁与少量相邻设备形成局部拥塞。' },
      { id: 'cloud', at: 0.12, end: 0.28, name: '云团形成', description: '预设云团在障碍区域展开；辅助轮廓不是浓度或可燃边界。' },
      { id: 'ignition', at: 0.28, end: 0.43, name: '明确位置点火', description: '点火起点清晰可见，主事件尚未在全区域同时点亮。' },
      { id: 'development', at: 0.43, end: 0.62, name: '预设燃烧发展', description: '三维前沿加速翻卷并产生短促膨胀；路径与节奏均为分镜。' },
      { id: 'pressure', at: 0.62, end: 0.80, name: '压力辅助与扬尘', description: '压力示意与火焰分层，短暂扬尘独立衰减；不代表超压或破坏半径。' },
      { id: 'review', at: 0.80, end: 1.001, name: '余燃与回顾', description: '主事件不重复，保留少量余燃并衰减；不演出全场破坏。' },
    ],
    cameras: {
      overview: { label: '管廊全景', position: [12.8, 8.0, 13.2], target: [0.5, 1.65, 0] },
      leak: { label: '释放点', position: [-3.8, 3.0, 4.3], target: [-1.28, 1.6, 0], close: true },
      ignition: { label: '点火位置', position: [5.0, 3.1, 4.4], target: [2.1, 1.58, 0.65], close: true },
      side: { label: '管廊侧面', position: [1.0, 4.8, 12.0], target: [0.7, 1.65, 0] },
      top: { label: '俯视', position: [0.7, 16.5, 0.01], target: [0.7, 0, 0] },
    },
    labels: [
      { text: '局部拥塞管廊', position: [-2.6, 3.85, -1.7] },
      { text: 'Anchor_Leak', position: [-1.28, 2.15, 0], scale: [1.65, 0.42, 1] },
      { text: 'Anchor_Ignition', position: [2.1, 2.28, 0.65], min: 0.24, accent: '#e6c768', scale: [1.8, 0.45, 1] },
    ],
    anchors: { Anchor_Leak: [-1.28, 1.6, 0], Anchor_Ignition: [2.1, 1.58, 0.65] },
    cloudDomain: { center: [0.7, 1.65, 0], half: [4.7, 1.62, 2.45] }, congestionDomain: { min: [-5.8, 0, -4.3], max: [5.8, 3.4, 2.6] },
    cloudToggle: true, pressureToggle: true,
  },
  {
    id: 'confined-deflagration', code: 'D01', title: '设备柜内可燃气积聚 → 受限空间爆燃', shortTitle: '柜内受限爆燃',
    conditions: ['丙烷气相', '20°C', '101.325 kPa(a)', '0.5 kg 仅记录'],
    assist: '预点火气体仅为辅助；可切换剖切观察', natural: '自然外观：金属墙板保持真实遮挡',
    phases: [
      { id: 'accumulation', at: 0, end: 0.16, name: '柜体与积聚假设', description: '外观与剖切可切换；内部释放点和预设气体区域仅作教学假设。' },
      { id: 'ignition', at: 0.16, end: 0.28, name: '柜内指定点火', description: '明确的内部位置先点燃，不是从柜外直接生成火球。' },
      { id: 'internal', at: 0.28, end: 0.44, name: '内部燃烧发展', description: '体积火焰在柜内发展，框架和内部设备保持空间遮挡。' },
      { id: 'panel', at: 0.44, end: 0.58, name: '预设开口响应', description: '活动面板围绕左侧铰链向外转动；不是结构强度或泄爆设计结果。' },
      { id: 'vent', at: 0.58, end: 0.78, name: '开口向外喷出', description: '外部火焰从真实开口沿 +Z 方向形成，与内部燃烧衔接。' },
      { id: 'review', at: 0.78, end: 1.001, name: '内外余燃与回顾', description: '内部与外部余燃分别衰减，不重复点火或循环喷出。' },
    ],
    cameras: {
      overview: { label: '总览', position: [6.7, 4.7, 8.3], target: [0, 1.55, 0.55] },
      interior: { label: '柜内近景', position: [4.7, 2.55, 1.15], target: [0, 1.45, -0.1], close: true, cutaway: true },
      ignition: { label: '内部点火', position: [3.4, 1.88, .65], target: [0.34, 1.30, 0.20], close: true, cutaway: true },
      side: { label: '开口侧面', position: [5.8, 2.8, 3.6], target: [0, 1.75, 1.0] },
      vent: { label: '喷出全貌', position: [5.7, 4.0, 9.4], target: [0, 1.8, 2.1] },
      top: { label: '俯视', position: [0.01, 11.8, 1.2], target: [0, 0, 1.2] },
    },
    labels: [
      { text: '设备柜 · 2.4×2.0×3.0m', position: [0, 3.55, 0], scale: [2.4, 0.60, 1] },
      { text: 'Anchor_Ignition · 柜内', position: [0.34, 1.90, 0.20], min: 0.12, max: 0.50, accent: '#e6c768', scale: [2.0, 0.50, 1] },
      { text: 'Anchor_Vent · +Z', anchor: 'Anchor_Vent', min: 0.36, scale: [1.9, 0.48, 1] },
    ],
    anchors: { Anchor_Leak: [-0.55, 0.84, -0.12], Anchor_Ignition: [0.34, 1.30, 0.20], Anchor_Vent: [0, 1.80, 1.04] },
    ventDirection: [0, 0, 1], cloudToggle: true, cutawayToggle: true,
  },
];

export const DEFAULT_SCENARIO = 'jet-fire';
export function scenarioById(id) { return SCENARIOS.find((scenario) => scenario.id === id) || SCENARIOS[1]; }
export function phaseIndexAt(scenario, progress) {
  const index = scenario.phases.findIndex((phase) => progress >= phase.at && progress < phase.end);
  return Math.max(0, index);
}
