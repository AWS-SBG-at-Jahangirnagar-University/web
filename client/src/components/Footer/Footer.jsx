import { Link } from 'react-router-dom';
import { AwsWordmark } from '../BrandMark';
import { CanopyTile } from '../CanopyTile';
import { brandCopy } from '../../data/content';
import { footerColumns } from '../../data/links';

const railTiles = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function FooterColumn({ heading, items }) {
  return (
    <div>
      <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        {heading}
      </h3>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.label}>
            {item.to ? (
              <Link
                to={item.to}
                className="text-[14px] text-ivory/90 transition-colors duration-200 hover:text-canopy-green"
              >
                {item.label}
              </Link>
            ) : (
              <a
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1 text-[14px] text-ivory/90 transition-colors duration-200 hover:text-canopy-green"
              >
                <span>{item.label}</span>
                {item.href.startsWith('http') && (
                  <span className="font-mono text-[11px] text-muted" aria-hidden="true">
                    ↗
                  </span>
                )}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-forest">
      {/* Top motif rail: white CanopyTiles right-aligned on desktop, left-aligned max 4 on mobile */}
      <div className="border-b border-line-soft">
        <div className="canopy-container flex items-center justify-start gap-2 py-5 md:justify-end">
          {railTiles.map((tileIndex, idx) => (
            <CanopyTile
              key={tileIndex}
              index={tileIndex}
              size={36}
              className={idx >= 4 ? 'hidden md:inline-flex' : 'inline-flex'}
            />
          ))}
        </div>
      </div>

      {/* Main columns */}
      <div className="canopy-container py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
          {/* Brand block */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <AwsWordmark className="h-8 w-8" />
              <span className="h-6 w-px bg-line" aria-hidden="true" />
              <img
                src="/assets/aws-sbg.png"
                alt=""
                width="28"
                height="28"
                className="h-7 w-7 rounded-sharp border border-line object-cover"
              />
              <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-ivory">
                AWS SBG JU
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.65] text-muted">
              {brandCopy.footerSummary}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-canopy-green">
              Where Nature Meets the Cloud.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8 md:gap-6">
            <FooterColumn heading="Explore" items={footerColumns.explore} />
            <FooterColumn heading="Connect" items={footerColumns.connect} />
            <FooterColumn heading="Resources" items={footerColumns.resources} />
            <FooterColumn heading="Document" items={footerColumns.document} />
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[12px] text-ivory/90">
            © 2026 AWS Student Builder Group at Jahangirnagar University
          </p>
          <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
            Learn <span className="text-canopy-green">·</span> Build{' '}
            <span className="text-canopy-cyan">·</span> Share
          </p>
        </div>
      </div>

      {/* Legal strip */}
      <div className="border-t border-line bg-void">
        <div className="canopy-container py-5">
          <p className="font-mono text-[11px] leading-[1.7] text-muted">
            {brandCopy.legalText}
          </p>
          <p className="mt-2 font-mono text-[11px] text-muted/80">
            {brandCopy.copyright} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
