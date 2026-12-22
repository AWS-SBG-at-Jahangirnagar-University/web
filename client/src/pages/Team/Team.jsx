import { AdvisorCard } from '../../components/AdvisorCard';
import { Button } from '../../components/Button';
import { CanopyTile } from '../../components/CanopyTile';
import { SectionHeading } from '../../components/SectionHeading';
import { Seo } from '../../components/Seo';
import { TeamCard } from '../../components/TeamCard';
import { advisors } from '../../data/advisors';
import { team } from '../../data/team';

export function Team() {
  const leader = team.find((member) => member.featured) || team[0] || null;
  const members = leader ? team.filter((member) => member !== leader) : [];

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
            kicker="People"
            title="The builders behind the group."
            description="Student organizers and advisors guiding cloud workshops, open projects, and community learning at Jahangirnagar University."
            dotColor="green"
            titleClassName="text-[36px] sm:text-[52px]"
          />
        </div>
      </section>

      {/* ADVISORS SECTION (empty placeholder, always rendered ABOVE team grid) */}
      <section className="border-b border-line bg-forest">
        <div className="canopy-container py-14 md:py-20">
          <SectionHeading
            kicker="Advisors - Coming Soon"
            title="Faculty & Industry Advisors"
            dotColor="cyan"
          />

          {advisors.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {advisors.map((advisor) => (
                <AdvisorCard key={advisor.id || advisor.name} advisor={advisor} />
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
      <section className="border-b border-line bg-void">
        <div className="canopy-container py-14 md:py-20">
          <SectionHeading
            kicker="Organizing Team"
            title="Student Leads"
            dotColor="green"
          />

          {leader && (
            <div className="mt-10">
              <TeamCard member={leader} featured />
            </div>
          )}

          {members.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <TeamCard key={member.name} member={member} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* JOIN THE TEAM CTA */}
      <section className="bg-forest">
        <div className="canopy-container py-14 md:py-20">
          <div className="flex flex-col justify-between gap-6 border border-line bg-surface p-8 sm:flex-row sm:items-center md:p-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-canopy-green">
                Get Involved
              </p>
              <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.02em] text-ivory sm:text-[28px]">
                Want to build and organize with us?
              </h2>
            </div>
            <Button to="/join" variant="primary">
              <span>Join the team</span>
              <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
