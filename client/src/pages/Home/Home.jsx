import { Button } from '../../components/Button';
import { CanopyTile } from '../../components/CanopyTile';
import { Reveal } from '../../components/Reveal';
import { SectionHeading } from '../../components/SectionHeading';
import { Seo } from '../../components/Seo';
import { CanopyField } from './CanopyField';
import {
  brandCopy,
  globalCommunityCopy,
  heroMetrics,
  welcomeParagraphs,
  whatWeDo,
} from '../../data/content';
import { cn } from '../../lib/cn';

export function Home({ preloaderDone = true }) {
  return (
    <>
      <Seo path="/" description={brandCopy.supportingLine} />

      {/* HERO */}
      <section className="border-b border-line bg-void">
        <div className="canopy-container py-14 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
                <span className="h-1.5 w-1.5 shrink-0 bg-canopy-green" aria-hidden="true" />
                <span>{brandCopy.kicker}</span>
              </p>

              <h1 className="mt-5 text-[40px] font-semibold leading-[1.03] tracking-[-0.03em] text-ivory sm:text-[56px] lg:text-[72px]">
                {brandCopy.tagline}
              </h1>

              <p className="mt-6 max-w-xl text-[17px] leading-[1.6] text-muted sm:text-[18px]">
                {brandCopy.supportingLine}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/join" variant="primary">
                  <span>Join us</span>
                  <span aria-hidden="true">↗</span>
                </Button>
                <Button to="/events" variant="secondary">
                  <span>Explore events</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CanopyField active={preloaderDone} />
            </div>
          </div>
        </div>

        {/* Metrics strip */}
        <div className="border-t border-line bg-forest">
          <div className="canopy-container">
            <dl className="grid grid-cols-2 divide-line sm:grid-cols-4 sm:divide-x">
              {heroMetrics.map((metric, idx) => (
                <div
                  key={metric.value}
                  className={cn(
                    'px-4 py-6 first:pl-0 sm:px-6',
                    idx >= 2 && 'border-t border-line sm:border-t-0',
                    idx % 2 === 1 && 'border-l border-line sm:border-l-0'
                  )}
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {metric.label}
                  </dt>
                  <dd className="mt-1.5 text-[24px] font-semibold tracking-[-0.025em] text-ivory md:text-[28px]">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* WELCOME TO OUR WORKSPACE */}
      <section className="border-b border-line bg-void">
        <div className="canopy-container py-16 md:py-24">
          <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionHeading
                kicker="Field Notebook"
                title="Welcome to our workspace."
                dotColor="green"
              />
            </div>

            <div className="space-y-5 lg:col-span-8">
              {welcomeParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={cn(
                    'leading-[1.7]',
                    idx === 0
                      ? 'font-mono text-[13px] uppercase tracking-[0.1em] text-canopy-green'
                      : idx === welcomeParagraphs.length - 1
                        ? 'text-[19px] font-medium text-ivory'
                        : 'text-[16px] text-muted md:text-[17px]'
                  )}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="border-b border-line bg-forest">
        <div className="canopy-container py-16 md:py-24">
          <Reveal>
            <SectionHeading
              kicker="What we do"
              title="Four pillars of building together."
              dotColor="cyan"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whatWeDo.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 70}>
                <article className="group flex h-full flex-col justify-between border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-ivory/50">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-[13px] font-medium text-muted">
                        {item.index}
                      </span>
                      <CanopyTile index={item.tile} size={44} />
                    </div>
                    <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.02em] text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-muted">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PART OF A GLOBAL COMMUNITY */}
      <section className="relative overflow-hidden border-b border-line bg-void">
        {/* Sparingly used organic contour motif */}
        <svg
          viewBox="0 0 800 320"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-[320px] w-[720px] -translate-y-1/2 opacity-25"
        >
          <path
            d="M40 240C180 120 320 290 480 170C620 65 700 130 780 60"
            stroke="#48CAE4"
            strokeWidth="1.2"
          />
          <path
            d="M20 270C170 150 330 315 500 195C630 100 710 160 790 95"
            stroke="#66E84B"
            strokeWidth="1"
          />
          <path
            d="M60 210C190 95 310 260 460 145C600 40 690 100 770 30"
            stroke="#27352C"
            strokeWidth="1"
          />
        </svg>

        <div className="canopy-container relative py-16 md:py-24">
          <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
                <span className="h-1.5 w-1.5 bg-canopy-cyan" aria-hidden="true" />
                <span>Part of a global community</span>
              </p>
              <blockquote className="border-l-2 border-canopy-green pl-6 text-[20px] font-medium leading-[1.5] tracking-[-0.015em] text-ivory sm:text-[24px] md:text-[26px]">
                {globalCommunityCopy}
              </blockquote>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-4">
              <div className="border border-line bg-surface p-5">
                <p className="text-[40px] font-semibold leading-none tracking-[-0.03em] text-canopy-green md:text-[48px]">
                  600+
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Colleges & universities
                </p>
              </div>
              <div className="border border-line bg-surface p-5">
                <p className="text-[40px] font-semibold leading-none tracking-[-0.03em] text-canopy-cyan md:text-[48px]">
                  63
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Countries worldwide
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-forest">
        <div className="canopy-container py-16 md:py-24">
          <Reveal className="flex flex-col justify-between gap-8 border border-line bg-surface p-8 md:flex-row md:items-center md:p-12">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                <span className="h-1.5 w-1.5 bg-canopy-orange" aria-hidden="true" />
                <span>Next step</span>
              </p>
              <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-ivory sm:text-[40px]">
                Let&apos;s build the future, together.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button to="/join" variant="orange">
                <span>Join Us</span>
                <span aria-hidden="true">↗</span>
              </Button>
              <Button to="/contact" variant="secondary">
                <span>Contact</span>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
