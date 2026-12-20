import { Linkedin } from 'lucide-react';
import { CanopyTile } from '../CanopyTile';

export function AdvisorCard({ advisor }) {
  const initials = (advisor.name || 'AD')
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <article className="grid grid-cols-1 gap-6 border border-line bg-surface p-6 transition-colors duration-200 hover:border-canopy-cyan/50 sm:grid-cols-12 sm:items-center md:p-8">
      <div className="sm:col-span-4">
        <div className="relative aspect-[4/4] w-full overflow-hidden rounded-sharp border border-line bg-surface-2">
          {advisor.image ? (
            <img
              src={advisor.image}
              alt={advisor.name}
              className="h-full w-full object-cover grayscale contrast-110 transition-all duration-300 hover:grayscale-0"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#0B1824]">
              <span className="font-mono text-[32px] font-semibold tracking-[0.06em] text-canopy-cyan">
                {initials}
              </span>
            </div>
          )}
          <span className="absolute bottom-3 right-3" aria-hidden="true">
            <CanopyTile index={advisor.tile || 1} size={32} />
          </span>
        </div>
      </div>

      <div className="sm:col-span-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-canopy-cyan">
          {advisor.designation}
        </p>
        <h3 className="mt-1.5 text-[24px] font-semibold tracking-[-0.02em] text-ivory">
          {advisor.name}
        </h3>
        <p className="mt-1 font-mono text-[12px] text-muted">{advisor.department}</p>
        {advisor.bio && (
          <p className="mt-4 text-[15px] leading-[1.65] text-muted">
            {advisor.bio}
          </p>
        )}
        {advisor.linkedin && (
          <div className="mt-5 border-t border-line-soft pt-4">
            <a
              href={advisor.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-ivory/90 transition-colors hover:text-canopy-cyan"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn Profile</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
