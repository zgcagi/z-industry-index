import React, { useMemo, useState } from 'react';
import {
  ArrowDownUp,
  BarChart3,
  Clock,
  Grid,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import {
  DEV_TIME_CHECKPOINTS,
  EXEC_LIMIT_REPLAY,
  LeaderboardEntry,
  ZII_OR_DOMAINS,
  ZII_OR_LEADERBOARD,
  ZII_SERIES_TRACKS,
} from '../data/ziiData';
import { useLang } from '../i18n/context';

type SortKey =
  | 'ziiOrScore'
  | 'meanCredit'
  | 'feasiblePct'
  | 'hitsPct'
  | 'fullyFeasible'
  | 'fullPass';
type FilterMode = 'all' | 'international' | 'domestic' | 'open_weights' | 'proprietary';
type ViewTab = 'table' | 'domains' | 'reliability';

export const LeaderboardSection: React.FC = () => {
  const { t } = useLang();
  const [sortKey, setSortKey] = useState<SortKey>('ziiOrScore');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [activeTab, setActiveTab] = useState<ViewTab>('table');

  const filteredAndSorted = useMemo(() => {
    const base = ZII_OR_LEADERBOARD.filter((row) => {
      if (filterMode === 'international') return row.region === 'international';
      if (filterMode === 'domestic') return row.region === 'domestic';
      if (filterMode === 'open_weights') return row.openness === 'open_weights';
      if (filterMode === 'proprietary') return row.openness === 'proprietary';
      return true;
    });
    return [...base].sort((a, b) => {
      const diff = (b[sortKey] as number) - (a[sortKey] as number);
      return diff !== 0 ? diff : a.rank - b.rank;
    });
  }, [sortKey, filterMode]);

  return (
    <section id="leaderboard" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      {/* Series Track Switcher Pill Strip */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {ZII_SERIES_TRACKS.map((tr) => {
          const live = tr.status === 'released';
          return (
            <span
              key={tr.id}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                live
                  ? 'bg-zii-cobalt text-white shadow-xs'
                  : 'border border-zii-border/80 bg-zii-canvas text-slate-400'
              }`}
            >
              <span>{tr.code}</span>
              {!live && <span className="text-[10px] opacity-80">Soon</span>}
            </span>
          );
        })}
      </div>

      <div className="rounded-3xl border border-zii-border bg-white p-5 shadow-card sm:p-8">
        {/* Concise Header & Sub-View Switcher */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-center">
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-zii-ink sm:text-3xl">
              {t('ZII-OR 排行榜', 'ZII-OR Leaderboard')}
            </h1>
            <p className="mt-1 font-mono text-xs text-slate-400">
              {t(
                '82 题 · 511 个盲测实例 · 2 小时开发时限 · 贝叶斯 IRT 0–100 定标',
                '82 Tasks · 511 Hidden Instances · 2h Dev Budget · Bayesian IRT (0–100)'
              )}
            </p>
          </div>

          <div className="inline-flex flex-wrap rounded-full border border-zii-border bg-zii-canvas p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('table')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition ${
                activeTab === 'table'
                  ? 'bg-white font-bold text-zii-cobalt shadow-xs'
                  : 'text-slate-600 hover:text-zii-ink'
              }`}
            >
              <Trophy className="h-3.5 w-3.5" />
              {t('综合排名', 'Overall')}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('domains')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition ${
                activeTab === 'domains'
                  ? 'bg-white font-bold text-zii-cobalt shadow-xs'
                  : 'text-slate-600 hover:text-zii-ink'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              {t('领域分布', 'By Domain')}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reliability')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition ${
                activeTab === 'reliability'
                  ? 'bg-white font-bold text-zii-cobalt shadow-xs'
                  : 'text-slate-600 hover:text-zii-ink'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              {t('稳定性与耗时', 'Reliability')}
            </button>
          </div>
        </div>

        {/* TAB 1: OVERALL LEADERBOARD TABLE */}
        {activeTab === 'table' && (
          <div>
            <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { k: 'all', zh: '全部 (9)', en: 'All (9)' },
                    { k: 'international', zh: '国外 (3)', en: 'International (3)' },
                    { k: 'domestic', zh: '国内 (6)', en: 'Domestic (6)' },
                    { k: 'open_weights', zh: '开源权重 (4)', en: 'Open Weights (4)' },
                    { k: 'proprietary', zh: '商业闭源 (5)', en: 'Proprietary (5)' },
                  ] as { k: FilterMode; zh: string; en: string }[]
                ).map((f) => (
                  <button
                    key={f.k}
                    type="button"
                    onClick={() => setFilterMode(f.k)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      filterMode === f.k
                        ? 'bg-zii-cobalt text-white shadow-xs'
                        : 'bg-zii-canvas text-slate-600 hover:bg-zii-panel hover:text-zii-ink'
                    }`}
                  >
                    {t(f.zh, f.en)}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ArrowDownUp className="h-3.5 w-3.5 text-slate-400" />
                <select
                  value={sortKey}
                  onChange={(e) => setSortKey(e.target.value as SortKey)}
                  className="rounded-full border border-zii-border bg-white px-3 py-1.5 text-xs font-semibold text-zii-navy focus:border-zii-cobalt focus:outline-none"
                >
                  <option value="ziiOrScore">ZII-OR Score</option>
                  <option value="meanCredit">{t('Mean Credit (观测均分)', 'Mean Credit')}</option>
                  <option value="feasiblePct">{t('可行实例率 (/511)', 'Feasible (/511)')}</option>
                  <option value="hitsPct">{t('目标命中数 (/511)', 'Target Hits (/511)')}</option>
                  <option value="fullyFeasible">{t('全可行题 (/82)', 'Fully Feasible (/82)')}</option>
                </select>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto rounded-2xl border border-zii-border/85">
              <table className="min-w-full divide-y divide-zii-border/70 text-left text-xs sm:text-sm">
                <thead className="bg-zii-panel/75 text-xs font-bold text-zii-navy">
                  <tr>
                    <th className="px-3.5 py-3 text-center">#</th>
                    <th className="px-4 py-3">{t('模型 / 系统', 'System')}</th>
                    <th className="px-3.5 py-3">{t('类型', 'Type')}</th>
                    <th className="min-w-[180px] px-4 py-3">ZII-OR Score</th>
                    <th className="px-3.5 py-3 text-right">{t('观测均分', 'Mean Credit')}</th>
                    <th className="px-3.5 py-3 text-right">{t('可行 (/511)', 'Feasible')}</th>
                    <th className="px-3.5 py-3 text-right">{t('命中 (/511)', 'Hits')}</th>
                    <th className="px-3.5 py-3 text-right">{t('全可行 (/82)', 'Fully Feas.')}</th>
                    <th className="px-3.5 py-3 text-right">{t('满分题', 'Full Pass')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {filteredAndSorted.map((row: LeaderboardEntry) => {
                    const isIntl = row.region === 'international';
                    const barColor = isIntl ? '#367AF6' : '#0D9488';
                    return (
                      <tr key={row.id} className="transition hover:bg-zii-canvas/75">
                        <td className="px-3.5 py-3.5 text-center font-mono font-bold text-slate-500">
                          {row.rank === 1 ? (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-zii-cobalt text-xs font-extrabold text-white">
                              1
                            </span>
                          ) : (
                            row.rank
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display font-bold text-zii-ink">
                              {row.name}
                            </span>
                            {row.isCalibrationAnchor && (
                              <span className="rounded-full bg-zii-panel px-2 py-0.5 text-[10px] font-semibold text-zii-cobalt">
                                {t('尺度锚点', 'Anchor')}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3.5 py-3.5">
                          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: barColor }}
                            />
                            {t(row.orgZh, row.orgEn)}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="w-12 font-mono text-sm font-extrabold text-zii-ink tabular-nums">
                              {row.ziiOrScore.toFixed(2)}
                            </span>
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-zii-panel">
                              <div
                                className="h-full rounded-full transition-all"
                                style={{
                                  width: `${Math.min(100, row.ziiOrScore)}%`,
                                  backgroundColor: barColor,
                                }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3.5 py-3.5 text-right font-mono font-semibold text-slate-700 tabular-nums">
                          {row.meanCredit.toFixed(2)}
                        </td>
                        <td className="whitespace-nowrap px-3.5 py-3.5 text-right font-mono text-slate-700 tabular-nums">
                          <span className="font-semibold">{row.feasible}</span>{' '}
                          <span className="text-xs text-slate-400">
                            ({row.feasiblePct.toFixed(1)}%)
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3.5 py-3.5 text-right font-mono text-slate-700 tabular-nums">
                          <span className="font-semibold">{row.hits}</span>{' '}
                          <span className="text-xs text-slate-400">
                            ({row.hitsPct.toFixed(1)}%)
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3.5 py-3.5 text-right font-mono font-semibold text-slate-700 tabular-nums">
                          {row.fullyFeasible}
                        </td>
                        <td className="whitespace-nowrap px-3.5 py-3.5 text-right font-mono font-bold tabular-nums">
                          {row.fullPass > 0 ? (
                            <span className="rounded-full bg-zii-panel px-2.5 py-0.5 text-zii-cobalt">
                              {row.fullPass}
                            </span>
                          ) : (
                            <span className="text-slate-300">0</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: 8-DOMAIN TARGET HIT HEATMAP (Light Sky-Azure Palette) */}
        {activeTab === 'domains' && (
          <div className="mt-5">
            <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
              <span>{t('各领域隐藏实例目标命中数（Target Hits）', 'Target Hits across 8 Industrial Domains')}</span>
              <div className="flex items-center gap-2">
                <span>0%</span>
                <div className="h-2 w-24 rounded-full bg-gradient-to-r from-[#EEF5FF] via-[#639BFF] to-[#2563EB]" />
                <span>50%+</span>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-zii-border/85">
              <table className="min-w-full divide-y divide-zii-border/70 text-xs">
                <thead className="bg-zii-panel/75 font-bold text-zii-navy">
                  <tr>
                    <th className="px-4 py-3 text-left">{t('模型', 'System')}</th>
                    {ZII_OR_DOMAINS.map((d) => (
                      <th key={d.key} className="px-2.5 py-3 text-center">
                        <div>{t(d.shortZh, d.shortEn)}</div>
                        <div className="mt-0.5 font-mono text-[10px] font-normal text-slate-400">
                          n={d.hiddenInstances}
                        </div>
                      </th>
                    ))}
                    <th className="px-3.5 py-3 text-right">{t('合计 (/511)', 'Total')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {ZII_OR_LEADERBOARD.map((m) => (
                    <tr key={m.id}>
                      <td className="whitespace-nowrap px-4 py-2.5 font-bold text-zii-ink">
                        {m.rank}. {m.name}
                      </td>
                      {ZII_OR_DOMAINS.map((d) => {
                        const count = m.domainHits[d.key];
                        const ratio = count / d.hiddenInstances;
                        const alpha = Math.min(1, ratio * 1.85);
                        const darkText = alpha > 0.55;
                        return (
                          <td
                            key={d.key}
                            className="px-2.5 py-2.5 text-center font-mono tabular-nums"
                            style={{
                              backgroundColor:
                                count === 0
                                  ? '#FAFCFF'
                                  : `rgba(54, 122, 246, ${0.08 + alpha * 0.82})`,
                              color: darkText ? '#FFFFFF' : '#0F1E36',
                            }}
                          >
                            <div className="font-bold">{count}</div>
                            <div
                              className={`text-[10px] ${
                                darkText ? 'text-blue-100' : 'text-slate-400'
                              }`}
                            >
                              {(ratio * 100).toFixed(0)}%
                            </div>
                          </td>
                        );
                      })}
                      <td className="whitespace-nowrap px-3.5 py-2.5 text-right font-mono font-extrabold text-zii-cobalt tabular-nums">
                        {m.hits} ({m.hitsPct.toFixed(1)}%)
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: RELIABILITY & SCALING */}
        {activeTab === 'reliability' && (
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="rounded-2xl border border-zii-border/80 bg-zii-canvas/70 p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-zii-cobalt">
                <ShieldCheck className="h-4 w-4" />
                {t('单次 ≤5% vs 跨实例稳定 ≤5%', '≤5% Once vs. Consistently')}
              </div>

              <div className="mt-4 space-y-3">
                {[
                  { name: 'GPT-6.3 Astra', feas: 75, once5: 56, all5: 16, color: '#367AF6' },
                  { name: 'GPT-6.2 Sol', feas: 68, once5: 33, all5: 7, color: '#639BFF' },
                  { name: '9-System Union', feas: 76, once5: 62, all5: 17, color: '#0D9488' },
                ].map((sys) => (
                  <div key={sys.name} className="rounded-xl bg-white p-3.5 shadow-xs">
                    <div className="flex justify-between text-xs font-bold text-zii-ink">
                      <span>{sys.name}</span>
                      <span className="font-mono text-slate-400">/ 82</span>
                    </div>
                    <div className="mt-2 space-y-1 text-[11px]">
                      <div className="flex justify-between text-slate-500">
                        <span>{t('全实例可行', 'All Feasible')}</span>
                        <span className="font-mono font-bold text-zii-ink">{sys.feas}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>{t('至少 1 例 ≤5%', '≤5% Once')}</span>
                        <span className="font-mono font-bold text-zii-cobalt">{sys.once5}</span>
                      </div>
                      <div className="flex justify-between font-semibold text-zii-ink">
                        <span>{t('全部实例稳定 ≤5%', '≤5% All Instances')}</span>
                        <span
                          className="rounded-full px-2 py-0.2 font-mono font-extrabold text-white"
                          style={{ backgroundColor: sys.color }}
                        >
                          {sys.all5}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zii-border/80 bg-zii-canvas/70 p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-zii-cobalt">
                <Clock className="h-4 w-4" />
                {t('2 小时开发收益曲线 (656 runs)', '2h Dev Budget Scaling (656 runs)')}
              </div>

              <div className="mt-5 space-y-3">
                {DEV_TIME_CHECKPOINTS.map((cp) => (
                  <div key={cp.minutes} className="flex items-center gap-3 text-xs">
                    <span className="w-14 font-mono font-semibold text-slate-500">
                      {cp.minutes}m
                    </span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#7FB0FF] to-[#367AF6]"
                        style={{ width: `${(cp.meanCredit / 22) * 100}%` }}
                      />
                    </div>
                    <span className="w-11 text-right font-mono font-bold text-zii-ink tabular-nums">
                      {cp.meanCredit.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zii-border/80 bg-zii-canvas/70 p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-zii-teal">
                <BarChart3 className="h-4 w-4" />
                {t('16 道工业题离线时限回放', 'Offline Runtime Limits (96 Inst.)')}
              </div>

              <div className="mt-4 space-y-3">
                {EXEC_LIMIT_REPLAY.map((ex) => (
                  <div key={ex.seconds} className="rounded-xl bg-white p-3.5 shadow-xs">
                    <div className="text-xs font-bold text-zii-navy">{ex.label}</div>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded-lg bg-zii-panel/70 px-2.5 py-1.5">
                        <div className="text-[10px] font-semibold text-zii-cobalt">Astra</div>
                        <div className="font-mono font-extrabold text-zii-ink tabular-nums">
                          {ex.astraCredit.toFixed(2)}{' '}
                          <span className="text-[10px] font-normal text-slate-400">
                            ({ex.astraFeasible}/96)
                          </span>
                        </div>
                      </div>
                      <div className="rounded-lg bg-zii-canvas px-2.5 py-1.5">
                        <div className="text-[10px] font-semibold text-slate-500">Sol</div>
                        <div className="font-mono font-bold text-slate-700 tabular-nums">
                          {ex.solCredit.toFixed(2)}{' '}
                          <span className="text-[10px] font-normal text-slate-400">
                            ({ex.solFeasible}/96)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
