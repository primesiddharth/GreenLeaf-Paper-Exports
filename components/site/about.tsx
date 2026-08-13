import { CheckCircle2, Factory } from 'lucide-react';
import { stats } from '@/lib/data';

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 paper-texture">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image cluster */}
          <div className="relative reveal">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl shadow-lg aspect-[3/4]">
                  <img
                    src="https://images.pexels.com/photos/35383623/pexels-photo-35383623.jpeg?auto=compress&cs=tinysrgb&h=650&w=500"
                    alt="Industrial paper production"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-lg aspect-square">
                  <img
                    src="https://images.pexels.com/photos/3729179/pexels-photo-3729179.jpeg?auto=compress&cs=tinysrgb&h=650&w=500"
                    alt="Kraft paper rolls on the factory floor"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-10">
                <div className="overflow-hidden rounded-2xl shadow-lg aspect-square">
                  <img
                    src="https://images.pexels.com/photos/11515346/pexels-photo-11515346.jpeg?auto=compress&cs=tinysrgb&h=650&w=500"
                    alt="Paper production line"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-lg aspect-[3/4]">
                  <img
                    src="https://images.pexels.com/photos/7232507/pexels-photo-7232507.jpeg?auto=compress&cs=tinysrgb&h=650&w=500"
                    alt="Brown paper texture detail"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3 rounded-2xl bg-primary px-5 py-3.5 text-primary-foreground shadow-xl">
              <Factory className="h-5 w-5" />
              <div className="text-sm font-semibold leading-tight">
                Mill-direct, no middlemen
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              About GreenLeaf
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-foreground text-balance">
              Two decades of paper craft, shipped to the world.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Founded in the industrial belt of Sanganer, Jaipur, GreenLeaf Paper
              Exports has grown from a single-reel converter into a vertically
              integrated paper mill serving importers, converters and brand
              owners across five continents. Our fibre is sourced from certified
              sustainable forests and post-consumer waste streams, then
              transformed through a closed-loop manufacturing process that keeps
              our water and carbon footprint among the lowest in the industry.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Every shipment leaves our facility with full traceability — from
              the forest or waste stream of origin to the reel that lands on your
              converting line.
            </p>

            <ul className="mt-8 grid sm:grid-cols-2 gap-3">
              {[
                'Vertically integrated mill',
                'FSC & ISO 9001 certified',
                'Closed-loop water recovery',
                'In-house export documentation',
                'Dedicated key-account managers',
                'Custom GSM & roll widths',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-foreground"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-border pt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-primary">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-muted-foreground leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
