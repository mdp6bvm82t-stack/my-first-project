import type { Pillar, PillarId } from '../types';

export const pillars: Pillar[] = [
  {
    id: 'product',
    name: '新品测算与报价决策',
    share: 40,
    role: '拉新主力',
    goal: '让产品、项目经理和中小老板看到：报价之前，先把假设算清。',
    audience: '产品经理 / 项目经理 / 中小老板',
    kpi: '收藏率 · 私信关键词「测算」',
    tone: '#c8862c',
    icon: '算',
  },
  {
    id: 'cost',
    name: '成本分析',
    share: 35,
    role: '专业基本盘',
    goal: '建立「这人是真做过成本」的信任，让同行愿意转发。',
    audience: '成本会计 / 成本主管 / 财务BP',
    kpi: '关注转化 · 同行群转发',
    tone: '#2c7a72',
    icon: '析',
  },
  {
    id: 'ops',
    name: '经营会议资料',
    share: 15,
    role: '高价值收藏',
    goal: '让财务在经营会上，说出业务听得懂、能拍板的结论。',
    audience: '财务经理 / 财务总监',
    kpi: '收藏 · 内训与咨询线索',
    tone: '#2b5f8a',
    icon: '会',
  },
  {
    id: 'tools',
    name: '工具与 Excel 模板',
    share: 10,
    role: '引流转化',
    goal: '用模板换名单，把公域流量接进私域。',
    audience: '全人群',
    kpi: '关键词回复 · 模板领取量',
    tone: '#6b5b8f',
    icon: '表',
  },
];

export const pillarById = (id: PillarId): Pillar =>
  pillars.find((p) => p.id === id) ?? pillars[0];

export const pillarName = (id: PillarId): string => pillarById(id).name;