import React from 'react';
import {
  ArrowRight,
  Code2,
  FileCheck2,
  FileText,
  Lock,
} from 'lucide-react';
import { BENCHMARK_CANARY_LINE } from '../config/site';
import {
  OPERATING_COST_CASES,
  ZII_OR_DOMAINS,
  ZII_OR_LEADERBOARD,
  ZII_OR_SOURCES,
} from '../data/ziiData';
import { useLang } from '../i18n/context';
import { ContourWaveGraphic } from './ContourWaveGraphic';
import { ActivePage } from './Navbar';

interface OrBenchmarkViewProps {
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

export const OrBenchmarkView: React.FC<OrBenchmarkViewProps> = ({ onNavigate }) => {
  const { t } = useLang();

  return (
    <div>
      {/* 1. CLEAN LIGHT-AZURE ZII-OR HERO */}
      <section className="border-b border-zii-border/70 bg-gradient-to-b from-[#EEF5FF] via-[#F7FAFF] to-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-zii-panel px-3.5 py-1 font-mono text-xs font-bold text-zii-cobalt">
                <span>ZII-OR · Release 01</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-zii-ink sm:text-5xl">
                {t('产业运筹优化评测', 'Industrial Operations Research')}
              </h1>

              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {t(
                  '每题提供 2 小时隔离容器开发预算编写可复用的求解程序，冻结代码后在 511 个未公开隐藏实例上离线无网盲测，独立核验硬约束、履约率与真实运营成本。',
                  'Systems develop reusable solver programs within a 2-hour container budget, then execute offline across 511 unseen industrial workloads verified on hard rules, fulfillment, and cost.'
                )}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('leaderboard')}
                  className="inline-flex items-center gap-2 rounded-full bg-zii-cobalt px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-zii-cobaltDark"
                >
                  <span>{t('完整排行榜', 'Full Leaderboard')}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tasks')}
                  className="inline-flex items-center gap-2 rounded-full border border-zii-border bg-white px-5 py-2.5 text-sm font-semibold text-zii-navy shadow-soft transition hover:border-zii-cobalt/45 hover:text-zii-cobalt"
                >
                  <span>{t('查看代表性样题', 'View Example Tasks')}</span>
                </button>
              </div>
            </div>

            {/* Right Visual Contour Card + 4 Key Metrics */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-zii-border bg-white p-4 shadow-card">
                <div className="rounded-2xl bg-zii-canvas p-2">
                  <ContourWaveGraphic variant="light" className="h-40 w-full" />
                </div>
                <div className="mt-3 grid grid-cols-4 divide-x divide-slate-100 text-center">
                  {[
                    { v: '8', zh: '产业领域', en: 'Domains' },
                    { v: '82', zh: '运筹赛题', en: 'Tasks' },
                    { v: '511', zh: '隐藏实例', en: 'Hidden Inst.' },
                    { v: '58.41', zh: '当前最高分', en: 'Top Score' },
                  ].map((item) => (
                    <div key={item.v} className="px-1 py-1">
                      <div className="font-mono text-lg font-extrabold text-zii-cobalt tabular-nums sm:text-xl">
                        {item.v}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">
                        {t(item.zh, item.en)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VISUAL 4-STAGE EVALUATION PIPELINE */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-xl font-bold tracking-tight text-zii-ink sm:text-2xl">
          {t('评测流程', 'Evaluation Pipeline')}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: '01',
              icon: <FileText className="h-4 w-4 text-zii-cobalt" />,
              zh: '公开规范与样例',
              en: 'Public Spec & Examples',
              subZh: '提供业务规则、表结构、1–2 套公开算例与校验器源码',
              subEn: 'Operational rules, schemas, 1–2 public instances & open checker',
            },
            {
              step: '02',
              icon: <Code2 className="h-4 w-4 text-zii-cobalt" />,
              zh: '2 小时求解器开发',
              en: '2h Solver Development',
              subZh: '隔离容器内编写 Python / C++ 求解程序并根据诊断反馈迭代',
              subEn: 'Iterative coding & profiling with constraint-violation feedback',
            },
            {
              step: '03',
              icon: <Lock className="h-4 w-4 text-zii-cobalt" />,
              zh: '多批次离线无网盲测',
              en: 'Offline Blind Execution',
              subZh: '冻结代码在 3–8 批隐藏实例上限时独立运行，零大模型调用',
              subEn: 'Frozen solver runs on 3–8 unseen workloads with zero LLM calls',
            },
            {
              step: '04',
              icon: <FileCheck2 className="h-4 w-4 text-zii-teal" />,
              zh: '硬约束核验与 IRT 定标',
              en: 'Verification & IRT Score',
              subZh: '违约或超时记 0 分，可行解按相对目标差距聚合为 ZII-OR Score',
              subEn: 'Infeasible plans score 0; feasible plans aggregate via Bayesian IRT',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-zii-border/90 bg-zii-canvas/60 p-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-xs">
                  {item.icon}
                </div>
                <span className="font-mono text-xs font-bold text-zii-cobalt/65">
                  {item.step}
                </span>
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-zii-ink">
                {t(item.zh, item.en)}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                {t(item.subZh, item.subEn)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TOP MODELS SNAPSHOT + EMPIRICAL COST REDUCTION (Visual Side-by-Side) */}
      <section className="border-y border-zii-border/65 bg-zii-canvas/65 py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12">
          {/* Left: Top-5 Leaderboard Visual Bars */}
          <div className="flex flex-col justify-between rounded-3xl border border-zii-border bg-white p-6 shadow-soft lg:col-span-5">
            <div>
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-lg font-bold text-zii-ink sm:text-xl">
                  {t('榜单前五速览', 'Top-5 Systems')}
                </h2>
                <span className="font-mono text-[11px] font-semibold text-slate-400">
                  ZII-OR Score
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {ZII_OR_LEADERBOARD.slice(0, 5).map((m) => (
                  <div key={m.id}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-display font-bold text-zii-ink">
                        <span className="mr-2 font-mono text-slate-400">#{m.rank}</span>
                        {m.name}
                      </span>
                      <span className="font-mono text-sm font-extrabold text-zii-cobalt tabular-nums">
                        {m.ziiOrScore.toFixed(2)}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-zii-panel">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.min(100, m.ziiOrScore)}%`,
                          backgroundColor:
                            m.region === 'international' ? '#367AF6' : '#0D9488',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
              <span className="text-slate-400">
                {t('满分题 Full Pass 最高仅 1 / 82', 'Peak Full Pass: 1 / 82 Tasks')}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('leaderboard')}
                className="inline-flex items-center gap-1 font-semibold text-zii-cobalt hover:underline"
              >
                <span>{t('查看全部 9 款模型', 'All 9 Systems')}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right: Empirical Cost Reduction Bars */}
          <div className="rounded-3xl border border-zii-border bg-white p-6 shadow-soft lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-zii-ink sm:text-xl">
                {t('实证降本对比', 'Operational Cost Reduction')}
              </h2>
              <span className="rounded-full bg-zii-tealLight px-3 py-0.5 text-xs font-semibold text-zii-teal">
                {t('对比传统局部搜索基线', 'vs. Local Search Baseline')}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {OPERATING_COST_CASES.map((c) => {
                const baseline = c.bars.find((b) => b.kind === 'baseline')!;
                return (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-zii-border/80 bg-zii-canvas/55 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-display text-sm font-bold text-zii-ink">
                          {t(c.titleZh, c.titleEn)}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-400">
                          {t(c.workloadZh, c.workloadEn)}
                        </div>
                      </div>
                      <span className="shrink-0 rounded-xl bg-zii-tealLight px-2.5 py-1 font-mono text-sm font-extrabold text-zii-teal">
                        ↓ {c.savingVsLocalSearchPct}%
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {c.bars
                        .filter((b) => b.kind !== 'rule')
                        .map((b) => {
                          const wPct = Math.min(100, (b.value / baseline.value) * 100);
                          return (
                            <div key={b.labelEn}>
                              <div className="flex justify-between text-[11px]">
                                <span
                                  className={
                                    b.kind === 'winner'
                                      ? 'font-bold text-zii-cobalt'
                                      : 'text-slate-600'
                                  }
                                >
                                  {t(b.labelZh, b.labelEn)}
                                </span>
                                <span className="font-mono font-semibold text-slate-700 tabular-nums">
                                  {t(b.displayZh, b.displayEn)}
                                </span>
                              </div>
                              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white">
                                <div
                                  className="h-full rounded-full"
                                  style={{
                                    width: `${wPct}%`,
                                    backgroundColor:
                                      b.kind === 'winner'
                                        ? '#367AF6'
                                        : b.kind === 'runnerup'
                                        ? '#7FB0FF'
                                        : '#CBD5E1',
                                  }}
                                />
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-zii-panel/70 px-4 py-2.5 text-xs text-zii-navy">
              <span className="font-semibold">
                {t('服务履约率审计（航司机型指派 210 项承诺）：', 'Service Fulfillment Audit (210 Airline Commitments):')}
              </span>
              <span className="font-mono font-bold text-zii-cobalt">
                GPT-6.3 Astra 89.5% vs. GPT-6.2 Sol 20.0%
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 8 DOMAINS & 5 CERTIFIED TARGET SOURCES */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-xl font-bold tracking-tight text-zii-ink sm:text-2xl">
            {t('8 大领域与题源分布', 'Domains & Certified Targets')}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('tasks')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-zii-cobalt hover:underline"
          >
            <span>{t('查看 6 道代表性样题', 'View 6 Example Tasks')}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 8-Domain Visual Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ZII_OR_DOMAINS.map((d) => (
            <button
              key={d.key}
              type="button"
              onClick={() => onNavigate('tasks')}
              className="group rounded-2xl border border-zii-border/85 bg-white p-4 text-left shadow-soft transition hover:border-zii-cobalt/45"
            >
              <div className="flex items-center justify-between">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: d.color }}
                />
                <span className="font-mono text-xs font-bold text-slate-400">
                  {d.tasks} {t('题', 'tasks')}
                </span>
              </div>
              <div className="mt-2.5 font-display text-sm font-bold text-zii-ink group-hover:text-zii-cobalt">
                {t(d.nameZh, d.nameEn)}
              </div>
              <div className="mt-1 line-clamp-1 text-[11px] text-slate-400">
                {d.hiddenInstances} {t('个盲测实例', 'hidden instances')}
              </div>
            </button>
          ))}
        </div>

        {/* Compact 5-Source Reference Target Table */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-zii-border bg-white shadow-soft">
          <table className="min-w-full divide-y divide-zii-border/70 text-xs sm:text-sm">
            <thead className="bg-zii-panel/75 font-bold text-zii-navy">
              <tr>
                <th className="px-4 py-3 text-left">{t('题目来源', 'Source Category')}</th>
                <th className="px-3 py-3 text-right">{t('题数', 'Tasks')}</th>
                <th className="px-3 py-3 text-right">{t('公开例', 'Public')}</th>
                <th className="px-3 py-3 text-right">{t('隐藏例', 'Hidden')}</th>
                <th className="px-3 py-3 text-right">{t('最优解证明', 'Certified Opt')}</th>
                <th className="px-3 py-3 text-right">{t('核验可行方案', 'Verified Plan')}</th>
                <th className="px-4 py-3 text-right">{t('文献/下界', 'Lit. / Bound')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
              {ZII_OR_SOURCES.map((s) => (
                <tr key={s.key} className="hover:bg-zii-canvas/60">
                  <td className="px-4 py-2.5 font-sans font-semibold text-zii-ink">
                    {t(s.nameZh, s.nameEn)}
                  </td>
                  <td className="px-3 py-2.5 text-right font-bold text-zii-cobalt">{s.tasks}</td>
                  <td className="px-3 py-2.5 text-right text-slate-500">{s.publicInstances}</td>
                  <td className="px-3 py-2.5 text-right font-semibold text-zii-ink">{s.hiddenInstances}</td>
                  <td className="px-3 py-2.5 text-right text-slate-600">{s.optZii + s.optExternal}</td>
                  <td className="px-3 py-2.5 text-right text-slate-600">{s.planTargets}</td>
                  <td className="px-4 py-2.5 text-right text-slate-600">
                    {s.publishedTargets + s.boundTargets}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 font-mono text-[11px] text-slate-400 select-all">
          {BENCHMARK_CANARY_LINE}
        </p>
      </section>
    </div>
  );
};
