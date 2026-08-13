import { ArrowRight, PhoneCall, Mail } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-20 sm:py-28 bg-paper">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[hsl(150_40%_26%)] to-[hsl(84_42%_38%)] px-6 py-14 sm:px-12 sm:py-20 shadow-2xl reveal">
          {/* Decorative */}
          <div className="absolute inset-0 hero-grid opacity-25" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-[hsl(42_60%_72%)]/15 blur-3xl" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold leading-[1.12] tracking-tight text-white text-balance">
                Ready to source paper the reliable way?
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed">
                Tell us your grade, GSM and destination. You&apos;ll have a
                tailored specification and indicative pricing within 24 hours.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-primary shadow-lg transition-all duration-300 hover:bg-white/90 hover:-translate-y-0.5"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="tel:8899012345"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/15"
              >
                <PhoneCall className="h-4 w-4" />
                Call Us
              </a>
            </div>
          </div>

          {/* Contact chips */}
          <div className="relative mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 border-t border-white/15 pt-7">
            <a
              href="tel:8899012345"
              className="flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
            >
              <PhoneCall className="h-4 w-4 text-accent" />
              +91 88990 12345
            </a>
            <a
              href="mailto:exports@greenleafpaper.in"
              className="flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4 text-accent" />
              exports@greenleafpaper.in
            </a>
            <span className="text-sm text-white/60">
              Industrial Area, Sanganer, Jaipur – 302029
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
