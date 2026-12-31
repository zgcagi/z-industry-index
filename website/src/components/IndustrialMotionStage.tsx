import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { useLang } from '../i18n/context';

interface IndustrialMotionStageProps {
  onOpenOr: () => void;
}

interface StageSlide {
  id: 'or' | 'design' | 'sim' | 'control';
  code: string;
  live: boolean;
  titleZh: string;
  titleEn: string;
  captionZh: string;
  captionEn: string;
  statLabel: string;
}

const SLIDES: StageSlide[] = [
  {
    id: 'or',
    code: 'ZII-OR',
    live: true,
    titleZh: '运筹优化 · 多批次大规模全局求解',
    titleEn: 'Operations Research · Reusable Industrial Solvers',
    captionZh: '8 大产业领域 · 82 道题 · 511 个盲测实例',
    captionEn: '8 Sectors · 82 Tasks · 511 Unseen Test Workloads',
    statLabel: 'TOP SCORE 58.41 / 100',
  },
  {
    id: 'design',
    code: 'ZII-Design',
    live: false,
    titleZh: '工程设计 · 结构拓扑与电路综合',
    titleEn: 'Engineering Design · Structural & Circuit Synthesis',
    captionZh: '后续发布 · 航空机翼载荷、机械结构与电路性能核验',
    captionEn: 'Upcoming · Aerodynamic Wing Load, CAD & Circuit Verification',
    statLabel: 'UPCOMING TRACK 02',
  },
  {
    id: 'sim',
    code: 'ZII-Sim',
    live: false,
    titleZh: '建模与仿真 · 多物理场高保真模拟',
    titleEn: 'Modeling & Simulation · Multi-Physics Field Solvers',
    captionZh: '后续发布 · 2.5D 芯片三维热场、流体气动与多工况响应',
    captionEn: 'Upcoming · 2.5D Chiplet Thermal Fields & CFD Response',
    statLabel: 'UPCOMING TRACK 03',
  },
  {
    id: 'control',
    code: 'ZII-Control & Diag',
    live: false,
    titleZh: '实时控制与故障诊断 · 抗扰稳态与自愈',
    titleEn: 'Feedback Control & Fault Recovery',
    captionZh: '后续发布 · 风电变桨控制、电网抗扰与云服务根因排障',
    captionEn: 'Upcoming · Closed-Loop MPC Stability & Root-Cause Recovery',
    statLabel: 'UPCOMING TRACKS 04–05',
  },
];

/**
 * RoboDojo-inspired wide visual hero stage: minimal typography paired with a smooth 60fps
 * interactive canvas simulation representing ZII's industrial engineering tracks.
 */
