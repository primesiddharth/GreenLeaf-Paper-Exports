import { Leaf, Recycle, Droplets, Sun, TreePine, ArrowRight } from 'lucide-react';

const pillars = [
  {
    icon: Recycle,
    title: '100% Recycled Options',
    value: '60%',
    detail: 'of our annual output uses recycled fibre from certified waste streams.',
  },
  {
    icon: Droplets,
    title: 'Closed-Loop Water',
    value: '92%',
    detail: 'of process water is recovered and reused through our Effluent Treatment Plant.',
  },
  {
    icon: Sun,
    title: 'Solar-Assisted Drying',
    value: '1.4 MW',
    detail: 'rooftop solar capacity offsets grid power across our drying lines.',
  },
  {
    icon: TreePine,
    title: 'FSC-Certified Fibre',
    value: 'FSC',
    detail: 'virgin fibre is sourced only from responsibly managed, certified forests.',
  },
];

export default function Sustainability() {
  return (
    <section
      id="sustainability"
      className="relative py-24 sm:py-32 bg-background overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="lg:col-span-5 relative reveal">
            <div className="relative overflow-hidden rounded-3xl shadow-xl aspect-[4/5]">
              <img
                src="https://images.pexels.com/photos/2967770/pexels-photo-2967770.jpeg?auto=compress&cs=tinysrgb&h=900&w=700"
                alt="Bales of recycled cardboard ready for processing"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-2 text-white">
                  <Leaf className="h-5 w-5 text-accent" />
                  <span className="text-sm font-semibold uppercase tracking-wider">
                    Circular by design
                  </span>
                </div>
                <p className="mt-2 text-white/85 text-sm leading-relaxed">
                  Every reel we ship carries a lighter footprint than the last.
                </p>
              </div>
            </div>

            {/* Floating leaf accent */}
            <div className="absolute -top-4 -right-4 h-20 w-20 rounded-2xl bg-accent/15 backdrop-blur-sm border border-accent/30 flex items-center justify-center animate-float">
              <Leaf className="h-8 w-8 text-accent" />
            </div>
          </div>

          {/* Copy + pillars */}
          <div className="lg:col-span-7 reveal" style={{ transitionDelay: '0.1s' }}>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Sustainability
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-foreground text-balance">
              Paper that gives back more than it takes.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground max-w-2xl">
              We believe paper — the original sustainable packaging — should be
              produced responsibly, not just sold responsibly. Our mill is
              engineered around four pillars that lower our environmental impact
              while improving the consistency of every reel.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-5">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    className="group rounded-2xl border border-border bg-card p-5 transition-all duration-400 hover:shadow-md hover:border-accent/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/12 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-2xl font-semibold text-primary">
                        {p.value}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {p.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <a
              href="#contact"
              className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
            >
              Request our sustainability datasheet
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
