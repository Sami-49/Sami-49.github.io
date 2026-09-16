import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import PortraitFX from '../components/PortraitFX';
import ContactButton from '../components/ContactButton';
import portraitHero from '../assets/portrait.png';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: 'mailto:youssef.sami@centrale-casablanca.ma' },
];

const HeroSection = () => {
  return (
    <section className="relative flex h-screen flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn delay={0} y={-20} as="nav">
        <div className="flex justify-between px-6 pt-6 md:px-10 md:pt-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm uppercase tracking-wider font-medium text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </FadeIn>

      <div className="relative flex flex-1 flex-col justify-end">
        <div className="overflow-hidden px-4 md:px-6">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading mt-6 w-full whitespace-nowrap text-center text-[14vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[15vw] md:-mt-5 md:text-[16vw] lg:text-[17.5vw]">
              Hi, i&apos;m sami
            </h1>
          </FadeIn>
        </div>

        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[380px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[560px] sm:translate-y-0 md:w-[740px] lg:w-[860px] xl:w-[960px]"
        >
          <FadeIn delay={0.6} y={30} className="pointer-events-auto">
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
            >
              <PortraitFX>
                <img
                  src={portraitHero}
                  alt="Sami Youssef -- stylized portrait illustration"
                  className="w-full select-none"
                  draggable={false}
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse closest-side at 50% 48%, black 55%, transparent 100%)',
                    maskImage:
                      'radial-gradient(ellipse closest-side at 50% 48%, black 55%, transparent 100%)',
                  }}
                />
              </PortraitFX>
            </Magnet>
          </FadeIn>
        </div>

        <div className="flex items-end justify-between px-6 pb-7 sm:px-8 sm:pb-8 md:px-10 md:pb-10">
          <FadeIn delay={0.35} y={20}>
            <p className="max-w-[160px] font-light uppercase tracking-wide leading-snug text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>
              Engineering student building digital learning platforms and full-stack web experiences
            </p>
          </FadeIn>
          <FadeIn delay={0.5} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