export const IndustrialMotionStage: React.FC<IndustrialMotionStageProps> = ({ onOpenOr }) => {
  const { t } = useLang();
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Auto-cycle slides every 7.5 seconds when playing
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SLIDES.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [playing]);

  // 60fps lightweight procedural industrial visualization canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let startTs = performance.now();
    const mode = SLIDES[activeIdx].id;

    const render = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(320, rect.width);
      const h = Math.max(240, rect.height);
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.save();
      ctx.scale(dpr, dpr);

      const elapsed = playing ? (now - startTs) * 0.001 : 2.4;

      // Airy sky-blue architectural gradient canvas
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#EEF5FF');
      bg.addColorStop(0.52, '#E4EFFF');
      bg.addColorStop(1, '#DCEBFF');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle clean coordinate dots
      ctx.fillStyle = 'rgba(54, 122, 246, 0.14)';
      const step = 34;
      for (let x = 22; x < w; x += step) {
        for (let y = 22; y < h; y += step) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (mode === 'or') {
        // Scene 1: Operations Research — Live optimization contour + multi-hub dispatch & VLSI routing paths
        const numLines = 22;
        for (let j = 0; j < numLines; j++) {
          const v = j / (numLines - 1);
          ctx.beginPath();
          for (let i = 0; i <= 64; i++) {
            const u = i / 64;
            const peak1 =
              88 *
              Math.exp(
                -Math.pow((u - 0.72) / 0.17, 2) - Math.pow((v - 0.46) / 0.35, 2)
              );
            const peak2 =
              48 *
              Math.exp(
                -Math.pow((u - 0.28) / 0.18, 2) - Math.pow((v - 0.54) / 0.36, 2)
              );
            const wave = 8 * Math.sin(u * 6 + elapsed * 1.1 + v * 2.5);
            const px = 40 + u * (w - 80) + (v - 0.5) * 44;
            const py = h * 0.68 + (v - 0.5) * 120 - peak1 - peak2 - wave;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = `rgba(54, 122, 246, ${0.12 + 0.24 * (1 - Math.abs(v - 0.5))})`;
          ctx.lineWidth = j % 3 === 0 ? 1.5 : 0.9;
          ctx.stroke();
        }

        // Animated network routing arcs & moving vehicle/packet pulses
        const hubs: [number, number][] = [
          [w * 0.18, h * 0.62],
          [w * 0.34, h * 0.42],
          [w * 0.5, h * 0.57],
          [w * 0.64, h * 0.36],
          [w * 0.77, h * 0.25],
          [w * 0.84, h * 0.5],
        ];
        const edges: [number, number][] = [
          [0, 1],
          [1, 2],
          [1, 3],
          [2, 3],
          [3, 4],
          [2, 5],
          [4, 5],
        ];

        edges.forEach(([a, b], idx) => {
          const [x1, y1] = hubs[a];
          const [x2, y2] = hubs[b];
          const cx = (x1 + x2) * 0.5;
          const cy = Math.min(y1, y2) - 26;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.quadraticCurveTo(cx, cy, x2, y2);
          ctx.strokeStyle = idx === 4 || idx === 2 ? '#2563EB' : 'rgba(37, 99, 235, 0.32)';
          ctx.lineWidth = idx === 4 || idx === 2 ? 2.2 : 1.4;
          ctx.stroke();

          // Traveling solver pulse along curve
          const tProg = (elapsed * 0.38 + idx * 0.21) % 1;
          const inv = 1 - tProg;
          const dotX = inv * inv * x1 + 2 * inv * tProg * cx + tProg * tProg * x2;
          const dotY = inv * inv * y1 + 2 * inv * tProg * cy + tProg * tProg * y2;
          ctx.beginPath();
          ctx.arc(dotX, dotY, 3.6, 0, Math.PI * 2);
          ctx.fillStyle = '#0D9488';
          ctx.fill();
        });

        hubs.forEach(([hx, hy], idx) => {
          const isOpt = idx === 4;
          if (isOpt) {
            const pulseR = 12 + 5 * Math.sin(elapsed * 3);
            ctx.beginPath();
            ctx.arc(hx, hy, pulseR, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(13, 148, 136, 0.18)';
            ctx.fill();
          }
          ctx.beginPath();
          ctx.arc(hx, hy, isOpt ? 6 : 4.5, 0, Math.PI * 2);
          ctx.fillStyle = isOpt ? '#0D9488' : '#367AF6';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#FFFFFF';
          ctx.stroke();
        });
      } else if (mode === 'design') {
        // Scene 2: Engineering Design — Parametric airfoil streamlines & structural truss mesh
        const cx = w * 0.5;
        const cy = h * 0.48;
        const chord = Math.min(w * 0.48, 340);

        // Streamlines flowing smoothly around airfoil
        for (let k = -5; k <= 5; k++) {
          if (k === 0) continue;
          ctx.beginPath();
          for (let i = 0; i <= 80; i++) {
            const u = i / 80;
            const x = w * 0.1 + u * w * 0.8;
            const dx = (x - cx) / (chord * 0.55);
            const deflect =
              k * 18 +
              Math.sign(k) * 26 * Math.exp(-dx * dx * 1.35) +
              3 * Math.sin(u * 10 - elapsed * 2.6);
            const y = cy + deflect;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = 'rgba(54, 122, 246, 0.28)';
          ctx.lineWidth = 1.3;
          ctx.stroke();
        }

        // Airfoil contour & internal lightweight rib truss
        const x0 = cx - chord * 0.5;
        const upperPts: [number, number][] = [];
        const lowerPts: [number, number][] = [];
        const segs = 32;
        for (let i = 0; i <= segs; i++) {
          const s = i / segs;
          const thickness =
            0.16 *
            chord *
            (2.969 * Math.sqrt(s) - 1.26 * s - 3.516 * s * s + 2.843 * s * s * s - 1.015 * Math.pow(s, 4));
          const camber = 0.045 * chord * Math.sin(Math.PI * s);
          const px = x0 + s * chord;
          upperPts.push([px, cy - camber - thickness]);
          lowerPts.push([px, cy - camber + thickness * 0.72]);
        }

        ctx.beginPath();
        upperPts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        for (let i = lowerPts.length - 1; i >= 0; i--) {
          ctx.lineTo(lowerPts[i][0], lowerPts[i][1]);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = '#2563EB';
        ctx.stroke();

        // Internal truss ribs
        ctx.strokeStyle = 'rgba(13, 148, 136, 0.65)';
        ctx.lineWidth = 1.3;
        for (let i = 3; i < segs - 2; i += 3) {
          ctx.beginPath();
          ctx.moveTo(upperPts[i][0], upperPts[i][1]);
          ctx.lineTo(lowerPts[i][0], lowerPts[i][1]);
          if (i + 3 < segs - 1) {
            ctx.lineTo(upperPts[i + 3][0], upperPts[i + 3][1]);
          }
          ctx.stroke();
        }
      } else if (mode === 'sim') {
        // Scene 3: Multi-Physics 2.5D Chiplet Interposer Thermal Field Simulation
        const cols = 18;
        const rows = 10;
        const gridW = Math.min(w * 0.7, 460);
        const gridH = Math.min(h * 0.62, 230);
        const gx0 = (w - gridW) * 0.5;
        const gy0 = (h - gridH) * 0.48;
        const cw = gridW / cols;
        const ch = gridH / rows;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const u = (c + 0.5) / cols;
            const v = (r + 0.5) / rows;
            const hot1 = Math.exp(
              -Math.pow((u - 0.34 - 0.04 * Math.sin(elapsed)) / 0.18, 2) -
                Math.pow((v - 0.45) / 0.28, 2)
            );
            const hot2 = Math.exp(
              -Math.pow((u - 0.68) / 0.16, 2) -
                Math.pow((v - 0.55 + 0.04 * Math.cos(elapsed)) / 0.25, 2)
            );
            const temp = Math.min(1, (hot1 * 0.85 + hot2 * 0.75));
            const red = Math.round(54 + temp * 185);
            const green = Math.round(130 + (1 - Math.abs(temp - 0.5) * 1.4) * 55);
            const blue = Math.round(246 - temp * 135);
            ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, 0.82)`;
            ctx.beginPath();
            ctx.roundRect(gx0 + c * cw + 1.5, gy0 + r * ch + 1.5, cw - 3, ch - 3, 4);
            ctx.fill();
          }
        }
        // Chiplet die outlines
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(gx0 + cw * 2, gy0 + ch * 1.5, cw * 6, ch * 7);
        ctx.strokeRect(gx0 + cw * 10, gy0 + ch * 2, cw * 6, ch * 6);
      } else {
        // Scene 4: Real-Time Feedback Control — Disturbance impulse vs MPC stabilized setpoint
        const left = w * 0.1;
        const right = w * 0.9;
        const midY = h * 0.48;

        // Target setpoint line
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(left, midY);
        ctx.lineTo(right, midY);
        ctx.strokeStyle = 'rgba(30, 58, 95, 0.35)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.setLineDash([]);

        // Uncontrolled disturbance oscillation (faint)
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const u = i / 120;
          const x = left + u * (right - left);
          const env = u > 0.18 ? Math.exp(-(u - 0.18) * 1.4) : 0;
          const y = midY - env * 74 * Math.sin((u - 0.18) * 26 - elapsed * 2.2);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.6)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Closed-loop MPC fast-damped response (vibrant azure-teal)
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const u = i / 120;
          const x = left + u * (right - left);
          const env = u > 0.18 ? Math.exp(-(u - 0.18) * 6.5) : 0;
          const y = midY - env * 52 * Math.sin((u - 0.18) * 18 - elapsed * 2.2);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.8;
        ctx.stroke();
      }

      ctx.restore();
      if (playing) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeIdx, playing]);

  const current = SLIDES[activeIdx];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-zii-border bg-white p-2 shadow-elevated sm:p-3">
        <div className="relative aspect-[16/9] max-h-[470px] w-full overflow-hidden rounded-2xl bg-zii-panel">
          <canvas ref={canvasRef} className="h-full w-full" />

          {/* Clean Floating Top-Left Track Tag */}
          <div className="absolute left-4 top-4 flex items-center gap-2 sm:left-6 sm:top-6">
            <span className="rounded-full bg-white/90 px-3 py-1 font-mono text-xs font-bold text-zii-cobalt shadow-xs backdrop-blur-md">
              {current.code}
            </span>
            <span className="hidden rounded-full bg-white/80 px-3 py-1 font-mono text-[11px] font-semibold text-slate-600 backdrop-blur-md sm:inline-block">
              {current.statLabel}
            </span>
          </div>

          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause animation' : 'Play animation'}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-zii-navy shadow-xs backdrop-blur-md transition hover:bg-white sm:right-6 sm:top-6"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>

          {/* Clean Frosted Bottom Overlay Bar */}
          <div className="absolute inset-x-3 bottom-3 flex flex-col justify-between gap-3 rounded-2xl border border-white/70 bg-white/88 px-4 py-3.5 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <div className="font-display text-base font-bold text-zii-ink sm:text-lg">
                {t(current.titleZh, current.titleEn)}
              </div>
              <div className="text-xs text-slate-500">
                {t(current.captionZh, current.captionEn)}
              </div>
            </div>

            {current.live ? (
              <button
                type="button"
                onClick={onOpenOr}
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-zii-cobalt px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-zii-cobaltDark sm:self-auto"
              >
                {t('进入 ZII-OR 专项', 'Explore ZII-OR')}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="inline-flex shrink-0 items-center self-start rounded-full bg-zii-panel px-3.5 py-1.5 text-xs font-semibold text-zii-cobalt sm:self-auto">
                {t('筹备中 · Coming Soon', 'Coming Soon')}
              </span>
            )}
          </div>
        </div>

        {/* Minimal 4-Track Switcher Tabs below stage */}
        <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {SLIDES.map((s, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs transition ${
                  active
                    ? 'bg-zii-panel font-bold text-zii-cobalt'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-zii-ink'
                }`}
              >
                <span className="truncate">{s.code}</span>
                <span
                  className={`ml-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                    s.live ? 'bg-zii-cobalt' : 'bg-slate-300'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
