import { domains, frameworks } from '../data/frameworks';
import { pillars } from '../data/pillars';
import { planDetailCount } from '../data/planDetails';
import { planWeeks, planSlots } from '../data/plan';
import { topics } from '../data/topics';
import type { PlanStatus, ViewKey } from '../types';

interface Props {
  accountName: string;
  planStatus: Record<string, PlanStatus>;
  onCycle: (id: string) => void;
  onGo: (view: ViewKey) => void;
  savedCount: number;
}

const flow = [
  { icon: '析', title: '成本分析', desc: '差异拆到价差 / 量差，找到根因' },
  { icon: '会', title: '经营会议资料', desc: '一页结论 + 三张表，会上能拍板' },
  { icon: '算', title: '新品测算', desc: '假设写清楚，报价才有底线' },
  { icon: '决', title: '经营决策', desc: '接不接单、投不投资源，有据可依' },
];

const statusText: Record<PlanStatus, string> = {
  todo: '待开始',
  making: '制作中',
  done: '已发布',
};

export default function OverviewView({
  accountName,
  planStatus,
  onCycle,
  onGo,
  savedCount,
}: Props) {
  const week1 = planWeeks[0];
  const week1Done = week1.posts.filter((p) => planStatus[p.id] === 'done').length;

  return (
    <>
      <section className="hero-card">
        <div className="hero-main">
          <span className="hero-kicker">账号定位一句话</span>
          <h2 className="hero-title">
            制造业成本分析 / 经营会议资料 / 新品测算
            <em>→ 用数据帮业务做决策</em>
          </h2>
          <p className="hero-sub">
            不是又讲管理理论的账号，而是每一篇都能落到一张表、一个决策动作。
            7 大思维领域、100 个经典框架，全部收进 4 条内容支柱里；所有内容默认不露脸，用录屏、手部、资料卡与数据动效建立可信度。
          </p>
          <div className="chip-row">
            <span className="chip">成本会计 / 财务BP</span>
            <span className="chip">产品 / 项目经理</span>
            <span className="chip">中小老板 / 厂长</span>
            <span className="chip">采购与销售</span>
            <span className="chip">不露脸 · 录屏 / 手部 / 资料卡</span>
          </div>
        </div>
        <div className="hero-side">
          <span className="side-title">90 天目标</span>
          <ul className="goal-list">
            <li className="goal-item">
              <span className="goal-num">01</span>把「制造财务BP」身份钉住，8 周内破 500 粉
            </li>
            <li className="goal-item">
              <span className="goal-num">02</span>跑通 3 个不露脸系列：BOM 之外 / 价差量差 / 测算假设
            </li>
            <li className="goal-item">
              <span className="goal-num">03</span>模板包上线，验证付费意愿而非收入
            </li>
          </ul>
        </div>
      </section>

      <section className="stat-row">
        <div className="stat-card">
          <span className="stat-value">{domains.length}</span>
          <span className="stat-label">思维领域</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{frameworks.length}</span>
          <span className="stat-label">经典框架</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{topics.length}</span>
          <span className="stat-label">选题储备</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{planSlots.length}</span>
          <span className="stat-label">12 周排期</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{planDetailCount}</span>
          <span className="stat-label">条分镜已细化</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{savedCount}</span>
          <span className="stat-label">已收藏选题</span>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">内容支柱配比</h3>
          <p className="section-desc">
            不平均用力：测算负责拉新，成本分析守基本盘，经营会议资料做高价值收藏，模板做转化。
          </p>
        </div>
        <div className="pillar-bars">
          {pillars.map((pillar) => (
            <div className="pillar-bar-row" key={pillar.id}>
              <div className="pillar-bar-label">
                <span className="pillar-icon" style={{ background: pillar.tone }}>
                  {pillar.icon}
                </span>
                <div>
                  <strong>{pillar.name}</strong>
                  <span className="pillar-role">{pillar.role}</span>
                </div>
              </div>
              <div className="pillar-bar-track">
                <div
                  className="pillar-bar-fill"
                  style={{ width: `${pillar.share}%`, background: pillar.tone }}
                />
              </div>
              <span className="pillar-bar-value">{pillar.share}%</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">一条主线闭环</h3>
          <p className="section-desc">
            这四个环节互相供给选题：会议上的争论 → 追问成本 → 修正测算 → 回到决策。
          </p>
        </div>
        <div className="flow">
          {flow.map((step, i) => (
            <div className="flow-step" key={step.title}>
              <span className="flow-icon">{step.icon}</span>
              <strong>{step.title}</strong>
              <span className="flow-desc">{step.desc}</span>
              {i < flow.length - 1 && <span className="flow-arrow">→</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">第 1 周执行清单</h3>
          <p className="section-desc">
            点击右侧状态按钮，把内容从「待开始」推到「制作中」「已发布」。{week1Done}/
            {week1.posts.length} 已发布；完整分镜可在「发布计划」逐条展开。
          </p>
        </div>
        <div className="task-list">
          {week1.posts.map((p) => {
            const status = planStatus[p.id] ?? 'todo';
            return (
              <div className="task-row" key={p.id}>
                <button
                  type="button"
                  className={`task-check${status === 'done' ? ' is-done' : ''}`}
                  onClick={() => onCycle(p.id)}
                  aria-label="切换状态"
                >
                  {status === 'done' ? '✓' : ''}
                </button>
                <div className="task-text">
                  <strong>{p.label}</strong>
                  <span className="task-meta">
                    {p.day} · {p.format}
                    {p.format === '短视频' ? ' · 不露脸' : ''}
                  </span>
                </div>
                <button
                  type="button"
                  className={`status-btn status-${status}`}
                  onClick={() => onCycle(p.id)}
                >
                  {statusText[status]}
                </button>
              </div>
            );
          })}
        </div>
        <div className="inline-actions">
          <button type="button" className="text-btn" onClick={() => onGo('plan')}>
            打开 12 周发布计划与逐条分镜 →
          </button>
          <button type="button" className="text-btn" onClick={() => onGo('studio')}>
            去脚本工坊写成稿 →
          </button>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">里程碑提示</h3>
          <p className="section-desc">{week1.milestone}</p>
        </div>
        <p className="note-line">
          账号当前使用：<strong>@{accountName}</strong>。可在「定位」页切换账号名与人设说明，
          顶部与简介会同步更新；所有视频默认不露脸，只拍屏幕、手部、资料卡与数据动效。
        </p>
      </section>
    </>
  );
}