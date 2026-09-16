import { motion } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';

interface VisualProps {
  accent: string;
  accentSecondary?: string;
  reducedMotion?: boolean;
}

// ===================================================================
// 01 -- Full-Stack Development: a small layered "workspace" -- a ghost
// browser window behind an active code editor, with a blinking cursor
// and a line that periodically "types" itself in.
// ===================================================================
export const FullStackVisual = ({ accent, reducedMotion }: VisualProps) => (
  <div className="service-visual relative h-full w-full">
    {/* Ghost browser window, further back */}
    <div
      className="svc-layer-mid absolute right-2 top-12 h-[56%] w-[80%] overflow-hidden rounded-lg border border-white/15 bg-white/[0.03]"
      style={{ transform: 'rotate(-3deg)' }}
    >
      <div className="flex items-center gap-1 border-b border-white/10 px-2 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="ml-1 h-1 w-10 rounded-full bg-white/15" />
      </div>
    </div>

    {/* Active code editor window, in front */}
    <div className="absolute right-5 top-10 h-[66%] w-[86%] overflow-hidden rounded-lg border border-white/20 bg-[#0a0e1a] shadow-xl">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#FF5F56]/80" />
        <span className="h-2 w-2 rounded-full bg-[#FFBD2E]/80" />
        <span className="h-2 w-2 rounded-full bg-[#27C93F]/80" />
      </div>
      <div className="flex flex-col gap-2 p-3">
        <div className="h-1.5 w-[52%] rounded-full" style={{ background: accent, opacity: 0.85 }} />
        <div className="h-1.5 w-[76%] rounded-full" style={{ background: '#6FD8FF', opacity: 0.8 }} />
        <div className="ml-3 h-1.5 w-[36%] rounded-full" style={{ background: 'rgba(255,255,255,0.5)' }} />
        <div className="ml-3 h-1.5 w-[60%] rounded-full" style={{ background: accent, opacity: 0.75 }} />
        <div className="ml-3 h-1.5 w-[44%] rounded-full" style={{ background: '#6FD8FF', opacity: 0.55 }} />
        <div className="h-1.5 w-[30%] rounded-full" style={{ background: 'rgba(255,255,255,0.4)' }} />
        <div className="flex items-center gap-1">
          <div
            className={`h-1.5 rounded-full ${reducedMotion ? 'w-[46%]' : 'svc-line-type'}`}
            style={{ background: accent, opacity: 0.85, maxWidth: '46%' }}
          />
          {!reducedMotion && <span className="svc-cursor h-2.5 w-[2px]" style={{ background: '#6FD8FF' }} />}
        </div>
      </div>
    </div>

    <svg viewBox="0 0 80 40" className="svc-layer-back absolute bottom-2 left-1 h-8 w-16" aria-hidden="true">
      <g stroke={accent} strokeWidth="1.2">
        <line x1="6" y1="30" x2="26" y2="16" />
        <line x1="26" y1="16" x2="50" y2="24" />
      </g>
      <circle cx="6" cy="30" r="2.4" fill={accent} />
      <circle cx="26" cy="16" r="2.4" fill="#6FD8FF" />
      <circle cx="50" cy="24" r="2.4" fill={accent} />
    </svg>
  </div>
);

