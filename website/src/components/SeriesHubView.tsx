import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { assetUrl } from '../config/site';
import { ZII_SERIES_TRACKS } from '../data/ziiData';
import { useLang } from '../i18n/context';
import { IndustrialMotionStage } from './IndustrialMotionStage';
import { PartnerMarqueeSection, ScenarioMarqueeSection } from './MarqueeShowcases';
import { ActivePage } from './Navbar';

interface SeriesHubViewProps {
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

/**
 * Clean light-azure vector thumbnails for each of the 5 ZII series tracks.
 */
const TrackVisualArtwork: React.FC<{ id: string; live: boolean }> = ({ id, live }) => {
  const stroke = live ? '#367AF6' : '#5B8DEF';
  switch (id) {
    case 'or':
      return (
        <svg viewBox="0 0 180 96" className="h-24 w-full" fill="none">
          <rect width="180" height="96" rx="14" fill="#EEF5FF" />
          <path d="M24 68C54 64, 68 28, 102 36C126 42, 138 22, 156 24" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M24 76C58 72, 82 48, 114 52C134 54, 146 38, 158 40" stroke={stroke} strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="62" cy="48" r="4" fill="white" stroke={stroke} strokeWidth="2" />
          <circle cx="102" cy="36" r="4" fill="white" stroke={stroke} strokeWidth="2" />
          <circle cx="148" cy="25" r="5" fill="#0D9488" stroke="white" strokeWidth="2" />
        </svg>
      );
    case 'design':
      return (
        <svg viewBox="0 0 180 96" className="h-24 w-full" fill="none">
          <rect width="180" height="96" rx="14" fill="#F3F8FF" />
          <path d="M26 52C62 26, 118 32, 156 50C118 60, 66 66, 26 52Z" fill="white" stroke={stroke} strokeWidth="1.8" />
          <path d="M56 41v19M84 38v21M112 41v16M136 45v9" stroke={stroke} strokeOpacity="0.5" strokeWidth="1.4" />
        </svg>
      );
    case 'simulation':
      return (
        <svg viewBox="0 0 180 96" className="h-24 w-full" fill="none">
          <rect width="180" height="96" rx="14" fill="#F3F8FF" />
          {[0, 1, 2, 3, 4].map((c) =>
            [0, 1, 2].map((r) => (
              <rect
                key={`${c}-${r}`}
                x={30 + c * 25}
                y={22 + r * 18}
                width="20"
                height="13"
                rx="3.5"
                fill={
                  (c === 2 && r === 1)
                    ? '#367AF6'
                    : (c === 1 && r === 1) || (c === 2 && r === 0)
                    ? '#7FB0FF'
                    : '#DCEBFF'
                }
              />
            ))
          )}
        </svg>
      );
    case 'control':
      return (
        <svg viewBox="0 0 180 96" className="h-24 w-full" fill="none">
          <rect width="180" height="96" rx="14" fill="#F3F8FF" />
          <line x1="22" y1="48" x2="158" y2="48" stroke={stroke} strokeOpacity="0.3" strokeDasharray="4 4" strokeWidth="1.4" />
          <path d="M22 48L44 48C54 20, 66 72, 78 42C88 34, 98 52, 112 48L158 48" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 96" className="h-24 w-full" fill="none">
          <rect width="180" height="96" rx="14" fill="#F3F8FF" />
          <circle cx="48" cy="48" r="10" fill="white" stroke={stroke} strokeWidth="1.8" />
          <circle cx="96" cy="30" r="8" fill="white" stroke={stroke} strokeWidth="1.8" />
          <circle cx="96" cy="66" r="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="140" cy="48" r="10" fill="white" stroke={stroke} strokeWidth="1.8" />
          <path d="M58 44l30-11M58 52l30 11M104 33l27 11M104 63l27-11" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.5" />
        </svg>
      );
  }
};

const SHORT_TRACK_SCOPE: Record<string, { zh: string; en: string }> = {
  or: { zh: '大规模约束求解与生产调度', en: 'Constraint Solvers & Scheduling' },
  design: { zh: '结构拓扑与电路系统综合', en: 'Structural & Circuit Synthesis' },
  simulation: { zh: '多物理场与系统数值仿真', en: 'Multi-Physics Numerical Sim' },
  control: { zh: '强扰动闭环与预测控制', en: 'Closed-Loop Feedback Control' },
  diagnosis: { zh: '多源遥测根因定位与自愈', en: 'Root-Cause Fault Recovery' },
};

export const SeriesHubView: React.FC<SeriesHubViewProps> = ({ onNavigate }) => {
  const { t } = useLang();

  return (
    <div>
      {/* 1. SPACIOUS CENTERED HERO — Focused 100% on Z Industry Index (ZII) */}
      <section className="bg-gradient-to-b from-[#EEF5FF] via-[#F7FAFF] to-white pb-12 pt-12 sm:pb-16 sm:pt-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          {/* Release 01 Announcement Jump Pill */}
          <button
            type="button"
            onClick={() => onNavigate('or')}
            className="group inline-flex items-center gap-2 rounded-full border border-zii-cobalt/20 bg-white px-4 py-1.5 text-xs font-semibold text-zii-cobalt shadow-soft transition hover:border-zii-cobalt/45 hover:bg-zii-panel/60"
          >
            <span className="h-2 w-2 rounded-full bg-zii-cobalt" />
            <span>
              {t(
                '首期发布：ZII-OR 运筹优化评测已上线',
                'Release 01: ZII-OR Operations Research is Live'
              )}
            </span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>

          {/* Main Series Title */}
          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-zii-ink sm:text-6xl">
            Z Industry Index
          </h1>

          {/* Single Crisp Tagline */}
          <p className="mx-auto mt-4 max-w-2xl font-display text-lg font-medium text-slate-600 sm:text-xl">
            {t(
              '面向真实产业场景与可量化经济价值的大模型评测基准系列',
              'Benchmarking AI on Real-World Industrial Engineering & Economic Value'
            )}
          </p>

          {/* Quiet Dual-Institute Attribution */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <img
                src={assetUrl('assets/seal-zgca.png')}
                alt="Zhongguancun Academy"
                className="h-5 w-5 rounded-full object-contain"
              />
              <span>{t('北京中关村学院', 'Zhongguancun Academy')}</span>
            </span>
            <span className="text-slate-300">×</span>
            <span className="inline-flex items-center gap-1.5">
              <img
                src={assetUrl('assets/seal-zgcai.png')}
                alt="Zhongguancun Institute of AI"
                className="h-5 w-5 rounded-full object-contain"
              />
              <span>
                {t('中关村人工智能研究院', 'Zhongguancun Institute of Artificial Intelligence')}
              </span>
            </span>
          </div>

          {/* Minimal 2-Button CTA Row */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('or')}
              className="inline-flex items-center gap-2 rounded-full bg-zii-cobalt px-6 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-zii-cobaltDark"
            >
              <span>{t('查看首期 ZII-OR', 'Explore ZII-OR')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('leaderboard')}
              className="inline-flex items-center gap-2 rounded-full border border-zii-border bg-white px-6 py-2.5 text-sm font-semibold text-zii-navy shadow-soft transition hover:border-zii-cobalt/40 hover:text-zii-cobalt"
            >
              <span>{t('排行榜', 'Leaderboard')}</span>
            </button>
          </div>
        </div>

        {/* Wide Visual Interactive Industrial Motion Stage */}
        <div className="mt-10 sm:mt-12">
          <IndustrialMotionStage onOpenOr={() => onNavigate('or')} />
        </div>
      </section>

      {/* 2. BIDIRECTIONAL CONTINUOUS SCROLLING PARTNER PLACEHOLDER LOGOS */}
      <PartnerMarqueeSection />

      {/* 3. ZII 5-TRACK VISUAL SUITE — Minimal Visual Cards, Zero Text Walls */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-xl font-bold tracking-tight text-zii-ink sm:text-2xl">
            {t('评测系列', 'Benchmark Suite')}
          </h2>
          <span className="font-mono text-xs font-semibold text-zii-cobalt">
            {t('1 期已发布 · 4 期筹备中', '1 Live · 4 Upcoming')}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ZII_SERIES_TRACKS.map((track) => {
            const isLive = track.status === 'released';
            const shortScope = SHORT_TRACK_SCOPE[track.id] || {
              zh: track.nameZh,
              en: track.nameEn,
            };
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onNavigate(isLive ? 'or' : 'participate')}
                className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                  isLive
                    ? 'border-zii-cobalt/45 bg-white shadow-card hover:-translate-y-0.5 hover:border-zii-cobalt'
                    : 'border-zii-border/85 bg-white shadow-soft hover:-translate-y-0.5 hover:border-zii-cobalt/35'
                }`}
              >
                <div>
                  <TrackVisualArtwork id={track.id} live={isLive} />

                  <div className="mt-3.5 flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-zii-cobalt">
                      {track.code}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        isLive
                          ? 'bg-zii-cobalt text-white'
                          : 'bg-zii-panel text-slate-500'
                      }`}
                    >
                      {isLive ? t('已发布', 'Live') : t('即将发布', 'Soon')}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-display text-base font-bold text-zii-ink group-hover:text-zii-cobalt">
                    {t(track.nameZh, track.nameEn)}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {t(shortScope.zh, shortScope.en)}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs font-semibold text-zii-cobalt">
                  <span>{isLive ? t('进入专项', 'Open Track') : t('参与共建', 'Co-Build')}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. CONTINUOUS SCROLLING INDUSTRIAL SCENARIO VISUAL CARDS */}
      <div className="border-t border-zii-border/60 bg-zii-canvas/55">
        <ScenarioMarqueeSection />
      </div>

      {/* 5. CONCISE ROBODOJO-STYLE RELEASES LOG */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-xl font-bold tracking-tight text-zii-ink sm:text-2xl">
          {t('发布动态', 'Releases')}
        </h2>

        <div className="mt-5 divide-y divide-zii-border/70 rounded-2xl border border-zii-border/85 bg-white px-5 shadow-soft sm:px-6">
          <div className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold text-slate-400">2026.12</span>
              <span className="rounded-full bg-zii-panel px-2.5 py-0.5 font-mono text-[11px] font-bold text-zii-cobalt">
                ZII-OR v1.0
              </span>
              <span className="text-sm font-semibold text-zii-ink">
                {t(
                  '首期产业运筹优化评测基准与 9 模型榜单正式发布',
                  'ZII-OR Operations Research Benchmark & 9-System Leaderboard Released'
                )}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-semibold text-zii-cobalt">
              <button
                type="button"
                onClick={() => onNavigate('or')}
                className="hover:underline"
              >
                {t('专项概览', 'Overview')}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('leaderboard')}
                className="hover:underline"
              >
                {t('排行榜', 'Leaderboard')}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tasks')}
                className="hover:underline"
              >
                {t('代表性样题', 'Examples')}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
