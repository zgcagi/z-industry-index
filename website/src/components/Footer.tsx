import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Mail, MessageSquarePlus } from 'lucide-react';
import { BENCHMARK_CANARY_LINE, SITE_CONFIG, assetUrl } from '../config/site';
import { ZII_OR_BIBTEX } from '../data/ziiData';
import { useLang } from '../i18n/context';
import { ActivePage, ZiiLogoMark } from './Navbar';

interface FooterProps {
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

export const ParticipateAndCiteSection: React.FC = () => {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyBib = async () => {
    try {
      await navigator.clipboard.writeText(ZII_OR_BIBTEX);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmailPlaceholder);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section id="participate" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Track A: Submit a Model / Agent Harness */}
        <div className="flex flex-col justify-between rounded-3xl border border-zii-border bg-white p-6 shadow-card sm:p-8">
          <div>
            <span className="rounded-full bg-zii-panel px-3 py-1 text-xs font-semibold text-zii-cobalt">
              {t('模型与智能体评测', 'Model & Agent Evaluation')}
            </span>
            <h2 className="mt-3.5 font-display text-2xl font-bold text-zii-ink">
              {t('提交新模型参与评测', 'Submit a System')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t(
                '采用 2 小时隔离容器开发 + 511 个未公开隐藏实例离线无网盲测协议。固定贝叶斯 IRT 题目参数确保新增模型直接映射至同一 0–100 标尺。',
                'Evaluated under a 2-hour isolated development budget followed by offline blind execution on 511 hidden instances, scored on the frozen 0–100 Bayesian IRT scale.'
              )}
            </p>

            <div className="mt-5 rounded-2xl border border-zii-border bg-zii-canvas p-4 font-mono text-xs text-zii-navy">
              <div className="mb-1.5 text-[11px] text-slate-400">
                {t('# 离线求解器标准 CLI 接口', '# Standard Offline Solver CLI')}
              </div>
              <code className="block font-semibold text-zii-cobalt">
                python3 main.py --instance &lt;instance.json&gt; --output &lt;solution.json&gt;
              </code>
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-zii-border/70 pt-2.5 text-[11px]">
                <div>
                  <span className="text-slate-400">{t('开发时限 ', 'Dev ')}</span>
                  <span className="font-bold text-zii-ink">7,200s</span>
                </div>
                <div>
                  <span className="text-slate-400">{t('运行上限 ', 'Exec ')}</span>
                  <span className="font-bold text-zii-ink">90–1,800s</span>
                </div>
                <div>
                  <span className="text-slate-400">{t('环境 ', 'Env ')}</span>
                  <span className="font-bold text-zii-ink">Py / C++ / HiGHS</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.modelSubmissionIssueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-zii-cobalt px-5 py-2.5 text-xs font-semibold text-white shadow-soft transition hover:bg-zii-cobaltDark"
            >
              <MessageSquarePlus className="h-4 w-4" />
              <span>{t('提交评测申请 (GitHub Issue)', 'Submit via GitHub Issue')}</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          </div>
        </div>

        {/* Track B: Enterprise Co-Building (Airy Light Sky-Azure Surface) */}
        <div className="flex flex-col justify-between rounded-3xl border border-zii-cobalt/25 bg-gradient-to-br from-[#EEF5FF] via-[#E6F0FF] to-[#DCEBFF] p-6 shadow-card sm:p-8">
          <div>
            <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-zii-cobalt">
              {t('产业联合共建', 'Enterprise Co-Building')}
            </span>
            <h2 className="mt-3.5 font-display text-2xl font-bold text-zii-ink">
              {t('联合共建 Z Industry Index', 'Co-Build Industrial Benchmarks')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t(
                '支持从“零业务数据审阅赛题规则”低门槛参与，或围绕运筹优化、工程设计、建模仿真、实时控制与故障诊断共同发布行业基准。',
                'Start with zero data sharing by auditing task constraints, or co-develop new industrial benchmarks across OR, Design, Simulation, Control, and Diagnosis.'
              )}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {[
                { num: '01', zh: '一线专家审阅赛题规则', en: 'Audit Task Rules (Zero Data)' },
                { num: '02', zh: '对照现行方案核算收益', en: 'Benchmark Cost & Savings' },
                { num: '03', zh: '贡献脱敏业务场景命题', en: 'Propose Anonymized Scenarios' },
                { num: '04', zh: '联合验证行业智能体试点', en: 'Pilot Domain AI Agents' },
              ].map((item) => (
                <div
                  key={item.num}
                  className="flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white/75 px-3.5 py-2.5 text-xs shadow-xs"
                >
                  <span className="font-mono font-bold text-zii-cobalt">{item.num}</span>
                  <span className="font-semibold text-zii-ink">{t(item.zh, item.en)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Email & Issue Entry */}
          <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-white bg-white/85 p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5 text-xs">
              <Mail className="h-4 w-4 shrink-0 text-zii-cobalt" />
              <span className="font-mono font-semibold text-zii-ink">
                {SITE_CONFIG.contactEmailPlaceholder}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 rounded-full border border-zii-border bg-zii-canvas px-3 py-1.5 text-xs font-semibold text-zii-navy transition hover:border-zii-cobalt/40"
              >
                {copiedEmail ? <Check className="h-3.5 w-3.5 text-zii-teal" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedEmail ? t('已复制', 'Copied') : t('复制邮箱', 'Copy')}
              </button>
              <a
                href={SITE_CONFIG.enterpriseCoBuildIssueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-zii-cobalt px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-zii-cobaltDark"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" />
                <span>{t('合作登记 (Issue)', 'Co-Build Issue')}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Light BibTeX Citation Card */}
      <div className="mt-6 rounded-3xl border border-zii-border bg-white p-6 shadow-soft sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-base font-bold text-zii-ink">BibTeX</h3>
          <button
            type="button"
            onClick={handleCopyBib}
            className="inline-flex items-center gap-1.5 rounded-full border border-zii-border bg-zii-canvas px-3.5 py-1.5 text-xs font-semibold text-zii-cobalt transition hover:bg-zii-panel"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-zii-teal" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? t('已复制', 'Copied') : t('复制引用', 'Copy BibTeX')}
          </button>
        </div>
        <pre className="mt-3 overflow-x-auto rounded-2xl border border-zii-border/80 bg-zii-canvas p-4 font-mono text-xs leading-relaxed text-zii-navy">
          <code>{ZII_OR_BIBTEX}</code>
        </pre>
      </div>
    </section>
  );
};

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLang();

  return (
    <footer className="border-t border-zii-border/70 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <ZiiLogoMark className="h-6 w-6" />
          <span className="font-display text-sm font-bold text-zii-ink">
            Z Industry Index
          </span>
          <span className="text-slate-300">·</span>
          <span className="inline-flex items-center gap-1.5">
            <img
              src={assetUrl('assets/seal-zgca.png')}
              alt="Zhongguancun Academy"
              className="h-4 w-4 rounded-full object-contain"
            />
            <span>{t('北京中关村学院', 'Zhongguancun Academy')}</span>
          </span>
          <span className="text-slate-300">×</span>
          <span className="inline-flex items-center gap-1.5">
            <img
              src={assetUrl('assets/seal-zgcai.png')}
              alt="Zhongguancun Institute of AI"
              className="h-4 w-4 rounded-full object-contain"
            />
            <span>
              {t('中关村人工智能研究院', 'Zhongguancun Institute of AI')}
            </span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-500">
          <button type="button" onClick={() => onNavigate('home')} className="hover:text-zii-cobalt">
            {t('首页', 'Home')}
          </button>
          <button type="button" onClick={() => onNavigate('or')} className="hover:text-zii-cobalt">
            ZII-OR
          </button>
          <button
            type="button"
            onClick={() => onNavigate('leaderboard')}
            className="hover:text-zii-cobalt"
          >
            {t('排行榜', 'Leaderboard')}
          </button>
          <button type="button" onClick={() => onNavigate('tasks')} className="hover:text-zii-cobalt">
            {t('样题', 'Examples')}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('participate')}
            className="hover:text-zii-cobalt"
          >
            {t('参与评测', 'Participate')}
          </button>
          <a
            href={SITE_CONFIG.githubRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-zii-cobalt"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
      <div className="border-t border-slate-100 bg-zii-canvas/50 py-2.5">
        <div className="mx-auto max-w-6xl px-4 font-mono text-[10px] text-slate-400 select-all sm:px-6">
          {BENCHMARK_CANARY_LINE}
        </div>
      </div>
    </footer>
  );
};
