import React from 'react';
import { Github, Menu, X } from 'lucide-react';
import { SITE_CONFIG, assetUrl } from '../config/site';
import { useLang } from '../i18n/context';

export type ActivePage = 'home' | 'or' | 'leaderboard' | 'tasks' | 'participate';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

export const ZiiLogoMark: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="ziiNavGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
        <stop stopColor="#639BFF" />
        <stop offset="1" stopColor="#367AF6" />
      </linearGradient>
    </defs>
    <rect width="36" height="36" rx="10" fill="url(#ziiNavGrad)" />
    <path d="M9.5 26L13.5 14.5" stroke="white" strokeWidth="3" strokeLinecap="round" />
    <path d="M16.8 26L22.2 10" stroke="white" strokeWidth="3" strokeLinecap="round" />
    <path d="M24.3 26L27.2 17.5" stroke="white" strokeWidth="3" strokeLinecap="round" />
    <circle cx="28" cy="12.2" r="2" fill="#BAE6FD" />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const { lang, setLang, t } = useLang();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleNav = (page: ActivePage) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const navItems: { id: ActivePage; zh: string; en: string; badge?: string }[] = [
    { id: 'home', zh: '首页', en: 'Home' },
    { id: 'or', zh: 'ZII-OR', en: 'ZII-OR', badge: '01' },
    { id: 'leaderboard', zh: '排行榜', en: 'Leaderboard' },
    { id: 'tasks', zh: '样题', en: 'Examples' },
    { id: 'participate', zh: '参与评测', en: 'Participate' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zii-border/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[68px] sm:px-6">
        {/* Clean Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <ZiiLogoMark className="h-8 w-8 shrink-0 transition-transform group-hover:scale-105" />
          <span className="font-display text-base font-bold tracking-tight text-zii-ink sm:text-[17px]">
            Z Industry Index
          </span>
        </button>

        {/* Minimal Single-Row Top Navigation Tabs */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm transition ${
                  active
                    ? 'bg-zii-panel font-semibold text-zii-cobalt'
                    : 'font-medium text-slate-600 hover:bg-slate-50 hover:text-zii-ink'
                }`}
              >
                <span>{t(item.zh, item.en)}</span>
                {item.badge && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] font-semibold ${
                      active
                        ? 'bg-zii-cobalt text-white'
                        : 'bg-zii-panel text-zii-cobalt'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Minimal Right Actions */}
        <div className="flex items-center gap-2">
          {SITE_CONFIG.reportPdfPath ? (
            <a
              href={assetUrl(SITE_CONFIG.reportPdfPath)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full border border-zii-border px-3 py-1 text-xs font-semibold text-zii-cobalt transition hover:bg-zii-panel sm:inline-flex"
            >
              {t('报告', 'Report')}
            </a>
          ) : (
            <span
              className="hidden cursor-default rounded-full bg-zii-canvas px-3 py-1 text-xs font-medium text-slate-400 lg:inline-flex"
              title={t('技术报告即将发布', 'Technical Report Coming Soon')}
            >
              {t('报告 · Soon', 'Report · Soon')}
            </span>
          )}

          <a
            href={SITE_CONFIG.githubRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-zii-canvas hover:text-zii-ink sm:inline-flex"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>

          {/* Clean Pill Bilingual Switcher */}
          <div
            className="inline-flex items-center rounded-full border border-zii-border bg-zii-canvas p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language Switcher"
          >
            <button
              type="button"
              onClick={() => setLang('zh')}
              className={`rounded-full px-2.5 py-1 transition ${
                lang === 'zh'
                  ? 'bg-white text-zii-cobalt shadow-xs'
                  : 'text-slate-500 hover:text-zii-ink'
              }`}
            >
              中
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 transition ${
                lang === 'en'
                  ? 'bg-white text-zii-cobalt shadow-xs'
                  : 'text-slate-500 hover:text-zii-ink'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-zii-border/60 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm ${
                    active
                      ? 'bg-zii-panel font-semibold text-zii-cobalt'
                      : 'font-medium text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{t(item.zh, item.en)}</span>
                  {item.badge && (
                    <span className="rounded-full bg-zii-cobalt/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-zii-cobalt">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs text-slate-500">
              <span>{t('技术报告 · 即将发布', 'Report · Coming Soon')}</span>
              <a
                href={SITE_CONFIG.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-slate-700"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
