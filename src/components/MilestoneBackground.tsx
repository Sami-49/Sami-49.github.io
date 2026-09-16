import type { Milestone } from '../data/milestones';

interface MilestoneBackgroundProps {
  milestone: Milestone;
}

const PHOTO_FILTER = 'contrast(1.08) brightness(0.8) saturate(0.9)';

const MilestoneBackground = ({ milestone: m }: MilestoneBackgroundProps) => {
  if (m.photo) {
    const zoom = m.imageZoom ?? 115;
    // Below 100% a plain background-size would leave visible gaps at the container's
    // edges. Below that floor we switch to a letterbox technique: a blurred, darkened
    // "cover" backdrop fills the whole screen, and the real (sharp) image sits on top
    // at the true requested zoom -- its own letterbox gaps reveal the blurred layer
    // instead of a hard edge.
    const isLetterboxed = zoom < 100;

    return (
      <>
        <div className="absolute inset-0 overflow-hidden">
          {isLetterboxed && (
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${m.photo})`,
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'cover',
                filter: 'blur(40px) brightness(0.55)',
                transform: 'scale(1.4)',
              }}
            />
          )}
          {isLetterboxed ? (
            // A real <img> (rather than a background-image div) naturally sizes to its
            // own aspect ratio when only width is constrained -- so a `closest-side`
            // mask fits its true visible edges exactly, whatever the source's aspect
            // ratio, feathering the sharp/blur seam instead of a hard rectangle cut.
            <img
              src={m.photo}
              alt={m.title}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: `${zoom}%`,
                height: 'auto',
                transform: 'translate(-50%, -50%)',
                filter: PHOTO_FILTER,
                WebkitMaskImage: 'radial-gradient(ellipse closest-side, black 78%, transparent 100%)',
                maskImage: 'radial-gradient(ellipse closest-side, black 78%, transparent 100%)',
              }}
            />
          ) : (
            <div
              role="img"
              aria-label={m.title}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: `${zoom}%`,
                height: `${zoom}%`,
                transform: 'translate(-50%, -50%)',
                backgroundImage: `url(${m.photo})`,
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'cover',
                filter: PHOTO_FILTER,
              }}
            />
          )}
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(12,12,12,0.55) 0%, rgba(12,12,12,0.28) 30%, transparent 60%), linear-gradient(90deg, rgba(12,12,12,0.4) 0%, rgba(12,12,12,0.22) 35%, transparent 65%)',
          }}
        />
      </>
    );
  }

  return (
    <>
      <div className="absolute inset-0 bg-[#0C0C0C]" />
      <div className="grain-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
    </>
  );
};

export default MilestoneBackground;
