import { useState } from 'react';
import { Linkedin, Mail } from 'lucide-react';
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

  const hasLinks = Boolean(member.linkedin || member.email);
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
          {member.focus && (
            <p className="mt-2.5 text-[14px] leading-[1.6] text-muted">
              {member.focus}
            </p>
          )}
        </div>

        {hasLinks && (
          <div className="mt-5 flex items-center gap-4 border-t border-line-soft pt-4">
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted transition-colors hover:text-ivory"
                aria-label={`${member.name} on LinkedIn`}
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
            {member.email && (
              <a
                href={member.email.startsWith('mailto:') ? member.email : `mailto:${member.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted transition-colors hover:text-ivory"
                aria-label={`Email ${member.name}`}
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
