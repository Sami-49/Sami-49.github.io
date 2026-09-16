import { Link } from 'react-router-dom';
import type { MarqueeLogo } from '../data/marqueeLogos';

interface LogoCardProps {
  logo: MarqueeLogo;
}

const LogoCard = ({ logo }: LogoCardProps) => {
  return (
    <Link
      to={`/projects/${logo.slug}`}
      className="group relative flex h-[270px] w-[420px] flex-shrink-0 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 p-7 transition-all duration-300 ease-out hover:-translate-y-1"
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        style={{ backgroundImage: `url(${logo.background})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, rgba(12,12,12,0.35) 0%, rgba(12,12,12,0.45) 45%, rgba(12,12,12,0.92) 100%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative">
        <p className="text-xl font-semibold uppercase tracking-wide text-white">{logo.name}</p>
        <p className="mt-1 text-sm font-light text-[#D7E2EA]/70">{logo.role}</p>
      </div>
    </Link>
  );
};

export default LogoCard;
