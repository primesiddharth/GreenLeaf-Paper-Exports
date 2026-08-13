'use client';

import { ArrowRight, ShieldCheck, Leaf, Globe2 } from 'lucide-react';
import { certifications } from '@/lib/data';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[hsl(152_56%_24%)] via-[hsl(150_35%_28%)] to-[hsl(84_42%_40%)]" />
      <div className="absolute inset-0 -z-10 hero-grid opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

      {/* Floating decorative leaves */}
      <div className="pointer-events-none absolute -left-20 top-32 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-float" />
      <div
        className="pointer-events-none absolute right-10 bottom-24 h-80 w-80 rounded-full bg-[hsl(42_60%_72%)]/15 blur-3xl animate-float"
        style={{ animationDelay: '2s' }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Copy */}
          <div className="lg:col-span-6 text-white">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm animate-fade-in"
              style={{ animationDelay: '0.1s' }}
            >
              <Leaf className="h-3.5 w-3.5 text-accent" />
              FSC-certified paper exported to 40+ countries
            </div>

            <h1
              className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-6xl font-semibold leading-[1.07] tracking-tight text-balance animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              Premium Paper,
              <br />
              <span className="bg-gradient-to-r from-[hsl(90_60%_85%)] via-[hsl(84_50%_75%)] to-[hsl(42_60%_80%)] bg-clip-text text-transparent">
                Grown for the World.
              </span>
            </h1>

            <p
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/80 animate-fade-in-up"
              style={{ animationDelay: '0.35s' }}
            >
              GreenLeaf Paper Exports manufactures and ships high-grade kraft,
              packaging, duplex, tissue and recycled paper to importers and
              converters across the globe — direct from our mill in Jaipur, India.
            </p>

            <div
              className="mt-9 flex flex-wrap items-center gap-4 animate-fade-in-up"
              style={{ animationDelay: '0.5s' }}
            >
              <a
                href="#products"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-lg transition-all duration-300 hover:bg-white/90 hover:shadow-xl hover:-translate-y-0.5"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/15 hover:border-white/50"
              >
                Request a Quote
              </a>
            </div>

            {/* Trust row */}
            <div
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 animate-fade-in"
              style={{ animationDelay: '0.7s' }}
            >
              <div className="flex items-center gap-2 text-white/80">
                <ShieldCheck className="h-4 w-4 text-accent" />
                <span className="text-xs font-medium uppercase tracking-wider">
                  ISO 9001 Certified
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Globe2 className="h-4 w-4 text-accent" />
                <span className="text-xs font-medium uppercase tracking-wider">
                  120K+ Tonnes / Year
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Leaf className="h-4 w-4 text-accent" />
                <span className="text-xs font-medium uppercase tracking-wider">
                  FSC Sourced Fibre
                </span>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div
            className="lg:col-span-6 relative animate-fade-in-up"
            style={{ animationDelay: '0.45s' }}
          >
            <div className="relative">
              {/* Main image */}
              <div className="relative aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5] overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/12483334/pexels-photo-12483334.jpeg?auto=compress&cs=tinysrgb&h=900&w=700"
                  alt="Rolled paper reels at a manufacturing facility"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>

              {/* Floating stat card */}
              <div className="absolute -left-4 sm:-left-8 top-10 rounded-2xl bg-white/95 backdrop-blur-md p-4 shadow-xl border border-white/40 animate-float">
                <div className="text-3xl font-display font-semibold text-primary">
                  40+
                </div>
                <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Countries Served
                </div>
              </div>

              {/* Floating cert card */}
              <div
                className="absolute -right-3 sm:-right-6 bottom-10 rounded-2xl bg-white/95 backdrop-blur-md px-4 py-3 shadow-xl border border-white/40 animate-float"
                style={{ animationDelay: '1.5s' }}
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      Export Grade
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      REACH · RoHS · FSC
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cert marquee */}
        <div
          className="mt-16 lg:mt-20 animate-fade-in"
          style={{ animationDelay: '0.9s' }}
        >
          <p className="text-center text-[11px] font-medium uppercase tracking-[0.3em] text-white/50 mb-5">
            Certified &amp; Compliant Worldwide
          </p>
          <div className="relative overflow-hidden mask-fade">
            <div className="flex w-max animate-marquee gap-12">
              {[...certifications, ...certifications, ...certifications].map(
                (cert, i) => (
                  <span
                    key={`${cert}-${i}`}
                    className="font-display text-xl font-semibold text-white/35 whitespace-nowrap"
                  >
                    {cert}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .mask-fade {
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 12%,
            black 88%,
            transparent
          );
          mask-image: linear-gradient(
            to right,
            transparent,
            black 12%,
            black 88%,
            transparent
          );
        }
      `}</style>
    </section>
  );
}
