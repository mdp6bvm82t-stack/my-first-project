import { useState } from 'react';
import {
  accountNames,
  differentiators,
  facelessFormats,
  facelessRules,
  intros,
  personas,
  platforms,
  profileLines,
} from '../data/positioning';

interface Props {
  accountName: string;
  onSelectName: (name: string) => void;
}

export default function PositioningView({ accountName, onSelectName }: Props) {
  const [introIndex, setIntroIndex] = useState(0);
  const intro = intros[introIndex];

  return (
    <>
      <section className="section">
        <div className="section-head">
          <h3 className="section-title">账号名候选</h3>
          <p className="section-desc">
            名字决定第一眼印象：人格化不等于必须露脸。点击切换，顶部主账号与简介同步更新。
          </p>
        </div>
        <div className="name-list">
          {accountNames.map((item) => (
            <button
              key={item.name}
              type="button"
              className={`name-item${accountName === item.name ? ' is-selected' : ''}`}
              onClick={() => onSelectName(item.name)}
            >
              <div className="name-item-main">@{item.name}</div>
              <div className="name-item-tag">{item.note}</div>
              <div className="name-item-fit">适配：{item.fit}</div>
            </button>
          ))}
        </div>
      </section>

      <div className="pos-grid">
        <section className="profile-card">
          <span className="panel-kicker">人设卡 · 一眼看懂你是谁</span>
          {profileLines.map((line) => (
            <div className="profile-line" key={line.key}>
              <span className="profile-key">{line.key}</span>
              <span className="profile-val">{line.value}</span>
            </div>
          ))}
        </section>

        <section className="intro-card">
          <div className="intro-handle">@{accountName}</div>
          <pre className="intro-text">{intro}</pre>
          <div className="inline-actions">
            {intros.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`text-btn${introIndex === i ? ' is-active' : ''}`}
                onClick={() => setIntroIndex(i)}
              >
                简介模板 {i + 1}
              </button>
            ))}
          </div>
          <p className="note-line">建议：第一行列关键词（利于搜索），第二行给价值与动作。</p>
        </section>
      </div>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">差异化：和别人不一样在哪</h3>
          <p className="section-desc">
            定位不是「我也讲成本」，而是「我讲到哪一步、给到什么东西」。
          </p>
        </div>
        <div className="diff-table">
          <div className="diff-head">
            <span>同类账号类型</span>
            <span>他们通常这么做</span>
            <span>我们的差异</span>
          </div>
          {differentiators.map((row) => (
            <div className="diff-row" key={row.type}>
              <span className="diff-type">{row.type}</span>
              <span className="diff-them">{row.them}</span>
              <span className="diff-us">{row.us}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">受众画像</h3>
          <p className="section-desc">四类人决定四种内容形态：同行看专业，老板看结论。</p>
        </div>
        <div className="persona-grid">
          {personas.map((p) => (
            <div className="persona-card" key={p.role} style={{ borderTopColor: p.tone }}>
              <span className="persona-role">{p.role}</span>
              <span className="persona-weight" style={{ color: p.tone }}>
                {p.weight}
              </span>
              <div className="persona-row">
                <span className="persona-key">痛点</span>
                <span>{p.pain}</span>
              </div>
              <div className="persona-row">
                <span className="persona-key">要什么</span>
                <span>{p.need}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">平台与节奏</h3>
          <p className="section-desc">一稿三用：长文立信任，图文做流量，不露脸录屏与手部动作做可信度。</p>
        </div>
        <div className="platform-grid">
          {platforms.map((p) => (
            <div className="platform-card" key={p.name}>
              <strong>{p.name}</strong>
              <span className="platform-role">{p.role}</span>
              <span className="platform-cadence">{p.cadence}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">不露脸内容形态 · 可复制的最小单元</h3>
          <p className="section-desc">
            不靠脸建立人格：固定桌面、手部动作、批注风格、字幕模板和旁白音色，形成可识别的「手」和「表」。
          </p>
        </div>
        <div className="platform-grid">
          {facelessFormats.map((format) => (
            <div
              className="platform-card"
              key={format.name}
              style={{ borderTop: `3px solid ${format.tone}` }}
            >
              <strong>{format.name}</strong>
              <span className="platform-role">{format.fit}</span>
              <span className="platform-cadence">{format.use}</span>
            </div>
          ))}
        </div>
        <ul className="task-bullets faceless-rules">
          {facelessRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>
    </>
  );
}