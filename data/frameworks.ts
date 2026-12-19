import type { DomainId, Framework, FrameworkDomain, PillarId } from '../types';

export const domains: FrameworkDomain[] = [
  {
    id: 'strategy',
    index: 1,
    name: '战略与竞争',
    en: 'STRATEGY',
    tone: '#2b5f8a',
    desc: '看清战场：我们在哪个市场，靠什么赢。',
  },
  {
    id: 'analysis',
    index: 2,
    name: '分析与解题',
    en: 'ANALYSIS',
    tone: '#2c7a72',
    desc: '把一团乱麻，拆成能干活的小问题。',
  },
  {
    id: 'decision',
    index: 3,
    name: '决策与判断',
    en: 'DECISION',
    tone: '#c8862c',
    desc: '在信息不全的时候，仍然做出可解释的选择。',
  },
  {
    id: 'system',
    index: 4,
    name: '系统与复杂',
    en: 'SYSTEMS',
    tone: '#6b5b8f',
    desc: '看见结构、延迟和回路，而不是只看见事件。',
  },
  {
    id: 'innovation',
    index: 5,
    name: '创新与增长',
    en: 'GROWTH',
    tone: '#b0432b',
    desc: '用最小成本验证假设，让增长自己转起来。',
  },
  {
    id: 'org',
    index: 6,
    name: '组织与执行',
    en: 'EXECUTION',
    tone: '#5a6b3c',
    desc: '目标、责任、节奏，把结论变成动作。',
  },
  {
    id: 'cognition',
    index: 7,
    name: '认知与沟通',
    en: 'COGNITION',
    tone: '#8a6a3f',
    desc: '想得清、讲得懂、被记住。',
  },
];

const f = (
  no: number,
  name: string,
  domain: DomainId,
  oneLiner: string,
  pillarFit: PillarId[]
): Framework => ({
  id: `fw-${String(no).padStart(3, '0')}`,
  no,
  name,
  domain,
  oneLiner,
  pillarFit,
});

