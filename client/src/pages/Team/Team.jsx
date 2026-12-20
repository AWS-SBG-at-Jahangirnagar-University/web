import { AdvisorCard } from '../../components/AdvisorCard';
import { Button } from '../../components/Button';
import { CanopyTile } from '../../components/CanopyTile';
import { SectionHeading } from '../../components/SectionHeading';
import { Seo } from '../../components/Seo';
import { TeamCard } from '../../components/TeamCard';
import { advisors } from '../../data/advisors';
import { team } from '../../data/team';

export function Team() {
  return (
    <>
      <Seo
        title="Team"
        description="Meet the student builders and faculty advisors behind AWS Student Builder Group at Jahangirnagar University."
        path="/team"
      />

      {/* Page Hero */}
      <section className="border-b border-line bg-void">
        <div className="canopy-container py-14 md:py-20">
          <SectionHeading
            as="h1"
            kicker="People · AWS Student Builder Group at Jahangirnagar University"
            title="The builders behind the group."
            description="Student organizers and advisors guiding cloud workshops, open projects, and community learning at Jahangirnagar University."
            dotColor="green"
            titleClassName="text-[36px] sm:text-[52px]"
          />
        </div>
      </section>

      {/* ADVISORS SECTION (always rendered ABOVE team grid) */}
      <section className="border-b border-line bg-forest">
        <div className="canopy-container py-14 md:py-20">
          <SectionHeading
            kicker="Advisors · Coming Soon"
            title="Faculty & Industry Advisors"
            dotColor="cyan"
          />

          {advisors.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {advisors.map((advisor) => (
                <AdvisorCard key={advisor.id} advisor={advisor} />
              ))}
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-line bg-surface p-8 sm:flex-row sm:items-center md:p-10">
              <div className="flex items-start gap-5">
                <CanopyTile index={1} size={48} />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-canopy-cyan">
                    Advisors
                  </p>
                  <p className="mt-2 text-[18px] font-medium text-ivory">
                    Faculty and industry advisors will be announced soon.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ORGANIZING TEAM SECTION */}
      <section className="bg-void">
        <div className="canopy-container py-14 md:py-20">
          <SectionHeading
            kicker="Team · Coming Soon"
            title="Organizing Team"
            dotColor="green"
          />

          {team.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-line bg-surface p-8 md:p-14">
              <div className="max-w-xl">
                <div className="mb-6 flex items-center gap-3">
                  <CanopyTile index={6} size={40} />
                  <CanopyTile index={8} size={40} />
                </div>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
                  TEAM · COMING SOON
                </p>
                <h2 className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-ivory sm:text-[36px]">
                  The organizing team is being assembled.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-muted">
                  Meet the student builders and faculty advisors behind AWS Student Builder Group at Jahangirnagar University soon.
                </p>
                <div className="mt-8">
                  <Button to="/join" variant="primary">
                    <span>Join the team</span>
                    <span aria-hidden="true">↗</span>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
