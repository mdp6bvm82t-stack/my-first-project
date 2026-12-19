import { useMemo, useState } from 'react';
import { domains, frameworks, fwById } from '../data/frameworks';
import { pillarById } from '../data/pillars';
import { topics } from '../data/topics';
import type { DomainId } from '../types';

type DomainFilter = 'all' | DomainId;

export default function MatrixView() {
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState('fw-016');

  const visible = useMemo(() => {
    const q = query.trim();
    return frameworks.filter((fw) => {
      const matchDomain = domainFilter === 'all' || fw.domain === domainFilter;
      const matchQuery = !q || fw.name.includes(q) || fw.oneLiner.includes(q);
      return matchDomain && matchQuery;
    });
  }, [domainFilter, query]);

  const selected = fwById[selectedId] ?? frameworks[15];
  const relatedTopics = topics.filter((t) => t.frameworks.includes(selected.id));
  const selectedPillarFits = selected.pillarFit.map((id) => pillarById(id));
  const selectedDomain = domains.find((d) => d.id === selected.domain);

  const grouped = domains
    .map((domain) => ({
      domain,
      items: visible.filter((fw) => fw.domain === domain.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <section className="section">
        <div className="section-head">
          <h3 className="section-title">7 大领域 · 100 个经典思维框架</h3>
          <p className="section-desc">
            框架不是拿来炫技的。点开任意一个，就能看到它能落在哪条内容支柱、对应哪些选题。
          </p>
        </div>

        <div className="filter-bar">
          <button
            type="button"
            className={`filter-chip${domainFilter === 'all' ? ' is-active' : ''}`}
            onClick={() => setDomainFilter('all')}
          >
            全部 {frameworks.length}
          </button>
          {domains.map((domain) => {
            const count = frameworks.filter((fw) => fw.domain === domain.id).length;
            return (
              <button
                key={domain.id}
                type="button"
                className={`filter-chip${domainFilter === domain.id ? ' is-active' : ''}`}
                style={
                  domainFilter === domain.id
                    ? { borderColor: domain.tone, color: domain.tone }
                    : undefined
                }
                onClick={() => setDomainFilter(domain.id)}
              >
                {domain.name} {count}
              </button>
            );
          })}
          <input
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索框架名或一句话说明…"
            aria-label="搜索框架"
          />
        </div>

        <div className="matrix-body">
          <div className="matrix-grid">
            {grouped.length === 0 && (
              <p className="empty-note">没有匹配的框架，换个关键词试试。</p>
            )}
            {grouped.map((group) => (
              <div className="domain-block" key={group.domain.id}>
                <div className="domain-head" style={{ borderLeftColor: group.domain.tone }}>
                  <div>
                    <span className="domain-title">
                      {group.domain.index}. {group.domain.name}
                    </span>
                    <span className="domain-en">{group.domain.en}</span>
                  </div>
                  <span className="domain-count">{group.items.length} 个</span>
                </div>
                <p className="domain-desc">{group.domain.desc}</p>
                <div className="fw-chips">
                  {group.items.map((fw) => (
                    <button
                      key={fw.id}
                      type="button"
                      className={`fw-chip${selectedId === fw.id ? ' is-active' : ''}`}
                      onClick={() => setSelectedId(fw.id)}
                    >
                      <span className="fw-chip-no">{fw.no}</span>
                      <span className="fw-chip-name">{fw.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <aside className="fw-panel">
            <div className="panel-head">
              <span className="panel-kicker">
                No.{String(selected.no).padStart(3, '0')} · {selectedDomain?.name}
              </span>
              <h4 className="panel-title">{selected.name}</h4>
              <p className="panel-oneliner">{selected.oneLiner}</p>
            </div>
            <div className="panel-meta">
              <span className="panel-meta-label">适配内容支柱</span>
              <div className="panel-tags">
                {selectedPillarFits.map((p) => (
                  <span
                    key={p.id}
                    className="tag"
                    style={{ color: p.tone, borderColor: p.tone }}
                  >
                    {p.name} · {p.share}%
                  </span>
                ))}
              </div>
            </div>
            <div className="panel-meta">
              <span className="panel-meta-label">已在选题中使用（{relatedTopics.length}）</span>
              {relatedTopics.length === 0 ? (
                <p className="empty-note">还没有选题用到它——可以考虑从这条框架切一个新角度。</p>
              ) : (
                <ul className="related-list">
                  {relatedTopics.map((t) => (
                    <li className="related-topic" key={t.id}>
                      <span className="related-dot" style={{ background: pillarById(t.pillar).tone }} />
                      {t.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <p className="note-line">用法：一篇只留一个核心框架，其余作为拆解步骤。</p>
          </aside>
        </div>
      </section>
    </>
  );
}