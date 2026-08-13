import { whyChooseUs } from '@/lib/data';

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Why Choose Us
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-foreground text-balance">
              The mill importers trust, shipment after shipment.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              We do more than manufacture paper. We de-risk your supply chain
              with consistent quality, transparent documentation and dispatch
              reliability that keeps your converting lines running.
            </p>
            <div className="mt-8 flex items-center gap-4 rounded-2xl bg-secondary p-5 border border-border">
              <div className="font-display text-4xl font-semibold text-primary">
                98.6%
              </div>
              <div className="text-sm text-muted-foreground leading-snug">
                of shipments dispatched on or before the promised sailing date.
              </div>
            </div>
          </div>

          {/* Right features */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
            {whyChooseUs.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group relative rounded-2xl border border-border bg-card p-6 transition-all duration-400 hover:shadow-lg hover:-translate-y-1 hover:border-accent/40 reveal"
                  style={{ transitionDelay: `${(i % 2) * 0.08}s` }}
                >
                  <span className="absolute top-0 left-0 h-1 w-0 rounded-tl-2xl bg-accent transition-all duration-500 group-hover:w-full" />
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-400 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
