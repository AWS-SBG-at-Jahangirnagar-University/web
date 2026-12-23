import { useState } from 'react';
import { CanopyTile } from '../CanopyTile';
import { cn } from '../../lib/cn';

export function TeamCard({ member, featured = false }) {
  const [imgFailed, setImgFailed] = useState(false);

  const initials = (member.name || 'SB')
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  const hasSocialLinks = Boolean(member.github || member.linkedin);
  const showImage = Boolean(member.image) && !imgFailed;

  return (
    <article
      className={cn(
        'group flex h-full flex-col justify-between border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-canopy-green/50',
        featured && 'md:grid md:grid-cols-12 md:items-center md:gap-8 md:p-8'
      )}
    >
      <div className={cn(featured && 'md:col-span-4')}>
        <div
          className={cn(
            'relative w-full overflow-hidden rounded-sharp border border-line bg-surface-2',
            featured ? 'aspect-[3/4] mb-5 md:mb-0' : 'mb-5 aspect-[3/4]'
          )}
        >
          {showImage ? (
            <img
              src={member.image}
              alt={`${member.name} — ${member.role}`}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-center grayscale contrast-110 transition-all duration-300 group-hover:grayscale-0"
              loading={featured ? 'eager' : 'lazy'}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#0D1A14]">
              <span className="font-mono text-[28px] font-semibold tracking-[0.06em] text-canopy-green">
                {initials}
              </span>
            </div>
          )}
          <span className="absolute right-3 top-3" aria-hidden="true">
            <CanopyTile index={member.tile || 6} size={featured ? 32 : 28} />
          </span>
        </div>
      </div>

      <div className={cn('flex flex-1 flex-col justify-between', featured && 'md:col-span-8')}>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-canopy-green">
            {member.role}
          </p>
          <h3
            className={cn(
              'mt-1.5 font-semibold tracking-[-0.02em] text-ivory',
              featured ? 'text-[26px] sm:text-[32px]' : 'text-[20px]'
            )}
          >
            {member.name}
          </h3>

          {hasSocialLinks && (
            <div
              className="mt-3.5 flex items-center gap-2.5"
              aria-label={`${member.name} social links`}
            >
              {member.github && (
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub — ${member.name}`}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sharp border border-line bg-transparent transition-colors duration-200 hover:border-canopy-green"
                >
                  <svg aria-hidden="true" width="18" height="18" focusable="false">
                    <use href="#svgrepo-439171" />
                  </svg>
                </a>
              )}
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn — ${member.name}`}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sharp border border-line bg-transparent transition-colors duration-200 hover:border-canopy-cyan"
                >
                  <svg aria-hidden="true" width="18" height="18" focusable="false">
                    <use href="#svgrepo-448234" />
                  </svg>
                </a>
              )}
            </div>
          )}

          {member.focus && (
            <p className="mt-3 text-[14px] leading-[1.6] text-muted">
              {member.focus}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
