import { Globe2, ArrowRight, Ship } from 'lucide-react';
import { exportRegions } from '@/lib/data';

export default function GlobalExport() {
  return (
    <section
      id="export"
      className="relative py-24 sm:py-32 overflow-hidden bg-primary text-primary-foreground"
    >
      {/* Decorative grid + glow */}
      <div className="absolute inset-0 -z-0 opacity-20 hero-grid" />
      <div className="absolute -right-40 -top-20 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[hsl(42_60%_72%)]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Copy */}
          <div className="reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Global Export Footprint
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-balance">
              Paper that travels to five continents.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-primary-foreground/75 max-w-xl">
              From our mill in Jaipur to your port of choice — we handle the full
              export chain, including documentation, customs clearance and
              vessel booking. Our freight network spans Europe, the Middle East,
              North America, South-East Asia and Africa.
            </p>

            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-2.5">
                <Ship className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium">FOB &amp; CIF terms</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe2 className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium">40+ destination markets</span>
              </div>
            </div>

            <a
              href="#contact"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-lg transition-all duration-300 hover:bg-white/90 hover:-translate-y-0.5"
            >
              Start an export enquiry
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Regions panel */}
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            <div className="rounded-3xl border border-white/15 bg-white/5 backdrop-blur-sm p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-display text-lg font-semibold">
                  Export Distribution
                </h3>
                <span className="text-xs text-primary-foreground/60">
                  by destination region
                </span>
              </div>
              <ul className="mt-5 space-y-5">
                {exportRegions.map((r) => (
                  <li key={r.region}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{r.region}</span>
                      <span className="text-primary-foreground/60 text-xs">
                        {r.countries} · {r.share}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-[hsl(42_60%_72%)] transition-all duration-1000"
                        style={{ width: r.share }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
