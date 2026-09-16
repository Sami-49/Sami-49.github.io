import { motion, type Variants } from 'framer-motion';
import {
  Video,
  Upload,
  Activity,
  FileText,
  Smartphone,
  Wifi,
  Server,
  Radar,
  Cpu,
  LayoutDashboard,
  FileInput,
  Scissors,
  Search,
  MessageSquare,
  type LucideIcon,
} from 'lucide-react';

interface DiagramProps {
  accent: string;
}

interface FlowStep {
  icon: LucideIcon;
  label: string;
}

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const FlowDiagram = ({ steps, accent, legend }: { steps: FlowStep[]; accent: string; legend?: string }) => (
  <div>
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={containerVariants}
      className="flex flex-wrap items-start justify-center gap-x-1 gap-y-6 py-6"
    >
      {steps.map((step, i) => (
        <div key={step.label} className="flex items-start gap-1">
          <motion.div variants={itemVariants} className="flex w-20 flex-col items-center gap-2">
            <div
              className="relative flex h-14 w-14 items-center justify-center rounded-2xl border"
              style={{ borderColor: `${accent}55`, background: `${accent}14` }}
            >
              <span
                className="absolute -left-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold"
                style={{ background: accent, color: '#0C0C0C' }}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <step.icon className="h-6 w-6" style={{ color: accent }} strokeWidth={1.5} />
            </div>
            <span className="text-center text-[10px] uppercase tracking-wide text-[#D7E2EA]/60">{step.label}</span>
          </motion.div>
          {i < steps.length - 1 && (
            <motion.svg
              variants={itemVariants}
              width="28"
              height="14"
              viewBox="0 0 28 14"
              className="mt-6 flex-shrink-0"
              aria-hidden="true"
            >
              <line x1="0" y1="7" x2="20" y2="7" stroke={accent} strokeOpacity={0.5} strokeWidth={1.5} />
              <path d="M18 2 L24 7 L18 12" fill="none" stroke={accent} strokeOpacity={0.5} strokeWidth={1.5} />
            </motion.svg>
          )}
        </div>
      ))}
    </motion.div>
    {legend && <p className="text-center text-[11px] uppercase tracking-widest text-[#D7E2EA]/40">{legend}</p>}
  </div>
);

export const AviomDiagram = ({ accent }: DiagramProps) => {
  const blocks = [
    { x: 10, label: 'Frontend', sub: 'React + Vite', legend: 'React · Vite · JWT' },
    { x: 230, label: 'Backend', sub: 'Node.js + Express', legend: 'Express · JWT · REST' },
    { x: 450, label: 'Infrastructure', sub: 'OpenStack + MariaDB', legend: 'OpenStack · Docker · MariaDB' },
  ];
  return (
    <motion.svg
      viewBox="0 0 640 160"
      className="w-full"
      style={{ maxWidth: 640 }}
      role="img"
      aria-label="Aviom architecture: React and Vite frontend, Node.js and Express backend, OpenStack and MariaDB infrastructure"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={containerVariants}
    >
      <defs>
        <marker id="aviom-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={accent} fillOpacity={0.6} />
        </marker>
      </defs>
      {blocks.map((b) => (
        <motion.g key={b.x} variants={itemVariants}>
          <rect x={b.x} y={30} width={180} height={70} rx={14} fill="#12141A" stroke={accent} strokeOpacity={0.6} strokeWidth={1.5} />
          <text x={b.x + 90} y={58} textAnchor="middle" fill="#D7E2EA" fontSize={13} fontWeight={600}>
            {b.label}
          </text>
          <text x={b.x + 90} y={76} textAnchor="middle" fill="#D7E2EA" fontSize={10} opacity={0.5}>
            {b.sub}
          </text>
          <text x={b.x + 90} y={118} textAnchor="middle" fill="#D7E2EA" fontSize={9} opacity={0.35} letterSpacing={0.5}>
            {b.legend}
          </text>
        </motion.g>
      ))}
      <motion.line variants={itemVariants} x1={190} y1={65} x2={224} y2={65} stroke={accent} strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#aviom-arrow)" />
      <motion.line variants={itemVariants} x1={410} y1={65} x2={444} y2={65} stroke={accent} strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#aviom-arrow)" />
    </motion.svg>
  );
};

