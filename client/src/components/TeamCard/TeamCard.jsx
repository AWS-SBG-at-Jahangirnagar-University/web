import { Linkedin, Mail } from 'lucide-react';
import { CanopyTile } from '../CanopyTile';

export function TeamCard({ member }) {
  const initials = (member.name || 'SB')
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <article className="flex h-full flex-col justify-between border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-canopy-green/50">
      <div>
        <div className="relative mb-5 aspect-[4/3] w-full overflow-hidden rounded-sharp border border-line bg-surface-2">
          {member.image ? (
            <img
              src={member.image}
              alt={member.name}
              className="h-full w-full object-cover grayscale contrast-110 transition-all duration-300 hover:grayscale-0"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#0D1A14]">
              <span className="font-mono text-[28px] font-semibold tracking-[0.06em] text-canopy-green">
                {initials}
              </span>
            </div>
          )}
          <span
            className="absolute right-3 top-3"
            aria-hidden="true"
          >
            <CanopyTile index={member.tile || 6} size={28} />
          </span>
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-canopy-green">
          {member.role}
        </p>
        <h3 className="mt-1.5 text-[20px] font-semibold tracking-[-0.02em] text-ivory">
          {member.name}
        </h3>
        {member.focus && (
          <p className="mt-2 text-[14px] leading-[1.6] text-muted">
            {member.focus}
          </p>
        )}
      </div>

      {(member.linkedin || member.email) && (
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
    </article>
  );
}
