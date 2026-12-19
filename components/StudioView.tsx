import { useMemo, useState } from 'react';
import { frameworks, fwById } from '../data/frameworks';
import { pillarById } from '../data/pillars';
import { topics } from '../data/topics';
import type { ScriptMode } from '../types';
import { buildScript, modeLabel, variantLabel } from '../utils/script';

const modes: ScriptMode[] = ['short', 'article', 'template'];

export default function StudioView() {
  const [topicId, setTopicId] = useState('tp-01');
  const [frameworkId, setFrameworkId] = useState(
    topics[0].frameworks[0] ?? frameworks[15].id,
  );
  const [mode, setMode] = useState<ScriptMode>('short');
  const [variant, setVariant] = useState(0);

  const topic = topics.find((t) => t.id === topicId) ?? topics[0];
  const framework = fwById[frameworkId] ?? frameworks[15];
  const pillar = pillarById(topic.pillar);

  const script = useMemo(
    () => buildScript(topic, framework, mode, variant),
    [topic, framework, mode, variant],
  );

  const handleTopicChange = (id: string) => {
    const next = topics.find((t) => t.id === id);
    setTopicId(id);
    if (next && next.frameworks.length > 0) {
      setFrameworkId(next.frameworks[0]);
    }
  };

  return (
    <section className="section">
      <div className="section-head">
        <h3 className="section-title">脚本工坊 · 把一个选题变成可拍的不露脸成稿</h3>
        <p className="section-desc">
          选选题、选核心框架、选形态，生成可直接照拍的骨架。默认只用屏幕、手部、资料卡与数据动效，不依赖真人出镜；换一个角度，标题、开头和分镜会一起变。
        </p>
      </div>

      <div className="studio-grid">
        <div className="control-panel">
          <label className="field">
            <span className="field-label">选题</span>
            <select
              className="select"
              value={topicId}
              onChange={(e) => handleTopicChange(e.target.value)}
            >
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {pillarById(t.pillar).name} · {t.title}
                </option>
              ))}
            </select>
          </label>

          <div className="field">
            <span className="field-label">核心框架（建议只用这一个）</span>
            <div className="panel-tags quick-fw">
              {topic.frameworks.map((id) => {
                const fw = fwById[id];
                if (!fw) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    className={`filter-chip${frameworkId === id ? ' is-active' : ''}`}
                    onClick={() => setFrameworkId(id)}
                  >
                    {fw.name}
                  </button>
                );
              })}
            </div>
            <select
              className="select"
              value={frameworkId}
              onChange={(e) => setFrameworkId(e.target.value)}
            >
              {frameworks.map((fw) => (
                <option key={fw.id} value={fw.id}>
                  {fw.no}. {fw.name}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <span className="field-label">内容形态</span>
            <div className="mode-row">
              {modes.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`mode-btn${mode === m ? ' is-active' : ''}`}
                  onClick={() => setMode(m)}
                >
                  {modeLabel(m)}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <span className="field-label">切入角度</span>
            <div className="mode-row">
              {[0, 1, 2].map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`mode-btn${variant % 3 === v ? ' is-active' : ''}`}
                  onClick={() => setVariant(v)}
                >
                  {variantLabel(v)}
                </button>
              ))}
            </div>
          </div>

          <button type="button" className="generate-btn" onClick={() => setVariant((v) => v + 1)}>
            换一版（重新生成骨架）
          </button>

          <p className="note-line">
            当前支柱：<strong style={{ color: pillar.tone }}>{pillar.name}</strong>
            <br />
            引流关键词：<strong>「{script.keyword}」</strong>
            <br />
            不露脸模式：<strong>{script.facelessFormat.split('：')[0]}</strong>
          </p>
        </div>

        <div className="script-card">
          <div className="script-head">
            <span className="panel-kicker">
              {modeLabel(mode)} · {variantLabel(variant)} · 第 {variant + 1} 版
            </span>
            <h4 className="script-title">{framework.name} × {topic.title}</h4>
          </div>

          <div className="script-block">
            <span className="script-section-label">不露脸拍摄方案</span>
            <p className="script-line">{script.facelessFormat}</p>
            <ul className="script-lines">
              {script.shotList.map((shot, i) => (
                <li className="script-line" key={i}>
                  {shot}
                </li>
              ))}
            </ul>
            <div className="panel-tags">
              {script.productionKit.map((kit) => (
                <span className="tag" key={kit}>
                  {kit}
                </span>
              ))}
            </div>
          </div>

          <div className="script-block">
            <span className="script-section-label">标题备选</span>
            <ul className="title-list">
              {script.titles.map((title, i) => (
                <li className="title-item" key={i}>
                  <span className="title-no">{i + 1}</span>
                  {title}
                </li>
              ))}
            </ul>
          </div>

          <div className="script-block">
            <span className="script-section-label">开场钩子</span>
            <p className="script-line">{script.hook}</p>
          </div>

          {script.sections.map((section) => (
            <div className="script-block" key={section.label}>
              <span className="script-section-label">{section.label}</span>
              <ul className="script-lines">
                {section.lines.map((line, i) => (
                  <li className="script-line" key={i}>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="script-block">
            <span className="script-section-label">框架锚点</span>
            <p className="script-line">{script.anchor}</p>
          </div>

          <div className="script-block">
            <span className="script-section-label">转化动作</span>
            <p className="script-line">{script.cta}</p>
          </div>

          <div className="script-block script-risk">
            <span className="script-section-label">合规与风险</span>
            <p className="script-line">{script.risk}</p>
          </div>
        </div>
      </div>
    </section>
  );
}