import React, { useEffect, useState } from 'react';
import { Footer, ParticipateAndCiteSection } from './components/Footer';
import { LeaderboardSection } from './components/LeaderboardSection';
import { ActivePage, Navbar } from './components/Navbar';
import { OrBenchmarkView } from './components/OrBenchmarkView';
import { SeriesHubView } from './components/SeriesHubView';
import { TaskExplorerSection } from './components/TaskExplorerSection';
import { assetUrl } from './config/site';
import { LangProvider } from './i18n/context';

const ROUTE_SEGMENTS: Record<ActivePage, string> = {
  home: '',
  or: 'or/',
  leaderboard: 'leaderboard/',
  tasks: 'tasks/',
  participate: 'participate/',
};

function pageFromPathname(pathname: string): ActivePage | null {
  const clean = pathname.replace(/\/+$/, '');
  if (clean.endsWith('/or')) return 'or';
  if (clean.endsWith('/leaderboard')) return 'leaderboard';
  if (clean.endsWith('/tasks')) return 'tasks';
  if (clean.endsWith('/participate')) return 'participate';
  return null;
}

function detectInitialPage(): ActivePage {
  if (typeof window === 'undefined') return 'home';
  const fromPath = pageFromPathname(window.location.pathname);
  if (fromPath) return fromPath;

  const params = new URLSearchParams(window.location.search);
  const viewParam = params.get('view') as ActivePage | null;
  if (viewParam && viewParam in ROUTE_SEGMENTS) return viewParam;

  const rootEl = document.getElementById('root');
  const initialAttr = rootEl?.dataset.initialView as ActivePage | undefined;
  if (initialAttr && initialAttr in ROUTE_SEGMENTS) return initialAttr;

  return 'home';
}

export const App: React.FC = () => {
  const [activePage, setActivePage] = useState<ActivePage>(detectInitialPage);

  const handleNavigate = (page: ActivePage, sectionId?: string) => {
    setActivePage(page);
    try {
      const targetUrl = assetUrl(ROUTE_SEGMENTS[page]);
      const langParam = new URLSearchParams(window.location.search).get('lang');
      const urlWithQuery = langParam ? `${targetUrl}?lang=${langParam}` : targetUrl;
      window.history.pushState({ page }, '', urlWithQuery + (sectionId ? `#${sectionId}` : ''));
    } catch {
      // ignore history errors in restricted frames
    }

    requestAnimationFrame(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  useEffect(() => {
    const onPopState = () => {
      setActivePage(pageFromPathname(window.location.pathname) || 'home');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <LangProvider>
      <div className="flex min-h-screen flex-col bg-white text-zii-ink">
        <Navbar activePage={activePage} onNavigate={handleNavigate} />
        <main className="flex-1">
          {activePage === 'home' && <SeriesHubView onNavigate={handleNavigate} />}
          {activePage === 'or' && <OrBenchmarkView onNavigate={handleNavigate} />}
          {activePage === 'leaderboard' && <LeaderboardSection />}
          {activePage === 'tasks' && <TaskExplorerSection />}
          {activePage === 'participate' && <ParticipateAndCiteSection />}
        </main>
        <Footer onNavigate={handleNavigate} />
      </div>
    </LangProvider>
  );
};