// ===================================================================
// 02 -- Digital Learning Platforms: a legible LMS panel -- two named
// progress bars, a course card (thumbnail + title bars + progress +
// play), and a small AI-assist sparkle badge.
// ===================================================================
export const LearningVisual = ({ accent, accentSecondary }: VisualProps) => (
  <div className="service-visual relative h-full w-full">
    <div
      className="svc-layer-mid absolute right-2 top-12 h-[52%] w-[80%] rounded-lg border border-white/12 bg-white/[0.03]"
      style={{ transform: 'rotate(2.5deg)' }}
    />

    <div className="absolute right-5 top-10 flex h-[66%] w-[86%] flex-col gap-2 rounded-lg border border-white/20 bg-[#0a0e1a] p-3 shadow-xl">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-semibold uppercase tracking-wider text-white/80">My Learning</span>
        <span className="flex h-4 w-4 items-center justify-center rounded-full" style={{ background: `${accent}40` }}>
          <Sparkles className="h-2.5 w-2.5" style={{ color: accent }} strokeWidth={2.25} />
        </span>
      </div>

      {[
        { label: 'Data & AI', pct: 78, color: accent, cls: 'svc-bar-1' },
        { label: 'Digital Skills', pct: 61, color: accentSecondary ?? '#6FD8FF', cls: 'svc-bar-2' },
      ].map((row) => (
        <div key={row.label} className="flex flex-col gap-1">
          <span className="text-[8px] font-medium text-white/60">{row.label}</span>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className={row.cls} style={{ width: `${row.pct}%`, height: '100%', borderRadius: 999, background: row.color, opacity: 0.85 }} />
          </div>
        </div>
      ))}

      <div className="mt-auto flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] p-1.5">
        <div
          className="flex h-8 w-11 flex-shrink-0 items-center justify-center rounded"
          style={{ background: `linear-gradient(135deg, ${accent}55, ${(accentSecondary ?? '#6FD8FF')}33)` }}
        >
          <Play className="h-3 w-3 translate-x-[1px]" style={{ color: '#fff' }} fill="#fff" strokeWidth={0} />
        </div>
        <div className="flex flex-1 flex-col gap-1">
          <span className="h-1 w-full rounded-full bg-white/25" />
          <span className="h-1 w-2/3 rounded-full bg-white/15" />
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
            <span className="block h-full w-[40%] rounded-full" style={{ background: accent, opacity: 0.8 }} />
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ===================================================================
// 03 -- Data & AI: an input -> model -> output node graph (not a
// brain), with a pulse that reveals itself along one connection on
// hover and NLP/CV/ML tags attached to their output nodes.
// ===================================================================
export const DataAiVisual = ({ accent, reducedMotion }: VisualProps) => {
  const inputs = [
    { x: 12, y: 30 },
    { x: 12, y: 62 },
  ];
  const model = { x: 48, y: 46 };
  const outputs = [
    { x: 72, y: 34, tag: 'NLP' },
    { x: 88, y: 50, tag: 'CV' },
    { x: 78, y: 76, tag: 'ML' },
  ];

  return (
    <div className="service-visual relative h-full w-full">
      <svg viewBox="0 0 100 90" className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)]" preserveAspectRatio="none">
        <g className="svc-layer-mid" stroke={accent} strokeWidth="0.7">
          {inputs.map((n, i) => (
            <line key={`bg-${i}`} x1={n.x} y1={n.y} x2={model.x} y2={model.y} />
          ))}
        </g>
        <g className="svc-layer-fore" stroke={accent} strokeWidth="0.8" strokeOpacity="0.6">
          {outputs.map((n, i) => (
            <line key={`mid-${i}`} x1={model.x} y1={model.y} x2={n.x} y2={n.y} />
          ))}
        </g>

        {!reducedMotion && (
          <circle className="svc-pulse-dot" r="1.8" fill="#fff">
            <animateMotion dur="2.6s" repeatCount="indefinite" path={`M${model.x} ${model.y} L${outputs[1].x} ${outputs[1].y}`} />
          </circle>
        )}

        <g className="svc-layer-fore">
          {inputs.map((n, i) => (
            <circle key={`in-${i}`} cx={n.x} cy={n.y} r="2.6" fill={accent} />
          ))}
          <circle cx={model.x} cy={model.y} r="4.6" fill={accent} fillOpacity="0.55" stroke={accent} strokeWidth="1" />
          {outputs.map((n, i) => (
            <circle key={`out-${i}`} cx={n.x} cy={n.y} r="2.1" fill="#6FD8FF" />
          ))}
        </g>
      </svg>

      {outputs.map((n) => (
        <span
          key={n.tag}
          className="svc-layer-fore absolute rounded-full border px-1.5 py-[1px] text-[8px] font-semibold tracking-wide"
          style={{
            left: `calc(${n.x}% - 8px)`,
            top: `calc(${n.y}% - 8px)`,
            borderColor: `${accent}70`,
            color: accent,
            background: '#0a0e1acc',
          }}
        >
          {n.tag}
        </span>
      ))}
    </div>
  );
};