export const LirisDiagram = ({ accent }: DiagramProps) => (
  <motion.svg
    viewBox="0 0 420 190"
    className="w-full"
    style={{ maxWidth: 420 }}
    role="img"
    aria-label="Cross-section of a surface plot showing height H, width L, and contact angles theta and theta-prime"
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.4 }}
    variants={containerVariants}
  >
    <motion.line variants={itemVariants} x1={20} y1={155} x2={400} y2={155} stroke="#D7E2EA" strokeOpacity={0.25} strokeWidth={1.5} />

    <motion.path
      variants={itemVariants}
      d="M 145 155 L 172 75 L 248 75 L 275 155"
      fill={`${accent}14`}
      stroke={accent}
      strokeOpacity={0.7}
      strokeWidth={1.5}
    />

    <motion.g variants={itemVariants}>
      <line x1={105} y1={155} x2={105} y2={75} stroke="#D7E2EA" strokeOpacity={0.4} strokeWidth={1} />
      <line x1={100} y1={155} x2={110} y2={155} stroke="#D7E2EA" strokeOpacity={0.4} strokeWidth={1} />
      <line x1={100} y1={75} x2={110} y2={75} stroke="#D7E2EA" strokeOpacity={0.4} strokeWidth={1} />
      <text x={90} y={118} textAnchor="end" fill="#D7E2EA" fontSize={13} opacity={0.7}>
        H
      </text>
    </motion.g>

    <motion.g variants={itemVariants}>
      <line x1={172} y1={58} x2={248} y2={58} stroke="#D7E2EA" strokeOpacity={0.4} strokeWidth={1} />
      <line x1={172} y1={53} x2={172} y2={63} stroke="#D7E2EA" strokeOpacity={0.4} strokeWidth={1} />
      <line x1={248} y1={53} x2={248} y2={63} stroke="#D7E2EA" strokeOpacity={0.4} strokeWidth={1} />
      <text x={210} y={46} textAnchor="middle" fill="#D7E2EA" fontSize={13} opacity={0.7}>
        L
      </text>
    </motion.g>

    <motion.g variants={itemVariants}>
      <path d="M 145 155 A 22 22 0 0 1 160 138" fill="none" stroke={accent} strokeOpacity={0.7} strokeWidth={1} />
      <text x={168} y={148} fill={accent} fontSize={12} opacity={0.85}>
        &#952;
      </text>
    </motion.g>

    <motion.g variants={itemVariants}>
      <path d="M 275 155 A 22 22 0 0 0 260 138" fill="none" stroke={accent} strokeOpacity={0.7} strokeWidth={1} />
      <text x={240} y={148} fill={accent} fontSize={12} opacity={0.85}>
        &#952;&#39;
      </text>
    </motion.g>

    <motion.text variants={itemVariants} x={210} y={178} textAnchor="middle" fill="#D7E2EA" fontSize={10} opacity={0.4} letterSpacing={1}>
      SURFACE PLOT -- CROSS-SECTION
    </motion.text>
  </motion.svg>
);

export const FfnDiagram = ({ accent }: DiagramProps) => (
  <FlowDiagram
    accent={accent}
    steps={[
      { icon: Video, label: 'Capture' },
      { icon: Upload, label: 'Upload' },
      { icon: Activity, label: 'Analyze' },
      { icon: FileText, label: 'Report' },
    ]}
  />
);

export const OrangeDiagram = ({ accent }: DiagramProps) => {
  const cols: FlowStep[] = [
    { icon: Smartphone, label: 'Terminals' },
    { icon: Wifi, label: 'Network' },
    { icon: Server, label: 'Datacenters' },
  ];
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={containerVariants}
      className="flex flex-col items-center py-6"
    >
      <div className="flex w-full max-w-sm justify-between px-2">
        {cols.map((c) => (
          <motion.div key={c.label} variants={itemVariants} className="flex flex-col items-center gap-2">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl border"
              style={{ borderColor: `${accent}55`, background: `${accent}14` }}
            >
              <c.icon className="h-6 w-6" style={{ color: accent }} strokeWidth={1.5} />
            </div>
            <span className="text-xs uppercase tracking-wide text-[#D7E2EA]/60">{c.label}</span>
          </motion.div>
        ))}
      </div>

      <motion.svg
        variants={itemVariants}
        width="100%"
        height="40"
        viewBox="0 0 300 40"
        preserveAspectRatio="none"
        className="max-w-sm"
        aria-hidden="true"
      >
        <defs>
          <marker id="orange-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill={accent} fillOpacity={0.5} />
          </marker>
        </defs>
        <line x1="30" y1="0" x2="148" y2="32" stroke={accent} strokeOpacity={0.45} strokeWidth={1.5} markerEnd="url(#orange-arrow)" />
        <line x1="150" y1="0" x2="150" y2="34" stroke={accent} strokeOpacity={0.45} strokeWidth={1.5} markerEnd="url(#orange-arrow)" />
        <line x1="270" y1="0" x2="152" y2="32" stroke={accent} strokeOpacity={0.45} strokeWidth={1.5} markerEnd="url(#orange-arrow)" />
      </motion.svg>

      <motion.div
        variants={itemVariants}
        className="rounded-full border px-5 py-2 text-xs uppercase tracking-wide"
        style={{ borderColor: `${accent}55`, color: accent }}
      >
        Total carbon footprint
      </motion.div>
    </motion.div>
  );
};

export const ParkiqDiagram = ({ accent }: DiagramProps) => (
  <FlowDiagram
    accent={accent}
    legend="Detection -> Processing -> User -> Authorities"
    steps={[
      { icon: Radar, label: 'Sensor' },
      { icon: Cpu, label: 'Arduino' },
      { icon: Smartphone, label: 'Mobile app' },
      { icon: LayoutDashboard, label: 'Dashboard' },
    ]}
  />
);

