'use client';

import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Loader2,
  Leaf,
} from 'lucide-react';
import { products } from '@/lib/data';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Industrial Area, Sanganer',
    sub: 'Jaipur, Rajasthan – 302029, India',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 88990 12345',
    sub: 'Mon–Sat, 9:30 AM – 6:30 PM IST',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'exports@greenleafpaper.in',
    sub: 'We reply within 24 hours',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon – Sat: 9:30 – 18:30',
    sub: 'Sunday: Closed',
  },
];

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    // Dummy submit — frontend only, no backend call.
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setSubmitted(false), 6000);
    }, 1400);
  };

  const inputClass =
    'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary';

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="max-w-3xl reveal">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Get in Touch
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-foreground text-balance">
            Let&apos;s talk paper.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Share your requirement and our key-account team will respond with a
            tailored spec sheet and indicative pricing within one business day.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Info cards */}
          <div className="lg:col-span-4 space-y-4 reveal">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <div
                  key={info.label}
                  className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:shadow-md hover:border-accent/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {info.label}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-foreground">
                      {info.value}
                    </div>
                    <div className="text-xs text-muted-foreground">{info.sub}</div>
                  </div>
                </div>
              );
            })}

            {/* Brand mini-card */}
            <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                  <Leaf className="h-5 w-5 text-accent" />
                </span>
                <span className="font-display text-base font-semibold">
                  GreenLeaf Paper Exports
                </span>
              </div>
              <p className="mt-3 text-xs text-primary-foreground/75 leading-relaxed">
                A certified B2B exporter of premium paper products, shipping from
                Jaipur to 40+ countries worldwide.
              </p>
            </div>
          </div>

          {/* Form */}
          <div
            className="lg:col-span-8 rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10 shadow-sm reveal"
            style={{ transitionDelay: '0.1s' }}
          >
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-1">
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Jane Doe"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-1">
                <label
                  htmlFor="company"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Company
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Your company"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-1">
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-1">
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 555 000 1234"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-1">
                <label
                  htmlFor="country"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Country
                </label>
                <input
                  id="country"
                  name="country"
                  type="text"
                  placeholder="Destination country"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-1">
                <label
                  htmlFor="product"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Product of Interest
                </label>
                <select id="product" name="product" className={inputClass} defaultValue="">
                  <option value="" disabled>
                    Select a product
                  </option>
                  {products.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                  <option value="other">Other / Multiple</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Requirement Details *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Grade, GSM, dimensions, estimated volume, destination port, delivery timeline…"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-muted-foreground leading-relaxed max-w-md">
                  This form is for demonstration only — no data is sent or stored.
                </p>
                <button
                  type="submit"
                  disabled={submitting || submitted}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-md transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-80 disabled:hover:translate-y-0 min-w-[180px]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : submitted ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Enquiry Sent
                    </>
                  ) : (
                    <>
                      Send Enquiry
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>

              {/* Success banner */}
              {submitted && (
                <div
                  className="sm:col-span-2 flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/10 p-4 animate-fade-in"
                  role="status"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Thank you — your enquiry has been received.
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      This is a demo form, so no message was actually sent. In a
                      live setup our team would respond within 24 hours.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
