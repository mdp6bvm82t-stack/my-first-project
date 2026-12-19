import { useMemo, useState } from 'react';
import OverviewView from './components/OverviewView';
import PositioningView from './components/PositioningView';
import MatrixView from './components/MatrixView';
import TopicsView from './components/TopicsView';
import PlanView from './components/PlanView';
import StudioView from './components/StudioView';
import GrowthView from './components/GrowthView';
import { VIEW_TABS } from './data/nav';
import { accountNames } from './data/positioning';
import { planSlots } from './data/plan';
import type { PlanStatus, ViewKey } from './types';

export default function App() {
  const [view, setView] = useState<ViewKey>('overview');
  const [accountName, setAccountName] = useState(accountNames[0].name);
  const [planStatus, setPlanStatus] = useState<Record<string, PlanStatus>>({});
  const [saved, setSaved] = useState<string[]>(['tp-01', 'tp-07', 'tp-11']);

  const progress = useMemo(() => {
    const done = planSlots.filter((slot) => planStatus[slot.id] === 'done').length;
    const making = planSlots.filter((slot) => planStatus[slot.id] === 'making').length;
    return { done, making, total: planSlots.length };
  }, [planStatus]);

  const cyclePlan = (id: string) => {
    setPlanStatus((prev) => {
      const current = prev[id] ?? 'todo';
      const next: PlanStatus =
        current === 'todo' ? 'making' : current === 'making' ? 'done' : 'todo';
      return { ...prev, [id]: next };
    });
  };

  const resetPlan = () => setPlanStatus({});

  const toggleSave = (id: string) => {
    setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-mark">成</div>
            <div className="brand-text">
              <span className="brand-kicker">自媒体账号落地设计 · 制造财务BP</span>
              <h1 className="brand-title">把成本数据，变成经营决策</h1>
            </div>
          </div>
          <div className="topbar-meta">
            <div className="meta-pill">
              <span className="meta-label">主账号</span>
              <span className="meta-value">@{accountName}</span>
            </div>
            <div className="meta-pill">
              <span className="meta-label">首发进度</span>
              <span className="meta-value">
                {progress.done}/{progress.total}
              </span>
            </div>
          </div>
        </div>
        <nav className="tabs" aria-label="视图切换">
          {VIEW_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`tab${view === tab.key ? ' is-active' : ''}`}
              onClick={() => setView(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="page-content">
        {view === 'overview' && (
          <OverviewView
            accountName={accountName}
            planStatus={planStatus}
            onCycle={cyclePlan}
            onGo={setView}
            savedCount={saved.length}
          />
        )}
        {view === 'position' && (
          <PositioningView accountName={accountName} onSelectName={setAccountName} />
        )}
        {view === 'matrix' && <MatrixView />}
        {view === 'topics' && (
          <TopicsView saved={saved} onToggleSave={toggleSave} />
        )}
        {view === 'plan' && (
          <PlanView planStatus={planStatus} onCycle={cyclePlan} onReset={resetPlan} />
        )}
        {view === 'studio' && <StudioView />}
        {view === 'growth' && <GrowthView />}
      </main>

      <footer className="footer-note">
        本页面为本地演示：进度、收藏与脚本均在浏览器内存中，刷新后重置。内容为脱敏示例，不构成任何经营或财务建议。
      </footer>
    </div>
  );
}