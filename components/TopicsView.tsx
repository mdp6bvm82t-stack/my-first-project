import { useMemo, useState } from 'react';
import { domains, fwById } from '../data/frameworks';
import { pillarById, pillars } from '../data/pillars';
import { topics } from '../data/topics';
import type { DomainId, PillarId } from '../types';

interface Props {
  saved: string[];
  onToggleSave: (id: string) => void;
}

export default function TopicsView({ saved, onToggleSave }: Props) {
  const [pillarFilter, setPillarFilter] = useState<'all' | PillarId>('all');
  const [domainFilter, setDomainFilter] = useState<'all' | DomainId>('all');
  const [query, setQuery] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);

  const list = useMemo(() => {
    const q = query.trim();
    return topics.filter((topic) => {
      const matchPillar = pillarFilter === 'all' || topic.pillar === pillarFilter;
      const matchSaved = !onlySaved || saved.includes(topic.id);
      const matchDomain =
        domainFilter === 'all' ||
        topic.frameworks.some((id) => fwById[id]?.domain === domainFilter);
      const matchQuery =
        !q ||
        topic.title.includes(q) ||
        topic.hook.includes(q) ||
        topic.audience.some((a) => a.includes(q));
      return matchPillar && matchSaved && matchDomain && matchQuery;
    });
  }, [pillarFilter, domainFilter, query, onlySaved, saved]);

  return (
    <section className="section">
      <div className="section-head">
        <h3 className="section-title">选题库 · {topics.length} 个可直接开工的选题</h3>
        <p className="section-desc">
          每个选题都绑定具体框架、目标人群、钩子与交付结果。收藏你本周要做的，去脚本工坊写成稿。
        </p>
      </div>

      <div className="filter-bar">
        <button
          type="button"
          className={`filter-chip${pillarFilter === 'all' ? ' is-active' : ''}`}
          onClick={() => setPillarFilter('all')}
        >
          全部支柱
        </button>
        {pillars.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`filter-chip${pillarFilter === p.id ? ' is-active' : ''}`}
            style={pillarFilter === p.id ? { borderColor: p.tone, color: p.tone } : undefined}
            onClick={() => setPillarFilter(p.id)}
          >
            {p.name} {p.share}%
          </button>
        ))}
        <select
          className="select"
          value={domainFilter}
          onChange={(e) => setDomainFilter(e.target.value as 'all' | DomainId)}
          aria-label="按思维领域筛选"
        >
          <option value="all">全部思维领域</option>
          {domains.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
        <input
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索标题、钩子或人群…"
          aria-label="搜索选题"
        />
        <button
          type="button"
          className={`filter-chip${onlySaved ? ' is-active' : ''}`}
          onClick={() => setOnlySaved((v) => !v)}
        >
          ★ 只看收藏 {saved.length}
        </button>
      </div>

      <p className="list-count">共 {list.length} 个选题</p>

      {list.length === 0 ? (
        <p className="empty-state">没有符合条件的选题，放宽筛选条件或清空搜索关键词。</p>
      ) : (
        <div className="topic-list">
          {list.map((topic) => {
            const pillar = pillarById(topic.pillar);
            const isSaved = saved.includes(topic.id);
            return (
              <article
                className="topic-card"
                key={topic.id}
                style={{ borderLeftColor: pillar.tone }}
              >
                <div className="topic-head">
                  <div className="topic-head-main">
                    <span className="topic-pillar" style={{ background: pillar.tone }}>
                      {pillar.icon} {pillar.name}
                    </span>
                    <h4 className="topic-title">{topic.title}</h4>
                  </div>
                  <button
                    type="button"
                    className={`save-btn${isSaved ? ' is-saved' : ''}`}
                    onClick={() => onToggleSave(topic.id)}
                    aria-label="收藏选题"
                  >
                    {isSaved ? '★ 已收藏' : '☆ 收藏'}
                  </button>
                </div>
                <div className="topic-meta">
                  <span className="meta-tag">{topic.format}</span>
                  <span className="meta-tag">难度 {'●'.repeat(topic.difficulty)}</span>
                  <span className="meta-tag">预估吸引力 {'★'.repeat(topic.heat)}</span>
                  {topic.audience.map((a) => (
                    <span className="meta-tag meta-soft" key={a}>
                      {a}
                    </span>
                  ))}
                </div>
                <div className="topic-body">
                  <p className="topic-line">
                    <span className="topic-key">钩子</span>
                    {topic.hook}
                  </p>
                  <p className="topic-line">
                    <span className="topic-key">交付</span>
                    {topic.outcome}
                  </p>
                </div>
                <div className="topic-tags">
                  {topic.frameworks.map((id) => {
                    const fw = fwById[id];
                    if (!fw) return null;
                    return (
                      <span className="tag tag-tone" key={id}>
                        {fw.name}
                      </span>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}