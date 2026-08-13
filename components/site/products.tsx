import { ArrowUpRight, Check } from 'lucide-react';
import { products } from '@/lib/data';

export default function Products() {
  return (
    <section id="products" className="relative py-24 sm:py-32 bg-paper">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="max-w-3xl reveal">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Our Products
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-foreground text-balance">
            A grade engineered for every converter.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Six core paper grades — manufactured to export specification and
            shipped in reels, sheets or rolls. Custom GSM, width and core ID
            available on request with flexible MOQs.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {products.map((product, i) => {
            const Icon = product.icon;
            return (
              <article
                key={product.id}
                id={product.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl bg-card border border-border shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1.5 hover:border-primary/30 reveal"
                style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
              >
                {/* Image */}
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <div className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 backdrop-blur-sm text-primary shadow-md transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white drop-shadow-sm">
                        {product.name}
                      </h3>
                      <p className="text-xs text-white/80 font-medium">
                        {product.gsmRange}
                      </p>
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-col flex-1 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                    {product.tagline}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {product.description}
                  </p>

                  {/* Specs */}
                  <div className="mt-4 grid grid-cols-3 gap-2 border-y border-border py-3">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="text-center">
                        <div className="text-xs font-semibold text-foreground">
                          {spec.value}
                        </div>
                        <div className="mt-0.5 text-[10px] text-muted-foreground leading-tight">
                          {spec.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Applications */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {product.applications.map((app) => (
                      <span
                        key={app}
                        className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground"
                      >
                        <Check className="h-3 w-3 text-accent" />
                        {app}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-1 flex-1" />
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-full border border-border bg-card px-4 py-2.5 text-xs font-semibold text-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:border-primary"
                  >
                    Enquire about {product.name}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
