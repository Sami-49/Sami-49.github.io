import { useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import { MapPin, GraduationCap, Globe, Send, Quote, Mail, Linkedin, Github, Download, ArrowRight, type LucideIcon } from 'lucide-react';
import portraitHero from '../assets/portrait.png';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const CV_URL = '/Sami-Youssef-CV.pdf';

const TEXT_PRIMARY = '#F4F6FB';
const TEXT_SECONDARY = '#A3A9B8';
const TEXT_TERTIARY = '#6F7686';
const TEXT_LABEL = '#7F8CA5';

const infoRows: { icon: LucideIcon; label: string; value: string[]; badge?: boolean }[] = [
  { icon: MapPin, label: 'Location', value: ['Casablanca, Morocco'], badge: true },
  { icon: GraduationCap, label: 'Current status', value: ['Final-year internship', 'École Centrale Casablanca'] },
  { icon: Globe, label: 'Languages', value: ['French (C1) · English (B2)', 'Arabic (native)'] },
  { icon: Send, label: 'Areas of interest', value: ['Data Science · AI · Consulting', 'Aviation · Energy · Digital Products'] },
];

const socials = [
  { icon: Mail, href: 'mailto:youssef.sami@centrale-casablanca.ma', label: 'Email' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/youssef-sami-a426521bb/', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/Sami-49', label: 'GitHub' },
];

const MoroccoFlag = () => (
  <svg width="18" height="13" viewBox="0 0 20 14" aria-hidden="true" className="flex-shrink-0 rounded-[2px]">
    <rect width="20" height="14" rx="2" fill="#C1272D" />
    <path
      d="M10 4.2 L10.6 5.9 L12.4 5.9 L11 7 L11.5 8.7 L10 7.7 L8.5 8.7 L9 7 L7.6 5.9 L9.4 5.9 Z"
      fill="none"
      stroke="#006233"
      strokeWidth="0.6"
    />
  </svg>
);

// Small abstract data/AI constellation -- decorative only, sits behind the identity
// column's lower whitespace and must never compete with the text above it.
const Constellation = () => (
  <svg
    aria-hidden="true"
    className="pc-constellation pointer-events-none absolute bottom-0 left-0 h-[140px] w-[220px]"
    viewBox="0 0 220 140"
    fill="none"
  >
    <g stroke="#8CA8FF" strokeWidth="1">
      <line x1="18" y1="30" x2="55" y2="55" />
      <line x1="55" y1="55" x2="30" y2="95" />
      <line x1="55" y1="55" x2="105" y2="60" />
      <line x1="105" y1="60" x2="95" y2="110" />
      <line x1="105" y1="60" x2="150" y2="40" />
    </g>
    <g fill="#6FD8FF">
      <circle cx="18" cy="30" r="2.5" />
      <circle cx="30" cy="95" r="2" />
      <circle cx="95" cy="110" r="2" />
    </g>
    <g fill="#B98CFF">
      <circle cx="55" cy="55" r="2.5" />
      <circle cx="105" cy="60" r="2.5" />
      <circle cx="150" cy="40" r="2" />
    </g>
  </svg>
);

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
};

