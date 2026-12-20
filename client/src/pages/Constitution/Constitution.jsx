import { Seo } from '../../components/Seo';

export function Constitution() {
  return (
    <>
      <Seo
        title="Constitution"
        description="Constitution — AWS Student Builder Group at Jahangirnagar University."
        path="/constitution"
      />

      <section className="flex min-h-[calc(100vh-16rem)] items-center bg-void py-16 md:py-24">
        <div className="canopy-container">
          <div className="mx-auto max-w-2xl border border-line bg-surface px-8 py-16 text-center md:px-14 md:py-20">
            <h1 className="sr-only">
              Constitution — AWS Student Builder Group at Jahangirnagar University
            </h1>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Constitution — AWS Student Builder Group at Jahangirnagar University
            </p>
            <p className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-ivory sm:text-[44px]">
              Soon will be updated.
            </p>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-[1.65] text-muted">
              The group constitution is being finalized. Check back shortly.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
