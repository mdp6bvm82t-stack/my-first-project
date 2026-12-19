import { useState } from 'react';
import { funnel, kpiRows, ladder, phases, redlines } from '../data/growth';

export default function GrowthView() {
  const [phaseId, setPhaseId] = useState(phases[0].id);
  const phase = phases.find((p) => p.id === phaseId) ?? phases[0];

  return (
    <>
      <section className="section">
        <div className="section-head">
          <h3 className="section-title">增长路径 · 三个阶段</h3>
          <p className="section-desc">
            先证明你懂，再证明你有用，最后才谈变现。跳阶段是账号最常见的死法。
          </p>
        </div>

        <div className="phase-tabs">
          {phases.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`phase-btn${phaseId === p.id ? ' is-active' : ''}`}
              onClick={() => setPhaseId(p.id)}
            >
              <span className="phase-btn-label">{p.label}</span>
              <span className="phase-btn-range">{p.range}</span>
            </button>
          ))}
        </div>

        <div className="phase-card">
          <div className="phase-head">
            <h4>
              {phase.label} · <span className="phase-range">{phase.window}</span>
            </h4>
            <span className="phase-range-pill">{phase.range}</span>
          </div>
          <p className="phase-focus">{phase.focus}</p>
          <div className="metric-grid">
            {phase.metrics.map((m) => (
              <div className="metric-cell" key={m.k}>
                <span className="metric-value">{m.v}</span>
                <span className="metric-label">{m.k}</span>
              </div>
            ))}
          </div>
          <ul className="task-bullets">
            {phase.tasks.map((t) => (
              <li key={t}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">转化漏斗（相对量级示意）</h3>
          <p className="section-desc">
            从曝光到付费，每一层的损耗都要能说清原因，否则加投放只会放大浪费。
          </p>
        </div>
        <div className="funnel">
          {funnel.map((row) => (
            <div className="funnel-row" key={row.stage}>
              <span className="funnel-label">{row.stage}</span>
              <div className="funnel-track">
                <div className="funnel-fill" style={{ width: `${Math.max(row.value, 1.2)}%` }} />
              </div>
              <span className="funnel-value">{row.value}%</span>
              <span className="funnel-note">{row.note}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">变现阶梯 · 从 9.9 元到季度顾问</h3>
          <p className="section-desc">
            低价换名单，中价换能力，高价换结果。每一级都要有明确交付物。
          </p>
        </div>
        <div className="ladder">
          {ladder.map((item) => (
            <div className="ladder-row" key={item.level}>
              <span className="ladder-level">{item.level}</span>
              <div className="ladder-main">
                <strong className="ladder-offer">{item.offer}</strong>
                <span className="ladder-goal">{item.goal}</span>
              </div>
              <span className="ladder-price">{item.price}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">阶段指标对照</h3>
          <p className="section-desc">指标不用多，五个就够判断方向对不对。</p>
        </div>
        <div className="kpi-table">
          <div className="kpi-head">
            <span>指标</span>
            <span>冷启动</span>
            <span>增长</span>
            <span>变现</span>
          </div>
          {kpiRows.map((row) => (
            <div className="kpi-row" key={row.metric}>
              <span className="kpi-metric">{row.metric}</span>
              <span>{row.cold}</span>
              <span>{row.grow}</span>
              <span className="kpi-money">{row.money}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">内容红线</h3>
          <p className="section-desc">制造业内容最容易踩的坑，是客户数据与过度承诺。</p>
        </div>
        <ul className="redline-list">
          {redlines.map((line) => (
            <li className="redline-item" key={line}>
              <span className="redline-dot" />
              {line}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}