const PresentationCard = () => {
  const reducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
    if (isTouch || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--card-mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    cardRef.current.style.setProperty('--card-my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className="presentation-card"
    >
      <div className="presentation-card-depth" aria-hidden="true" />
      <div className="presentation-card-highlight" aria-hidden="true" />
      <div className="grain-overlay pointer-events-none absolute inset-0 z-0" aria-hidden="true" />

      <motion.div
        initial={reducedMotion ? false : 'hidden'}
        whileInView={reducedMotion ? undefined : 'show'}
        viewport={{ once: true, margin: '50px', amount: 0.2 }}
        variants={containerVariants}
        className="presentation-card-grid"
      >
        {/* Identity */}
        <motion.div variants={itemVariants} className="pc-identity relative flex flex-col justify-center gap-3 overflow-hidden p-6 sm:p-8">
          <Constellation />

          <div className="relative flex items-center gap-4">
            <div className="relative flex-shrink-0">
              <div className="pc-avatar-halo" aria-hidden="true" />
              <img
                src={portraitHero}
                alt="Sami Youssef"
                className="h-16 w-16 select-none rounded-xl border border-white/15 object-cover sm:h-20 sm:w-20"
                draggable={false}
              />
            </div>
            <h3
              className="font-extrabold uppercase leading-[0.95]"
              style={{
                fontSize: 'clamp(1.9rem, 2.6vw, 3rem)',
                backgroundImage: 'linear-gradient(135deg, #E9E6FF 0%, #B98CFF 55%, #6FD8FF 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
              }}
            >
              Sami
              <br />
              Youssef
            </h3>
          </div>

          <div className="relative">
            <p className="text-sm font-medium sm:text-base" style={{ color: TEXT_PRIMARY, opacity: 0.9 }}>
              Data · AI · Digital Transformation
            </p>
            <p className="mt-1 text-[12px] tracking-[0.01em]" style={{ color: TEXT_TERTIARY }}>
              Building intelligent solutions from data to impact.
            </p>
          </div>

          <p className="relative text-sm leading-snug" style={{ color: TEXT_SECONDARY }}>
            Generalist Engineering Student
            <br />
            École Centrale Casablanca
          </p>

          <p className="relative max-w-sm text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
            Passionate about turning data into meaningful solutions, I enjoy working on challenging projects at the
            intersection of technology, business and impact.
          </p>

          <div className="relative flex items-start gap-2.5 border-t border-white/10 pt-3">
            <Quote className="h-5 w-5 flex-shrink-0" style={{ color: TEXT_TERTIARY }} strokeWidth={1.5} aria-hidden="true" />
            <p className="text-sm italic leading-snug" style={{ color: TEXT_SECONDARY }}>
              Same ideas.
              <br />
              Bigger impact.
            </p>
          </div>
        </motion.div>

        {/* Info */}
        <motion.div
          variants={itemVariants}
          className="pc-info relative flex flex-col justify-center gap-2 border-t border-white/10 p-6 sm:p-8 min-[700px]:border-t-0"
        >
          <span className="pc-vertical-fade hidden min-[700px]:block" aria-hidden="true" />
          {infoRows.map((row) => (
            <div
              key={row.label}
              className="info-card flex items-center justify-between gap-3 rounded-[14px] border border-white/[0.07] bg-white/[0.025] px-4 py-2.5"
            >
              <div className="flex items-start gap-3">
                <row.icon className="info-card-icon mt-0.5 h-4 w-4 flex-shrink-0 text-[#6FD8FF]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em]" style={{ color: TEXT_LABEL }}>
                    {row.label}
                  </p>
                  {row.value.map((line) => (
                    <p key={line} className="text-sm leading-snug" style={{ color: TEXT_PRIMARY, opacity: 0.88 }}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
              {row.badge && <MoroccoFlag />}
            </div>
          ))}
        </motion.div>

        {/* Social + CV -- own grid area so it can reflow after the CTA on mobile */}
        <motion.div
          variants={itemVariants}
          className="pc-social relative flex flex-wrap items-center gap-2 px-6 pb-6 sm:px-8 sm:pb-8 min-[700px]:pt-0 min-[1100px]:pt-3"
        >
          <span className="pc-vertical-fade hidden min-[700px]:block" aria-hidden="true" />
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={social.label}
              data-tooltip={social.label}
              className="social-button flex h-9 w-9 items-center justify-center rounded-full border border-white/15"
              style={{ color: TEXT_SECONDARY }}
            >
              <social.icon className="h-4 w-4" strokeWidth={1.75} />
            </a>
          ))}
          <a
            href={CV_URL}
            download
            target="_blank"
            rel="noreferrer noopener"
            className="cv-button social-button flex h-9 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-medium uppercase tracking-wide"
            style={{ color: TEXT_SECONDARY }}
          >
            <Download className="cv-download-icon h-3.5 w-3.5" strokeWidth={1.75} />
            View my CV
          </a>
        </motion.div>

        {/* Connect / CTA */}
        <motion.div
          variants={itemVariants}
          className="pc-cta relative flex flex-col justify-center gap-3 border-t border-white/10 p-6 sm:p-8 min-[1100px]:border-t-0"
        >
          <span className="pc-vertical-fade hidden min-[1100px]:block" aria-hidden="true" />
          <div className="pc-cta-halo" aria-hidden="true" />

          <p className="relative text-[11px] uppercase tracking-[0.25em]" style={{ color: TEXT_LABEL }}>
            Let&rsquo;s connect --
          </p>
          <div className="relative">
            <p className="font-semibold leading-tight" style={{ fontSize: 'clamp(1rem, 1.3vw, 1.2rem)', color: TEXT_PRIMARY }}>
              Have an idea,
              <br />
              a project or a challenge?
            </p>
            <p
              className="mt-2 font-extrabold leading-[1.05]"
              style={{
                fontSize: 'clamp(1.6rem, 2.3vw, 2.1rem)',
                backgroundImage: 'linear-gradient(90deg, #7C5CFF 0%, #C04CFF 55%, #62D9FF 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
              }}
            >
              Let&rsquo;s build
              <br />
              something meaningful.
            </p>
          </div>

          <a
            href="mailto:youssef.sami@centrale-casablanca.ma"
            className="cta-button group relative inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-widest text-white sm:text-sm"
          >
            Get in touch
            <ArrowRight className="cta-arrow h-4 w-4" strokeWidth={2} />
          </a>

          <p className="relative text-xs" style={{ color: TEXT_TERTIARY }}>
            I usually reply within 24-48 hours.
          </p>
          <div className="relative flex items-center gap-2">
            <span className="available-dot h-1.5 w-1.5 rounded-full" style={{ background: '#6FD8FF' }} aria-hidden="true" />
            <span className="text-xs" style={{ color: TEXT_TERTIARY }}>
              Available for new challenges
            </span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default PresentationCard;