export const frameworks: Framework[] = [
  // ── 战略与竞争 1-15
  f(1, 'SWOT 分析', 'strategy', '内外四象限，先看清盘面再定动作', ['product', 'ops']),
  f(2, 'PEST / PESTEL', 'strategy', '政策、经济、社会、技术的外部扫描', ['ops']),
  f(3, '波特五力', 'strategy', '五种力量决定这个行业赚钱有多难', ['ops']),
  f(4, '波特价值链', 'strategy', '从研发到交付，每一环都找成本与价值', ['cost', 'product']),
  f(5, '通用战略三选一', 'strategy', '成本领先、差异化、聚焦，只能选一个主攻', ['ops']),
  f(6, '蓝海战略 / 价值曲线', 'strategy', '做减、加、乘、除，换一条不那么挤的赛道', ['ops']),
  f(7, '商业模式画布', 'strategy', '九宫格讲清：谁付钱、凭什么付、成本在哪', ['ops']),
  f(8, '安索夫矩阵', 'strategy', '老品新市 / 新品老市，四条增长路径选一条', ['product']),
  f(9, 'BCG 增长—份额矩阵', 'strategy', '明星、金牛、瘦狗，资源该怎么分', ['cost']),
  f(10, '三层面增长', 'strategy', '守住主业、建新业务、埋下种子', ['ops']),
  f(11, '核心竞争力', 'strategy', '别人学不会、也搬不走的那一段本事', ['ops']),
  f(12, '定位理论', 'strategy', '在客户脑子里，占住一个词', ['ops']),
  f(13, '战略地图 / 平衡计分卡', 'strategy', '财务、客户、流程、学习四层因果链', ['ops']),
  f(14, '竞争对标 Benchmarking', 'strategy', '拿同行最好的做法当尺子，不当结论', ['cost']),
  f(15, '微笑曲线', 'strategy', '两端研发与品牌拿走更多利润', ['product', 'ops']),

  // ── 分析与解题 16-30
  f(16, 'MECE 原则', 'analysis', '不重不漏地切开问题，是分析的第一道功', ['cost', 'product']),
  f(17, '逻辑树 / 议题树', 'analysis', '把大问题拆成能派活的小问题', ['cost', 'product']),
  f(18, '5Why 分析法', 'analysis', '连问五次，别停在"操作失误"', ['cost', 'tools']),
  f(19, '鱼骨图（因果图）', 'analysis', '人、机、料、法、环，把原因找全', ['cost', 'tools']),
  f(20, '金字塔原理', 'analysis', '结论先行，上层统率下层', ['ops', 'cost']),
  f(21, 'PDCA 循环', 'analysis', '计划、执行、检查、改进，转起来才叫管理', ['ops', 'cost']),
  f(22, 'DMAIC', 'analysis', '定义、测量、分析、改进、控制', ['cost']),
  f(23, '8D 八步法', 'analysis', '从围堵到防再发，问题不过夜', ['cost']),
  f(24, '80/20 帕累托', 'analysis', '少数关键项，决定大部分结果', ['cost', 'product']),
  f(25, '头脑风暴', 'analysis', '先要数量，再要质量', ['ops']),
  f(26, '作业成本法 ABC', 'analysis', '按资源动因，把间接费用分到产品、客户、订单', ['cost', 'product']),
  f(27, '假设驱动分析', 'analysis', '先猜结论，再去找证据推翻它', ['cost', 'product']),
  f(28, '差异分析（价差 / 量差）', 'analysis', '先把差异拆成"价格"和"用量"两半', ['cost', 'product']),
  f(29, '敏感性分析', 'analysis', '哪个变量一变，结论就崩', ['product', 'tools']),
  f(30, '盈亏平衡分析', 'analysis', '卖多少才不亏，是报价的第一道底线', ['product']),

  // ── 决策与判断 31-44
  f(31, '决策树', 'decision', '把选择、概率和结果画成一棵树', ['product']),
  f(32, '成本效益分析', 'decision', '划算不划算，先算账再表态', ['product', 'ops']),
  f(33, '机会成本', 'decision', '选了 A，就等于放弃了 B 的全部收益', ['product']),
  f(34, '沉没成本', 'decision', '已经花掉的，不该影响下一步', ['product', 'cost']),
  f(35, '边际思维', 'decision', '只看"再多做一单"的增量', ['product', 'cost']),
  f(36, '期望值决策', 'decision', '概率乘结果，别只盯着最好情况', ['product']),
  f(37, '加权评分法', 'decision', '多指标打分，权重先公开', ['ops', 'tools']),
  f(38, '影响—难度矩阵', 'decision', '先做影响大、难度小的那几件', ['cost', 'ops']),
  f(39, '艾森豪威尔矩阵', 'decision', '重要和紧急，别总被紧急绑架', ['ops']),
  f(40, '六顶思考帽', 'decision', '六个角色轮流说，避免一锅粥', ['ops']),
  f(41, '逆向思维', 'decision', '反过来问：怎样一定失败', ['product', 'ops']),
  f(42, '二阶思维', 'decision', '然后呢？再然后呢？', ['ops', 'cost']),
  f(43, '概率思维 / 贝叶斯更新', 'decision', '有新证据，就更新判断', ['product']),
  f(44, '决策日志与复盘', 'decision', '记下当时为什么这么定，才有得复盘', ['ops', 'cost']),

  // ── 系统与复杂 45-58
  f(45, '系统思考 / 冰山模型', 'system', '事件下面还有模式、结构、心智', ['ops', 'cost']),
  f(46, '因果回路图', 'system', '把互相影响的箭头画出来，问题才看得见', ['cost', 'ops']),
  f(47, '增强与调节回路', 'system', '越转越快的，和自动刹车的', ['ops']),
  f(48, '存量与流量', 'system', '水位高低，由流入流出共同决定', ['cost']),
  f(49, '时间延迟', 'system', '今天的投入，可能三季度后才见效', ['product', 'ops']),
  f(50, '公地悲剧', 'system', '大家都想省一点，最后一起变贵', ['cost']),
  f(51, '约束理论 TOC', 'system', '瓶颈决定全厂产出，别在非瓶颈上加班', ['cost', 'product']),
  f(52, '精益七种浪费', 'system', '过量、等待、搬运、库存、动作、不良、过度加工', ['cost']),
  f(53, '木桶理论', 'system', '最短板，决定整体容量', ['ops']),
  f(54, '杠杆点', 'system', '小改动、大效果，要找对位置', ['ops', 'cost']),
  f(55, '反馈循环', 'system', '输出的结果，会回流影响输入', ['cost', 'ops']),
  f(56, '熵增定律', 'system', '不维护，系统自然变乱', ['ops']),
  f(57, '涌现性', 'system', '局部规则，会变出整体的行为', ['ops']),
  f(58, '情景规划', 'system', '好、中、差三个未来，都先想一遍', ['product', 'ops']),

  // ── 创新与增长 59-72
  f(59, '第一性原理', 'innovation', '拆到物理与成本的最底层，重新算一遍', ['product']),
  f(60, '设计思维', 'innovation', '共情、定义、发散、原型、测试', ['product', 'ops']),
  f(61, '双钻模型', 'innovation', '先找对问题，再找对解法', ['product']),
  f(62, 'MVP 最小可行产品', 'innovation', '用最小成本验证最大的假设', ['product']),
  f(63, '增长飞轮', 'innovation', '转起来会自我加速的那一圈', ['ops']),
  f(64, 'AARRR 海盗指标', 'innovation', '拉新、激活、留存、变现、推荐', ['ops']),
  f(65, '用户旅程地图', 'innovation', '用户在每一步的情绪和卡点', ['ops']),
  f(66, '价值主张画布', 'innovation', '痛点、收益、替代方案，三边对齐', ['ops', 'product']),
  f(67, '破坏性创新', 'innovation', '从低端和边缘切进来，再往上走', ['ops']),
  f(68, '开放式创新', 'innovation', '好点子不必都自己生', ['ops']),
  f(69, 'TRIZ 发明问题解决', 'innovation', '40 个发明原理，化解技术矛盾', ['cost']),
  f(70, '试错与快速迭代', 'innovation', '小步快跑，错了就改', ['product']),
  f(71, '产品—市场匹配 PMF', 'innovation', '用户愿不愿意付钱，再来一次', ['product']),
  f(72, '网络效应', 'innovation', '用的人越多，产品越值钱', ['ops']),

  // ── 组织与执行 73-86
  f(73, 'OKR', 'org', '目标 + 关键结果，对齐不靠喊', ['ops']),
  f(74, 'KPI 体系', 'org', '考什么，就得到什么', ['ops', 'cost']),
  f(75, 'SMART 原则', 'org', '具体、可衡量、可达成、相关、有时限', ['ops', 'tools']),
  f(76, 'RACI 责任矩阵', 'org', '谁负责、谁批准、谁咨询、谁知情', ['ops', 'tools']),
  f(77, 'MBO 目标管理', 'org', '上下一起定目标，才有承诺', ['ops']),
  f(78, '授权与赋能', 'org', '把决策推到听得见炮火的地方', ['ops']),
  f(79, '团队协作五障碍', 'org', '缺信任、怕冲突、不投入、躲责任、无视结果', ['ops']),
  f(80, '情境领导力', 'org', '对不同成熟度的人，用不同的带法', ['ops']),
  f(81, '人才盘点 / 组织飞轮', 'org', '关键岗位上，有没有对的人', ['ops']),
  f(82, '阿米巴经营', 'org', '划小核算单元，人人有本账', ['cost', 'ops']),
  f(83, '精益六西格玛', 'org', '既降浪费，也降波动', ['cost']),
  f(84, 'WBS 工作分解', 'org', '大项目拆成可交付的工作包', ['tools', 'ops']),
  f(85, '关键路径法 CPM', 'org', '哪条线，决定项目工期', ['tools', 'ops']),
  f(86, '复盘 AAR', 'org', '目标、结果、原因、下一步', ['ops', 'cost']),

  // ── 认知与沟通 87-100
  f(87, '认知偏差清单', 'cognition', '确认偏误、锚定、幸存者偏差', ['ops', 'cost']),
  f(88, '双环学习', 'cognition', '不只改做法，还改背后的假设', ['cost', 'ops']),
  f(89, '成长型思维', 'cognition', '能力是可以练出来的', ['ops']),
  f(90, '刻意练习', 'cognition', '在拉伸区反复练，还要带反馈', ['ops']),
  f(91, '费曼学习法', 'cognition', '讲给外行听懂，才算真的学会', ['tools']),
  f(92, '心智模型格栅', 'cognition', '多带几把锤子，再看这个世界', ['ops']),
  f(93, '故事化表达 STAR', 'cognition', '情境、任务、行动、结果', ['ops', 'tools']),
  f(94, '结论先行 PREP', 'cognition', '观点、理由、例子、重申', ['ops', 'tools']),
  f(95, '类比与隐喻', 'cognition', '用对方熟悉的场景，解释新概念', ['ops', 'cost']),
  f(96, '结构化写作 SCQA', 'cognition', '情境、冲突、疑问、答案', ['ops', 'tools']),
  f(97, '影响六原则', 'cognition', '互惠、承诺、社会认同、喜好、权威、稀缺', ['ops']),
  f(98, '非暴力沟通', 'cognition', '观察、感受、需要、请求', ['ops']),
  f(99, '听众分析', 'cognition', '对方关心什么、怕什么、要什么', ['ops', 'tools']),
  f(100, '批判性思维', 'cognition', '分清事实、观点和假设', ['cost', 'ops']),
];

export const frameworkByNo: Record<number, Framework> = {};
export const fwById: Record<string, Framework> = {};

frameworks.forEach((item) => {
  frameworkByNo[item.no] = item;
  fwById[item.id] = item;
});

export const domainByld = (id: DomainId): FrameworkDomain =>
  domains.find((d) => d.id === id) ?? domains[0];

export const fwIds = (...nos: number[]): string[] =>
  nos.map((n) => frameworkByNo[n]?.id).filter((id): id is string => Boolean(id));

export const frameworksByDomain = (id: DomainId): Framework[] =>
  frameworks.filter((item) => item.domain === id);