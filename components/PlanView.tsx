import { useState } from 'react';
import { pillarById } from '../data/pillars';
import { planDetailById } from '../data/planDetails';
import { planSlots, planWeeks } from '../data/plan';
import type { PlanStatus } from '../types';

interface Props {
  planStatus: Record<string, PlanStatus>;
  onCycle: (id: string) => void;
  onReset: () => void;
}

const statusText: Record<PlanStatus, string> = {
  todo: '待开始',
  making: '制作中',
  done: '已发布',
};

export default function PlanView({ planStatus, onCycle, onReset }: Props) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const done = planSlots.filter((s) => planStatus[s.id] === 'done').length;
  const making = planSlots.filter((s) => planStatus[s.id] === 'making').length;
  const percent = Math.round((done / planSlots.length) * 100);
  const openCount = planSlots.filter((slot) => expanded[slot.id]).length;
  const allOpen = openCount === planSlots.length;

  const toggleDetail = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    const next: Record<string, boolean> = {};
    if (!allOpen) {
      planSlots.forEach((slot) => {
        next[slot.id] = true;
      });
    }
    setExpanded(next);
  };

  return (
    <section className="section">
      <div className="plan-header">
        <div>
          <h3 className="section-title">12 周发布计划 · 每周 3 条不露脸可执行内容</h3>
          <p className="section-desc">
            点击状态按钮循环切换：待开始 → 制作中 → 已发布。每条内容都可展开「分镜」：先拍什么、画面放什么、旁白讲什么、字幕打什么。
          </p>
        </div>
        <div className="plan-actions">
          <button type="button" className="text-btn" onClick={toggleAll}>
            {allOpen ? '收起全部分镜' : '展开全部分镜'}
          </button>
          <button type="button" className="text-btn" onClick={onReset}>
            重置全部进度
          </button>
        </div>
      </div>

      <div className="progress-wrap">
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <div className="progress-legend">
          <span>已发布 {done}</span>
          <span>制作中 {making}</span>
          <span>总排期 {planSlots.length}</span>
          <span className="progress-percent">{percent}%</span>
        </div>
      </div>

      <div className="plan-note-strip">
        <span className="plan-note-dot" />
        <span>
          不露脸默认配置：表格录屏、手部批注、资料卡、数据动效、旁白或固定 AI 音色；不拍人脸、不拍同事、不拍办公室全景。
        </span>
      </div>

      <div className="plan-weeks">
        {planWeeks.map((week) => {
          const weekDone = week.posts.filter((p) => planStatus[p.id] === 'done').length;
          return (
            <div className="plan-week" key={week.week}>
              <div className="week-head">
                <div>
                  <span className="week-index">W{week.week}</span>
                  <span className="week-theme">{week.theme}</span>
                </div>
                <span className="week-progress">
                  {weekDone}/{week.posts.length}
                </span>
              </div>
              <p className="week-focus">{week.focus}</p>
              <p className="milestone-badge">里程碑 · {week.milestone}</p>
              <div className="week-posts">
                {week.posts.map((p) => {
                  const status = planStatus[p.id] ?? 'todo';
                  const pillar = pillarById(p.pillar);
                  const detail = planDetailById(p.id);
                  const isOpen = Boolean(expanded[p.id]);
                  return (
                    <div className="post-block" key={p.id}>
                      <div className="post-row">
                        <span className="post-day">{p.day}</span>
                        <div className="post-main">
                          <strong className="post-label">{p.label}</strong>
                          <div className="post-meta">
                            <span className="meta-tag" style={{ color: pillar.tone, borderColor: pillar.tone }}>
                              {pillar.name}
                            </span>
                            <span className="meta-tag meta-soft">{p.format}</span>
                            {detail && <span className="meta-tag meta-soft">不露脸可执行</span>}
                          </div>
                        </div>
                        {detail && (
                          <button
                            type="button"
                            className={`detail-btn${isOpen ? ' is-open' : ''}`}
                            onClick={() => toggleDetail(p.id)}
                          >
                            {isOpen ? '收起分镜' : '看分镜'}
                          </button>
                        )}
                        <button
                          type="button"
                          className={`status-btn status-${status}`}
                          onClick={() => onCycle(p.id)}
                        >
                          {statusText[status]}
                        </button>
                      </div>

                      {isOpen && detail && (
                        <div className="post-detail">
                          <div className="detail-bar">
                            <span className="detail-chip">{detail.mode}</span>
                            <span className="detail-chip">{detail.length}</span>
                            <span className="detail-chip detail-soft">{detail.setup}</span>
                          </div>
                          <p className="detail-opening">
                            <span className="detail-key">开场</span>
                            {detail.opening}
                          </p>
                          <div className="detail-beats">
                            {detail.beats.map((beat, index) => (
                              <div className="detail-beat" key={`${beat.at}-${index}`}>
                                <span className="beat-at">{beat.at}</span>
                                <div className="beat-body">
                                  <span className="beat-frame">{beat.frame}</span>
                                  <span className="beat-copy">
                                    <strong>旁白/正文：</strong>
                                    {beat.copy}
                                  </span>
                                  <span className="beat-overlay">
                                    <strong>字幕：</strong>
                                    {beat.overlay}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="detail-grid">
                            <div>
                              <span className="detail-key">素材</span>
                              <div className="detail-tags">
                                {detail.assets.map((asset, index) => (
                                  <span className="detail-tag" key={`${asset}-${index}`}>
                                    {asset}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <span className="detail-key">拍摄提示</span>
                              <ul className="detail-notes">
                                {detail.tips.map((tip) => (
                                  <li key={tip}>{tip}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <p className="detail-cta">
                            <span className="detail-key">行动引导</span>
                            {detail.cta}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}