export const RagDiagram = ({ accent }: DiagramProps) => (
  <FlowDiagram
    accent={accent}
    steps={[
      { icon: FileInput, label: 'Ingest PDF' },
      { icon: Scissors, label: 'Chunking' },
      { icon: Search, label: 'Embed + top-k' },
      { icon: MessageSquare, label: 'Answer' },
    ]}
  />
);

export const OcpDiagram = ({ accent }: DiagramProps) => {
  const blocks = [
    { x: 0, w: 130, label: 'User' },
    { x: 165, w: 150, label: 'Moodle Interface' },
    { x: 350, w: 140, label: 'RAG Chatbot' },
    { x: 525, w: 150, label: 'Knowledge Base' },
  ];
  return (
    <motion.svg
      viewBox="0 0 680 170"
      className="w-full"
      style={{ maxWidth: 680 }}
      role="img"
      aria-label="OCP Solutions architecture: user, Moodle interface, RAG chatbot and knowledge base, with the chatbot answering the user directly"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={containerVariants}
    >
      <defs>
        <marker id="ocp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={accent} fillOpacity={0.6} />
        </marker>
      </defs>
      {blocks.map((b) => (
        <motion.g key={b.x} variants={itemVariants}>
          <rect x={b.x} y={50} width={b.w} height={56} rx={12} fill="#12141A" stroke={accent} strokeOpacity={0.6} strokeWidth={1.5} />
          <text x={b.x + b.w / 2} y={83} textAnchor="middle" fill="#D7E2EA" fontSize={12} fontWeight={600}>
            {b.label}
          </text>
        </motion.g>
      ))}
      <motion.line variants={itemVariants} x1={130} y1={78} x2={163} y2={78} stroke={accent} strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#ocp-arrow)" />
      <motion.line variants={itemVariants} x1={315} y1={78} x2={348} y2={78} stroke={accent} strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#ocp-arrow)" />
      <motion.line variants={itemVariants} x1={490} y1={78} x2={523} y2={78} stroke={accent} strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#ocp-arrow)" />

      <motion.path
        variants={itemVariants}
        d="M420 48 C 420 15, 100 15, 65 47"
        fill="none"
        stroke={accent}
        strokeOpacity={0.4}
        strokeWidth={1.25}
        strokeDasharray="3 3"
        markerEnd="url(#ocp-arrow)"
      />
      <motion.g variants={itemVariants}>
        <path
          d="M215 5 h70 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-30 l-8 8 v-8 h-32 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6 z"
          fill="#12141A"
          stroke={accent}
          strokeOpacity={0.6}
          strokeWidth={1.25}
        />
        <text x={250} y={19} textAnchor="middle" fill="#D7E2EA" fontSize={9} opacity={0.7}>
          Natural-language answer
        </text>
      </motion.g>
    </motion.svg>
  );
};

export const RamDiagram = ({ accent }: DiagramProps) => {
  const blocks = [
    { x: 10, label: 'Frontend', sub: 'React + TypeScript' },
    { x: 230, label: 'Backend', sub: 'NestJS' },
    { x: 450, label: 'Data layer', sub: 'PostgreSQL + Redis' },
  ];
  return (
    <motion.svg
      viewBox="0 0 640 160"
      className="w-full"
      style={{ maxWidth: 640 }}
      role="img"
      aria-label="Royal Air Maroc architecture: React and TypeScript frontend, NestJS backend, PostgreSQL and Redis data layer, with a Redis cache feedback loop cutting response time by 50 percent"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={containerVariants}
    >
      <defs>
        <marker id="ram-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={accent} fillOpacity={0.6} />
        </marker>
      </defs>
      {blocks.map((b) => (
        <motion.g key={b.x} variants={itemVariants}>
          <rect x={b.x} y={30} width={180} height={70} rx={14} fill="#12141A" stroke={accent} strokeOpacity={0.6} strokeWidth={1.5} />
          <text x={b.x + 90} y={62} textAnchor="middle" fill="#D7E2EA" fontSize={13} fontWeight={600}>
            {b.label}
          </text>
          <text x={b.x + 90} y={82} textAnchor="middle" fill="#D7E2EA" fontSize={10} opacity={0.5}>
            {b.sub}
          </text>
        </motion.g>
      ))}
      <motion.line variants={itemVariants} x1={190} y1={65} x2={224} y2={65} stroke={accent} strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#ram-arrow)" />
      <motion.line variants={itemVariants} x1={410} y1={65} x2={444} y2={65} stroke={accent} strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#ram-arrow)" />
      <motion.path
        variants={itemVariants}
        d="M540 100 C 540 140, 320 140, 320 100"
        fill="none"
        stroke={accent}
        strokeOpacity={0.4}
        strokeWidth={1.25}
        strokeDasharray="3 3"
        markerEnd="url(#ram-arrow)"
      />
      <motion.text variants={itemVariants} x={430} y={152} textAnchor="middle" fill={accent} fontSize={10} opacity={0.75}>
        -50% response time (Redis cache)
      </motion.text>
    </motion.svg>
  );
};
