"use client";

import { Leaf, Heart, MapPin, Phone, Mail, ArrowUp } from "lucide-react";
import { navLinks, products } from "@/lib/data";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 hero-grid opacity-15" />
      <div className="absolute -left-32 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top */}
        <div className="grid gap-10 lg:gap-12 sm:grid-cols-2 lg:grid-cols-4 py-16 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary shadow-md transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/logo.jpg"
                  alt="GreenLeaf Paper Exports logo"
                  fill
                  priority
                  className="object-cover"
                  sizes="40px"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-lg font-semibold">
                  GreenLeaf
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-primary-foreground/60">
                  Paper Exports
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/65 max-w-xs">
              Premium paper products exported from Jaipur, India to importers
              and converters in 40+ countries. Sustainable. Certified. Reliable.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/50">
              Navigate
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/75 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/50">
              Products
            </h4>
            <ul className="mt-4 space-y-2.5">
              {products.map((p) => (
                <li key={p.id}>
                  <a
                    href={`#products`}
                    className="text-sm text-primary-foreground/75 transition-colors hover:text-accent"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/50">
              Reach Us
            </h4>
            <ul className="mt-4 space-y-3.5">
              <li className="flex items-start gap-2.5 text-sm text-primary-foreground/75">
                <MapPin className="h-4 w-4 shrink-0 text-accent mt-0.5" />
                <span>Industrial Area, Sanganer, Jaipur – 302029, India</span>
              </li>
              <li>
                <a
                  href="tel:8899012345"
                  className="flex items-center gap-2.5 text-sm text-primary-foreground/75 transition-colors hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  +91 88990 12345
                </a>
              </li>
              <li>
                <a
                  href="mailto:exports@greenleafpaper.in"
                  className="flex items-center gap-2.5 text-sm text-primary-foreground/75 transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  exports@greenleafpaper.in
                </a>
              </li>
            </ul>
            <a
              href="#home"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold transition-colors hover:bg-white/15"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to top
            </a>
          </div>
        </div>
        {/* Bottom centered */}
        <div className="flex items-center justify-between gap-2 border-t border-primary-foreground/10 py-7 text-center">
          <p className="text-xs text-primary-foreground/60">
            &copy; {year} GreenLeaf Paper Exports. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-primary-foreground/50">
            Made with
            <Heart className="h-3.5 w-3.5 fill-current text-accent animate-pulse-heart" />
            by{" "}
            <a
              href="https://creyotech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-foreground/70 transition-colors duration-200 hover:text-accent"
            >
              Creyotech IT Services
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
