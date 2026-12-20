import { Calendar, Clock, MapPin, Users } from 'lucide-react';
import { Button } from '../Button';
import { CanopyTile } from '../CanopyTile';
import { cn } from '../../lib/cn';

const tagStyles = {
  Workshops: 'border-canopy-cyan/40 bg-canopy-cyan/10 text-canopy-cyan',
  'Hands-on': 'border-canopy-green/40 bg-canopy-green/10 text-canopy-green',
  Community: 'border-canopy-purple/40 bg-canopy-purple/10 text-canopy-purple',
};

export function EventCard({ event, featured = false }) {
  if (event.isComingSoon) {
    return (
      <article className="relative flex flex-col justify-between gap-8 border border-line bg-surface p-6 md:p-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-sharp border border-canopy-cyan/40 bg-canopy-cyan/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-canopy-cyan">
              <span className="h-1.5 w-1.5 bg-canopy-cyan" aria-hidden="true" />
              {event.statusLabel || 'Coming Soon'}
            </span>
          </div>

          <h2 className="mt-4 text-[26px] font-semibold leading-[1.16] tracking-[-0.025em] text-ivory sm:text-[34px]">
            {event.title}
          </h2>

          <p className="mt-4 text-[15px] leading-[1.7] text-muted sm:text-[16px]">
            {event.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              disabled
              className="min-h-[42px] border-line bg-surface-2 px-5 py-2 text-[12px] text-muted"
            >
              Coming Soon
            </Button>
            <Button
              to="/contact"
              variant="secondary"
              className="min-h-[42px] px-5 py-2 text-[12px]"
            >
              <span>Notify me</span>
              <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </div>

        <div className="flex shrink-0 items-center lg:justify-end">
          <CanopyTile index={event.tile || 6} size={72} />
        </div>
      </article>
    );
  }

  const isPast = event.status === 'past';

  return (
    <article
      className={cn(
        'relative flex flex-col justify-between border border-line bg-surface p-6 transition-all duration-200 md:p-8',
        !isPast && 'hover:border-ivory/40 hover:-translate-y-0.5',
        isPast && 'opacity-85',
        featured && 'lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center'
      )}
    >
      {/* Offset date tile (top-left) */}
      <div
        className={cn(
          'flex items-start gap-5',
          featured ? 'lg:col-span-7' : ''
        )}
      >
        {event.displayMonth && event.displayDay && (
          <div
            className={cn(
              'flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-sharp border border-line bg-paper text-void',
              isPast ? 'event-date-offset-past grayscale' : 'event-date-offset'
            )}
            aria-label={`Event date ${event.displayMonth} ${event.displayDay}`}
          >
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
              {event.displayMonth}
            </span>
            <span className="text-[24px] font-bold leading-none tracking-[-0.03em]">
              {event.displayDay}
            </span>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-sharp border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em]',
                isPast
                  ? 'border-line bg-surface-2 text-muted'
                  : 'border-canopy-green/40 bg-canopy-green/10 text-canopy-green'
              )}
            >
              <span
                className={cn('h-1.5 w-1.5', isPast ? 'bg-muted' : 'bg-canopy-green')}
                aria-hidden="true"
              />
              {isPast ? 'Past' : 'Upcoming'}
            </span>

            {event.categories?.map((cat) => (
              <span
                key={cat}
                className={cn(
                  'rounded-sharp border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em]',
                  isPast
                    ? 'border-line bg-surface-2 text-muted'
                    : tagStyles[cat] || 'border-line text-muted'
                )}
              >
                {cat}
              </span>
            ))}
          </div>

          <h3
            className={cn(
              'mt-3 font-semibold leading-[1.2] tracking-[-0.02em] text-ivory',
              featured ? 'text-[24px] md:text-[32px]' : 'text-[20px] md:text-[22px]'
            )}
          >
            {event.title}
          </h3>

          <p className="mt-3 text-[14px] leading-[1.65] text-muted md:text-[15px]">
            {event.summary}
          </p>
        </div>
      </div>

      {/* Facts + Action row */}
      <div
        className={cn(
          'mt-6 border-t border-line-soft pt-5',
          featured && 'lg:col-span-5 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0'
        )}
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <dl className="space-y-2.5 text-[13px] text-muted">
            {event.time && (
              <div className="flex items-center gap-2.5">
                <Clock className="h-3.5 w-3.5 shrink-0 text-canopy-cyan" aria-hidden="true" />
                <dd className="font-mono text-[12px]">{event.time}</dd>
              </div>
            )}
            {event.location && (
              <div className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-canopy-green" aria-hidden="true" />
                <dd>{event.location}</dd>
              </div>
            )}
            {event.format && (
              <div className="flex items-center gap-2.5">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                <dd className="font-mono text-[12px]">{event.format}</dd>
              </div>
            )}
            {event.seats && (
              <div className="flex items-center gap-2.5">
                <Users className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                <dd className="font-mono text-[12px]">{event.seats}</dd>
              </div>
            )}
          </dl>

          <CanopyTile
            index={event.tile || 6}
            size={featured ? 64 : 48}
            className={cn(isPast && 'grayscale opacity-70')}
          />
        </div>

        {event.rsvpUrl && (
          <div className="flex flex-wrap items-center gap-3">
            <Button
              href={event.rsvpUrl}
              external
              variant={isPast ? 'secondary' : featured ? 'orange' : 'primary'}
              className={cn(
                'min-h-[40px] px-4 py-2 text-[12px]',
                isPast && 'border-line text-muted hover:border-line hover:bg-surface-2 hover:text-ivory'
              )}
            >
              <span>{isPast ? 'View recap on Meetup' : 'RSVP on Meetup'}</span>
              <span aria-hidden="true">↗</span>
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}

export function EventCardSkeleton() {
  return (
    <div
      className="border border-line bg-surface p-6 md:p-8"
      aria-hidden="true"
    >
      <div className="flex items-start gap-5">
        <div className="h-16 w-16 shrink-0 rounded-sharp bg-surface-2" />
        <div className="flex-1 space-y-3">
          <div className="h-4 w-28 bg-surface-2" />
          <div className="h-6 w-3/4 bg-surface-2" />
          <div className="h-4 w-full bg-surface-2" />
          <div className="h-4 w-5/6 bg-surface-2" />
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-line-soft pt-5">
        <div className="space-y-2">
          <div className="h-3.5 w-36 bg-surface-2" />
          <div className="h-3.5 w-44 bg-surface-2" />
        </div>
        <div className="h-10 w-32 bg-surface-2" />
      </div>
    </div>
  );
}
