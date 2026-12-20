import { Button } from '../../components/Button';
import { CanopyTile } from '../../components/CanopyTile';
import { Reveal } from '../../components/Reveal';
import { SectionHeading } from '../../components/SectionHeading';
import { Seo } from '../../components/Seo';
import {
  brandCopy,
  globalCommunityCopy,
  principles,
  welcomeParagraphs,
  whatWeDo,
} from '../../data/content';

export function About() {
  return (
    <>
      <Seo
        title="About"
        description="A student-led cloud community at Jahangirnagar University exploring AWS technologies together."
        path="/about"
      />

      {/* Page Hero */}
      <section className="border-b border-line bg-void">
        <div className="canopy-container py-14 md:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <SectionHeading
                as="h1"
                kicker="About · AWS Student Builder Group at Jahangirnagar University"
                title="A student-led cloud community at Jahangirnagar University."
                description={brandCopy.supportingLine}
                dotColor="green"
                titleClassName="text-[36px] sm:text-[52px] leading-[1.08]"
              />
            </div>

            {/* Clean JU emblem rendered inside a crisp light surface badge */}
            <div className="flex lg:col-span-3 lg:justify-end">
              <div className="inline-flex flex-col items-center gap-3 rounded-sharp border border-line bg-paper p-5">
                <img
                  src="/assets/JU_logo.png"
                  alt="Jahangirnagar University emblem"
                  className="h-24 w-auto object-contain"
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-void/75">
                  Jahangirnagar Univ.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Welcome Copy */}
      <section className="border-b border-line bg-forest">
        <div className="canopy-container py-16 md:py-24">
          <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                kicker="Mission"
                title={brandCopy.tagline}
                dotColor="cyan"
              />
            </div>
            <div className="space-y-5 lg:col-span-8">
              {welcomeParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-mono text-[13px] uppercase tracking-[0.1em] text-canopy-green'
                      : idx === welcomeParagraphs.length - 1
                        ? 'text-[19px] font-medium text-ivory'
                        : 'text-[16px] leading-[1.7] text-muted md:text-[17px]'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* What we do recap */}
      <section className="border-b border-line bg-void">
        <div className="canopy-container py-16 md:py-24">
          <Reveal>
            <SectionHeading
              kicker="What we do"
              title="Practical cloud learning, together."
              dotColor="green"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {whatWeDo.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 60}>
                <div className="flex items-start gap-5 border border-line bg-surface p-6">
                  <CanopyTile index={item.tile} size={48} />
                  <div>
                    <span className="font-mono text-[12px] text-muted">{item.index}</span>
                    <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Global Community */}
      <section className="border-b border-line bg-forest">
        <div className="canopy-container py-16 md:py-24">
          <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                kicker="Global Network"
                title="Connected beyond campus."
                dotColor="cyan"
              />
              <p className="mt-5 text-[16px] leading-[1.7] text-muted md:text-[17px]">
                {globalCommunityCopy}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <div className="border border-line bg-surface p-6">
                <p className="text-[44px] font-semibold leading-none tracking-[-0.03em] text-canopy-green">
                  600+
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Colleges
                </p>
              </div>
              <div className="border border-line bg-surface p-6">
                <p className="text-[44px] font-semibold leading-none tracking-[-0.03em] text-canopy-cyan">
                  63
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Countries
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Principles 2×2 */}
      <section className="border-b border-line bg-void">
        <div className="canopy-container py-16 md:py-24">
          <Reveal>
            <SectionHeading
              kicker="Principles"
              title="How we learn and build."
              dotColor="green"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2">
            {principles.map((item) => (
              <div key={item.index} className="bg-surface p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] text-muted">{item.index}</span>
                  <CanopyTile index={item.tile} size={36} />
                </div>
                <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.02em] text-ivory">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest">
        <div className="canopy-container py-14 md:py-20">
          <div className="flex flex-col justify-between gap-6 border border-line bg-surface p-8 md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="text-[26px] font-semibold tracking-[-0.025em] text-ivory sm:text-[32px]">
                Ready to build with us?
              </h2>
              <p className="mt-2 text-[15px] text-muted">
                No prior cloud experience required — just curiosity and willingness to learn.
              </p>
            </div>
            <Button to="/join" variant="orange">
              <span>Join Us</span>
              <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
