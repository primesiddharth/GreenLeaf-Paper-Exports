import { exportSteps } from '@/lib/data';

export default function ExportProcess() {
  return (
    <section id="process" className="relative py-24 sm:py-32 bg-paper">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="max-w-3xl reveal">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Export Process
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-foreground text-balance">
            From enquiry to vessel — five clear steps.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            A transparent, documented workflow that keeps you informed at every
            stage. Most enquiries move from first contact to dispatched sample
            in under two weeks.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Connecting line - desktop */}
          <div className="hidden lg:block absolute top-[52px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {exportSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="group relative reveal"
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  {/* Node */}
                  <div className="relative flex items-center justify-center lg:justify-start">
                    <div className="relative z-10 flex h-[104px] w-[104px] items-center justify-center rounded-2xl bg-card border border-border shadow-sm transition-all duration-500 group-hover:shadow-lg group-hover:border-accent/50 group-hover:-translate-y-1">
                      <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground shadow-md">
                        {step.number}
                      </span>
                      <Icon className="h-9 w-9 text-primary transition-colors duration-300 group-hover:text-accent" />
                    </div>
                  </div>

                  {/* Copy */}
                  <div className="mt-5 lg:pr-2">
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
