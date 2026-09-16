import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { getProjectBySlug, type ProjectDiagram } from '../data/projects';
import FadeIn from '../components/FadeIn';
import {
  AviomDiagram,
  LirisDiagram,
  FfnDiagram,
  OrangeDiagram,
  ParkiqDiagram,
  OcpDiagram,
  RamDiagram,
  RagDiagram,
} from '../components/ProjectDiagrams';

const PHOTO_FILTER = 'contrast(1.08) brightness(0.85) saturate(0.9)';

const DIAGRAMS: Record<ProjectDiagram, (props: { accent: string }) => JSX.Element> = {
  aviom: AviomDiagram,
  liris: LirisDiagram,
  ffn: FfnDiagram,
  orange: OrangeDiagram,
  parkiq: ParkiqDiagram,
  ocp: OcpDiagram,
  ram: RamDiagram,
  rag: RagDiagram,
};

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const Icon = project.icon;
  const Diagram = project.diagram ? DIAGRAMS[project.diagram] : null;

  return (
    <div className="min-h-screen bg-[#0C0C0C]">
      <div className="p-6 sm:p-8 md:p-10">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/60 transition-colors duration-200 hover:text-[#D7E2EA]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back
        </Link>
      </div>

      <div className="relative mx-5 overflow-hidden rounded-[40px] sm:mx-8 sm:rounded-[50px] md:mx-10 md:rounded-[60px]" style={{ height: '58vh', minHeight: 340 }}>
        {project.photo ? (
          <img src={project.photo} alt={project.name} className="h-full w-full object-cover" style={{ filter: PHOTO_FILTER }} />
        ) : (
          <div
            className="relative h-full w-full overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${project.gradientFrom} 0%, ${project.accentColor} 100%)` }}
          >
            <div className="project-pattern-overlay absolute inset-0" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[-4%] right-[-2%] select-none whitespace-nowrap font-black uppercase leading-none text-white"
              style={{ fontSize: 'clamp(4rem, 16vw, 220px)', opacity: 0.14, letterSpacing: '-0.02em' }}
            >
              {project.name.split(' --')[0]}
            </span>
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: project.preserveLogoCorner
              ? 'linear-gradient(to top, rgba(12,12,12,0.85) 0%, rgba(12,12,12,0.15) 55%, transparent 100%), linear-gradient(to right, rgba(12,12,12,0.6) 0%, transparent 45%)'
              : 'linear-gradient(to top, rgba(12,12,12,0.85) 0%, rgba(12,12,12,0.15) 55%, transparent 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 md:p-10">
          <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
            <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>{project.category}</span>
            {project.year && (
              <>
                <span aria-hidden="true">&middot;</span>
                <span>{project.year}</span>
              </>
            )}
          </div>
          <h1
            className="font-black uppercase leading-[0.95] text-white"
            style={{ fontSize: 'clamp(2rem, 6vw, 5rem)', textShadow: '0 2px 24px rgba(0,0,0,0.4)' }}
          >
            {project.name}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20 md:px-10 md:py-24">
        <FadeIn>
          <h2 className="mb-4 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/50">Context</h2>
          <p className="text-lg font-light leading-relaxed text-[#D7E2EA] sm:text-xl">{project.context}</p>
        </FadeIn>

        {Diagram && (
          <FadeIn delay={0.05}>
            <div className="mt-12 border-t border-[#D7E2EA]/15 pt-12">
              <h2 className="mb-4 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/50">Architecture</h2>
              <Diagram accent={project.accentColor} />
            </div>
          </FadeIn>
        )}

        {project.notes?.map((note, i) => {
          const isChallenges = note.heading.toLowerCase().includes('challenge');
          return (
            <FadeIn key={note.heading} delay={0.05 + i * 0.03}>
              <div className="mt-12 border-t border-[#D7E2EA]/15 pt-12">
                <h2 className="mb-4 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/50">{note.heading}</h2>
                <ul className="flex flex-col gap-2">
                  {note.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-light leading-relaxed text-[#D7E2EA]/80 sm:text-base">
                      {isChallenges ? (
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 flex-shrink-0"
                          style={{ color: project.accentColor }}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full"
                          style={{ background: project.accentColor }}
                          aria-hidden="true"
                        />
                      )}
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          );
        })}

        {project.stack.length > 0 && (
          <FadeIn delay={0.1}>
            <div className="mt-12 border-t border-[#D7E2EA]/15 pt-12">
              <h2 className="mb-4 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/50">Role &amp; Stack</h2>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#D7E2EA]/20 px-4 py-2 text-xs uppercase tracking-wide text-[#D7E2EA]/80 sm:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        )}

        {project.result && (
          <FadeIn delay={0.1}>
            <div className="mt-12 border-t border-[#D7E2EA]/15 pt-12">
              <h2 className="mb-4 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/50">Results</h2>
              <div className="flex items-baseline gap-4">
                <span className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
                  {project.result.value}
                </span>
                <span className="max-w-xs text-sm font-light text-[#D7E2EA]/70 sm:text-base">{project.result.label}</span>
              </div>
            </div>
          </FadeIn>
        )}

        <FadeIn delay={0.15}>
          <div className="mt-16">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/60 transition-colors duration-200 hover:text-[#D7E2EA]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              Back to all projects
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default ProjectDetail;
