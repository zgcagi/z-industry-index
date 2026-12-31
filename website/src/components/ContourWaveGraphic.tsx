import React, { useMemo } from 'react';

interface ContourWaveGraphicProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Pure SVG recreation of the signature 3D optimization contour landscape & solver trajectory
 * from Slide 1, Slide 3, and Slide 10 of the official Z Industry Index presentation deck.
 */
export const ContourWaveGraphic: React.FC<ContourWaveGraphicProps> = ({
  variant = 'light',
  className = '',
}) => {
  const { lines, trajectoryD, trajectoryPoints } = useMemo(() => {
    const numCurves = 34;
    const samples = 72;
    const width = 560;

    // Smooth twin-peak + valley objective surface matching Slide 1 right illustration
    const elevation = (u: number, v: number) => {
      const peakRight =
        132 * Math.exp(-Math.pow((u - 0.78) / 0.16, 2) - Math.pow((v - 0.48) / 0.36, 2));
      const peakLeft =
        68 * Math.exp(-Math.pow((u - 0.27) / 0.17, 2) - Math.pow((v - 0.52) / 0.38, 2));
      const saddleBasin =
        -46 * Math.exp(-Math.pow((u - 0.49) / 0.18, 2) - Math.pow((v - 0.56) / 0.34, 2));
      const ripple = 10 * Math.sin(u * Math.PI * 2.2 + v * 1.4);
      return peakRight + peakLeft + saddleBasin + ripple;
    };

    const project = (u: number, v: number) => {
      const z = elevation(u, v);
      const x = 34 + u * (width - 68) + (v - 0.5) * 38;
      const y = 265 + (v - 0.5) * 128 - z;
      return { x, y, z };
    };

    const generatedLines: { d: string; opacity: number; strokeWidth: number }[] = [];
    for (let j = 0; j < numCurves; j++) {
      const v = j / (numCurves - 1);
      const pts: string[] = [];
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const p = project(u, v);
        pts.push(`${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
      }
      const centerBoost = 1 - Math.abs(v - 0.5) * 1.15;
      generatedLines.push({
        d: pts.join(' '),
        opacity: variant === 'light' ? 0.14 + 0.32 * Math.max(0, centerBoost) : 0.1 + 0.22 * Math.max(0, centerBoost),
        strokeWidth: j % 4 === 0 ? 1.25 : 0.85,
      });
    }

    // Ascending optimization solver trajectory from basin minimum up to global peak (5 discrete steps)
    const trajStops: [number, number][] = [
      [0.47, 0.78],
      [0.44, 0.61],
      [0.52, 0.49],
      [0.63, 0.45],
      [0.72, 0.46],
      [0.79, 0.47],
    ];
    const denseTraj: string[] = [];
    const denseSteps = 60;
    for (let s = 0; s <= denseSteps; s++) {
      const t = s / denseSteps;
      // Smooth Catmull/piecewise interpolation across trajStops
      const scaled = t * (trajStops.length - 1);
      const idx = Math.min(trajStops.length - 2, Math.floor(scaled));
      const frac = scaled - idx;
      const smooth = frac * frac * (3 - 2 * frac);
      const u = trajStops[idx][0] * (1 - smooth) + trajStops[idx + 1][0] * smooth;
      const v = trajStops[idx][1] * (1 - smooth) + trajStops[idx + 1][1] * smooth;
      const p = project(u, v);
      denseTraj.push(`${s === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
    }

    const nodes = trajStops.map(([u, v], idx) => ({
      ...project(u, v),
      isFinal: idx === trajStops.length - 1,
    }));

    return {
      lines: generatedLines,
      trajectoryD: denseTraj.join(' '),
      trajectoryPoints: nodes,
    };
  }, [variant]);

  const wireStroke = variant === 'light' ? '#4B8BF8' : '#FFFFFF';
  const pathStroke = variant === 'light' ? '#367AF6' : '#5EEAD4';

  return (
    <svg
      viewBox="0 0 560 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`ziiGlow-${variant}`} cx="68%" cy="38%" r="52%">
          <stop
            offset="0%"
            stopColor={variant === 'light' ? '#639BFF' : '#93C5FD'}
            stopOpacity={variant === 'light' ? '0.2' : '0.22'}
          />
          <stop
            offset="100%"
            stopColor={variant === 'light' ? '#639BFF' : '#367AF6'}
            stopOpacity="0"
          />
        </radialGradient>
      </defs>

      <ellipse cx="370" cy="170" rx="210" ry="145" fill={`url(#ziiGlow-${variant})`} />

      {lines.map((ln, idx) => (
        <path
          key={idx}
          d={ln.d}
          stroke={wireStroke}
          strokeOpacity={ln.opacity}
          strokeWidth={ln.strokeWidth}
          strokeLinecap="round"
        />
      ))}

      {variant === 'light' && (
        <>
          <path
            d={trajectoryD}
            stroke={pathStroke}
            strokeOpacity="0.2"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d={trajectoryD}
            stroke={pathStroke}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {trajectoryPoints.map((pt, idx) => (
            <g key={idx}>
              {pt.isFinal && (
                <circle cx={pt.x} cy={pt.y} r="10" fill="#367AF6" fillOpacity="0.18" />
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={pt.isFinal ? '4.8' : '3.6'}
                fill={pt.isFinal ? '#0D9488' : '#367AF6'}
                stroke="#FFFFFF"
                strokeWidth="1.6"
              />
            </g>
          ))}
        </>
      )}
    </svg>
  );
};
