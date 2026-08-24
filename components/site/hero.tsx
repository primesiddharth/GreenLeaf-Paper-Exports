"use client";

import { ArrowRight, ShieldCheck, Leaf, Globe2 } from "lucide-react";
import { certifications } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background pt-20 pb-10 lg:pt-24 lg:pb-12"
    >
      {/* Soft background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-50 via-white to-lime-50" />

      {/* Subtle grid */}
      <div className="absolute inset-0 -z-10 hero-grid opacity-[0.08]" />

      {/* Decorative glow */}
      <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl" />

      <div className="pointer-events-none absolute right-0 bottom-10 h-72 w-72 rounded-full bg-lime-200/30 blur-3xl" />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Content */}
          <div className="lg:col-span-6">
            {/* Eyebrow */}
            <div
              className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-[11px] font-semibold text-emerald-800 shadow-sm animate-fade-in"
              style={{ animationDelay: "0.1s" }}
            >
              <Leaf className="h-3.5 w-3.5 text-emerald-600" />
              FSC-certified paper · 40+ countries
            </div>

            {/* Heading */}
            <h1
              className="mt-5 max-w-2xl flex flex-col gap-3 font-display text-3xl font-semibold leading-[1.125] tracking-tight text-emerald-950 sm:text-4xl lg:text-[3.25rem] xl:text-[3.5rem] animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Premium Paper,
              <br />
              <span className="bg-gradient-to-r from-emerald-700 via-green-600 to-lime-600 bg-clip-text text-transparent">
                Grown for the World.
              </span>
            </h1>

            {/* Description */}
            <p
              className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base animate-fade-in-up"
              style={{ animationDelay: "0.35s" }}
            >
              GreenLeaf Paper Exports manufactures and ships high-grade kraft,
              packaging, duplex, tissue, and recycled paper to importers and
              converters worldwide, direct from our mill in Jaipur, India.
            </p>

            {/* Buttons */}
            <div
              className="mt-6 flex flex-wrap items-center gap-3 animate-fade-in-up"
              style={{ animationDelay: "0.5s" }}
            >
              <a
                href="#products"
                className="group inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-xl"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-700/25 bg-white px-5 py-3 text-sm font-semibold text-emerald-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-700/40 hover:bg-emerald-50"
              >
                Request a Quote
              </a>
            </div>

            {/* Trust row */}
            <div
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-emerald-900/10 pt-5 animate-fade-in"
              style={{ animationDelay: "0.7s" }}
            >
              <div className="flex items-center gap-1.5 text-emerald-900">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  ISO 9001
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-emerald-900">
                <Globe2 className="h-4 w-4 text-emerald-600" />
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  120K+ Tonnes / Year
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-emerald-900">
                <Leaf className="h-4 w-4 text-emerald-600" />
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  FSC Fibre
                </span>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div
            className="relative lg:col-span-6 animate-fade-in-up"
            style={{ animationDelay: "0.45s" }}
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main image */}
              <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-2xl shadow-emerald-950/10 sm:aspect-[16/11] lg:aspect-[5/4]">
                <img
                  src="https://images.pexels.com/photos/12483334/pexels-photo-12483334.jpeg?auto=compress&cs=tinysrgb&h=900&w=700"
                  alt="Rolled paper reels at a manufacturing facility"
                  className="h-full w-full object-cover"
                  loading="eager"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/35 via-transparent to-transparent" />
              </div>

              {/* Countries card */}
              <div className="absolute -left-2 top-6 rounded-xl border border-emerald-900/10 bg-white px-3.5 py-2.5 shadow-xl shadow-emerald-950/10 sm:-left-5">
                <div className="font-display text-2xl font-semibold leading-none text-emerald-800">
                  40+
                </div>

                <div className="mt-1 text-[9px] font-bold uppercase tracking-wider text-slate-500">
                  Countries Served
                </div>
              </div>

              {/* Certification card */}
              <div
                className="absolute -right-2 bottom-6 rounded-xl border border-emerald-900/10 bg-white px-3 py-2.5 shadow-xl shadow-emerald-950/10 sm:-right-5"
                style={{ animationDelay: "1.5s" }}
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                  </span>

                  <div>
                    <div className="text-xs font-bold text-emerald-950">
                      Export Grade
                    </div>

                    <div className="text-[9px] font-medium text-slate-500">
                      REACH · RoHS · FSC
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div
          className="mt-14 border-t border-emerald-900/10 pt-8 animate-fade-in"
          style={{ animationDelay: "0.9s" }}
        >
          <p className="mb-3 text-center text-[9px] font-bold uppercase tracking-[0.25em] text-emerald-800/60">
            Certified &amp; Compliant Worldwide
          </p>

          <div className="relative overflow-hidden mask-fade">
            <div className="flex w-max animate-marquee gap-10">
              {[...certifications, ...certifications, ...certifications].map(
                (cert, i) => (
                  <span
                    key={`${cert}-${i}`}
                    className="whitespace-nowrap font-display text-base font-semibold text-emerald-900/40"
                  >
                    {cert}
                  </span>
                ),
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
            black 10%,
            black 90%,
            transparent
          );
          mask-image: linear-gradient(
            to right,
            transparent,
            black 10%,
            black 90%,
            transparent
          );
        }
      `}</style>
    </section>
  );
}