// ===================================================================
// 04 -- Cloud & DevOps: cloud -> containers -> server pipeline, plus a
// small horizontal BUILD -> DEPLOY -> SCALE strip and the exact stack
// already named in the service description.
// ===================================================================
export const CloudVisual = ({ accent, accentSecondary }: VisualProps) => (
  <div className="service-visual relative h-full w-full">
    <svg viewBox="0 0 140 120" className="absolute inset-x-3 top-2 h-[70%] w-[calc(100%-1.5rem)]" preserveAspectRatio="xMidYMid meet">
      <g className="svc-layer-fore">
        <path
          d="M40 34 a12 12 0 0 1 -2 -23.8 A15.5 15.5 0 0 1 68 9 a11 11 0 0 1 14.5 10.8 A9.5 9.5 0 0 1 94 34 Z"
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
        />
      </g>

      <g className="svc-layer-fore" stroke={accent} strokeWidth="1.1" strokeOpacity="0.55">
        <line x1="55" y1="34" x2="35" y2="58" />
        <line x1="80" y1="34" x2="100" y2="58" />
        <line x1="35" y1="74" x2="62" y2="92" />
        <line x1="100" y1="74" x2="73" y2="92" />
      </g>

      <g className="svc-layer-fore">
        <rect x="20" y="58" width="30" height="20" rx="4" fill={`${accent}14`} stroke={accent} strokeWidth="1.2" style={{ filter: `drop-shadow(0 0 3px ${accent}55)` }} />
        <rect x="90" y="58" width="30" height="20" rx="4" fill={`${accent}14`} stroke={accent} strokeWidth="1.2" style={{ filter: `drop-shadow(0 0 3px ${accent}55)` }} />
        <rect
          x="45"
          y="92"
          width="50"
          height="16"
          rx="4"
          fill={`${(accentSecondary ?? accent)}14`}
          stroke={accentSecondary ?? accent}
          strokeWidth="1.2"
          style={{ filter: `drop-shadow(0 0 3px ${(accentSecondary ?? accent)}55)` }}
        />
      </g>
    </svg>

    <span className="svc-layer-fore absolute left-[8%] top-[46%] text-[8px] font-semibold text-white/75">Docker</span>
    <span className="svc-layer-fore absolute right-[5%] top-[46%] text-[8px] font-semibold text-white/75">K8s</span>
    <span
      className="svc-layer-fore absolute bottom-[24%] left-[28%] text-[8px] font-semibold"
      style={{ color: accentSecondary ?? accent }}
    >
      Azure &middot; AWS
    </span>

    <div className="svc-layer-mid absolute inset-x-4 bottom-3 flex items-center justify-between text-[7px] font-semibold uppercase tracking-widest text-white/55">
      <span>Build</span>
      <span aria-hidden="true">&rarr;</span>
      <span>Deploy</span>
      <span aria-hidden="true">&rarr;</span>
      <span>Scale</span>
    </div>
  </div>
);

// ===================================================================
// 05 -- Data Visualization: a compact analytics-dashboard scene -- a
// self-drawing line chart with an area fill over subtle grid lines, a
// bar chart, a donut, and neutral labels instead of invented KPIs.
// ===================================================================
export const DashboardVisual = ({ accent, accentSecondary, reducedMotion }: VisualProps) => (
  <div className="service-visual relative h-full w-full">
    <div className="absolute inset-x-6 bottom-5 top-10 flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-semibold uppercase tracking-wider text-white/70">Performance Overview</span>
        <div className="flex items-center gap-4">
          {[
            { label: 'Trend', color: accent },
            { label: 'Volume', color: '#6FD8FF' },
            { label: 'Rate', color: accentSecondary ?? '#FF9F43' },
          ].map((kpi) => (
            <span key={kpi.label} className="flex items-center gap-1 text-[8px] font-semibold uppercase tracking-wide" style={{ color: kpi.color, opacity: 0.85 }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: kpi.color }} />
              {kpi.label}
            </span>
          ))}
        </div>
      </div>

      <div className="grid flex-1 grid-cols-3 gap-3">
        <div className="relative col-span-2 overflow-hidden rounded-xl border border-white/12 bg-white/[0.03] p-3">
          <svg viewBox="0 0 100 40" className="h-full w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="svc-area-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
                <stop offset="100%" stopColor={accent} stopOpacity="0" />
              </linearGradient>
            </defs>
            <g className="svc-layer-back" stroke="#fff" strokeWidth="0.5">
              <line x1="0" y1="10" x2="100" y2="10" />
              <line x1="0" y1="20" x2="100" y2="20" />
              <line x1="0" y1="30" x2="100" y2="30" />
            </g>
            <motion.polygon
              points="0,32 15,24 30,28 45,14 60,18 75,6 100,10 100,40 0,40"
              fill="url(#svc-area-fill)"
              initial={reducedMotion ? undefined : { opacity: 0 }}
              whileInView={reducedMotion ? undefined : { opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1, delay: 0.6 }}
            />
            <motion.polyline
              points="0,32 15,24 30,28 45,14 60,18 75,6 100,10"
              fill="none"
              stroke={accent}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reducedMotion ? undefined : { pathLength: 0 }}
              whileInView={reducedMotion ? undefined : { pathLength: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            />
            <circle cx="75" cy="6" r="2" fill={accent} />
          </svg>
          <div className="mt-1 flex h-8 items-end gap-1">
            {[40, 65, 50, 80, 60, 90, 45, 70].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm"
                style={{ height: `${h}%`, background: i % 2 === 0 ? accent : (accentSecondary ?? '#6FD8FF'), opacity: 0.7 }}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.03]">
          <svg viewBox="0 0 36 36" className="h-12 w-12 -rotate-90">
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="3" />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke={accentSecondary ?? accent}
              strokeWidth="3"
              strokeDasharray="97.4"
              strokeDashoffset="27"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-[9px] font-semibold" style={{ color: accentSecondary ?? accent, opacity: 0.9 }}>
            72%
          </span>
        </div>
      </div>
    </div>
  </div>
);
