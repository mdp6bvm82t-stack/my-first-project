export type DomainId =
  | 'strategy'
  | 'analysis'
  | 'decision'
  | 'system'
  | 'innovation'
  | 'org'
  | 'cognition';

export type PillarId = 'product' | 'cost' | 'ops' | 'tools';

export type PlanStatus = 'todo' | 'making' | 'done';

export type ViewKey =
  | 'overview'
  | 'position'
  | 'matrix'
  | 'topics'
  | 'plan'
  | 'studio'
  | 'growth';

export type TopicFormat = '图文长文' | '短视频' | '图文+模板' | '模板包';

export interface FrameworkDomain {
  id: DomainId;
  index: number;
  name: string;
  en: string;
  tone: string;
  desc: string;
}

export interface Framework {
  id: string;
  no: number;
  name: string;
  domain: DomainId;
  oneLiner: string;
  pillarFit: PillarId[];
}

export interface Pillar {
  id: PillarId;
  name: string;
  share: number;
  role: string;
  goal: string;
  audience: string;
  kpi: string;
  tone: string;
  icon: string;
}

export interface Topic {
  id: string;
  pillar: PillarId;
  title: string;
  frameworks: string[];
  format: TopicFormat;
  audience: string[];
  hook: string;
  outcome: string;
  difficulty: 1 | 2 | 3;
  heat: number;
}

export interface PlanPost {
  id: string;
  week: number;
  day: string;
  label: string;
  pillar: PillarId;
  format: string;
  topicId?: string;
}

export interface PlanWeek {
  week: number;
  theme: string;
  focus: string;
  milestone: string;
  posts: PlanPost[];
}

export type ScriptMode = 'short' | 'article' | 'template';

export interface ScriptSection {
  label: string;
  lines: string[];
}

export interface Script {
  titles: string[];
  hook: string;
  sections: ScriptSection[];
  anchor: string;
  cta: string;
  risk: string;
  keyword: string;
  facelessFormat: string;
  shotList: string[];
  productionKit: string[];
}