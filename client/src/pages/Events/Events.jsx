import { useEffect, useMemo, useState } from 'react';
import { Button } from '../../components/Button';
import { EventCard, EventCardSkeleton } from '../../components/EventCard';
import { SectionHeading } from '../../components/SectionHeading';
import { Seo } from '../../components/Seo';
import { placeholderEvents } from '../../data/events';
import { fetchEvents } from '../../lib/api';
import { cn } from '../../lib/cn';

const FILTERS = ['All', 'Upcoming', 'Past', 'Workshops', 'Community'];

export function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      try {
        const data = await fetchEvents();
        if (active && Array.isArray(data.events)) {
          setEvents(data.events);
        } else if (active) {
          setEvents(placeholderEvents);
        }
      } catch {
        // Fallback to local placeholder seed events when API server is offline
        if (active) {
          setEvents(placeholderEvents);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  const filteredEvents = useMemo(() => {
    if (activeFilter === 'All') return events;
    if (activeFilter === 'Upcoming') return events.filter((e) => e.status === 'upcoming');
    if (activeFilter === 'Past') return events.filter((e) => e.status === 'past');
    return events.filter((e) =>
      e.categories?.some((cat) => cat.toLowerCase() === activeFilter.toLowerCase())
    );
  }, [events, activeFilter]);

  const featuredEvent = useMemo(() => {
    if (activeFilter !== 'All' && activeFilter !== 'Upcoming') return null;
    return filteredEvents.find((e) => e.featured) || null;
  }, [filteredEvents, activeFilter]);

  const gridEvents = useMemo(() => {
    if (!featuredEvent) return filteredEvents;
    return filteredEvents.filter((e) => e.id !== featuredEvent.id);
  }, [filteredEvents, featuredEvent]);

  return (
    <>
      <Seo
        title="Events"
        description="Workshops, labs, and build sessions at Jahangirnagar University."
        path="/events"
      />

      {/* Page Hero */}
      <section className="border-b border-line bg-void">
        <div className="canopy-container py-14 md:py-20">
          <SectionHeading
            as="h1"
            kicker="Calendar · Jahangirnagar University"
            title="Events"
            description="Workshops, labs, and build sessions at JU."
            dotColor="cyan"
            titleClassName="text-[40px] sm:text-[56px]"
          />

          {/* Filter chips */}
          <div
            className="mt-8 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter events"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isSelected}
                  className={cn(
                    'inline-flex min-h-[38px] items-center gap-2 rounded-sharp border px-3.5 py-1.5 font-mono text-[12px] transition-colors',
                    isSelected
                      ? 'border-canopy-green bg-canopy-green text-void font-medium'
                      : 'border-line bg-surface text-muted hover:border-ivory/50 hover:text-ivory'
                  )}
                >
                  {isSelected && (
                    <span className="h-1.5 w-1.5 bg-void" aria-hidden="true" />
                  )}
                  <span>{filter}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Event Listing */}
      <section className="border-b border-line bg-forest">
        <div className="canopy-container py-14 md:py-20">
          {loading ? (
            <div className="space-y-6" aria-label="Loading events">
              <EventCardSkeleton />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <EventCardSkeleton />
                <EventCardSkeleton />
              </div>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="border border-line bg-surface px-6 py-16 text-center md:px-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                No matching sessions
              </p>
              <p className="mx-auto mt-3 max-w-lg text-[18px] font-medium text-ivory">
                No events yet. Join the group and help us plan the first build session.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button to="/join" variant="primary">
                  <span>Join the group</span>
                  <span aria-hidden="true">↗</span>
                </Button>
                {activeFilter !== 'All' && (
                  <Button variant="secondary" onClick={() => setActiveFilter('All')}>
                    Show all events
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {featuredEvent && (
                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    Featured Session
                  </p>
                  <EventCard event={featuredEvent} featured />
                </div>
              )}

              {gridEvents.length > 0 && (
                <div>
                  {featuredEvent && (
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      More Sessions
                    </p>
                  )}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {gridEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Note on placeholder seed data */}
          {!loading && events.some((e) => e.isPlaceholder) && (
            <p className="mt-8 border-t border-line-soft pt-5 font-mono text-[11px] leading-[1.6] text-muted">
              Note: Sample entries shown above are placeholder seed events for preview. Follow our Meetup group for live session announcements.
            </p>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-void">
        <div className="canopy-container py-14 md:py-20">
          <div className="flex flex-col justify-between gap-6 border border-line bg-surface p-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-canopy-cyan">
                Collaborate
              </p>
              <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.02em] text-ivory sm:text-[28px]">
                Want to host a session? Contact us.
              </h2>
            </div>
            <Button to="/contact" variant="secondary">
              <span>Contact us</span>
              <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
