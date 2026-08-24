"use client";

import { useEffect, useState } from "react";
import { Leaf, Menu, X, Phone } from "lucide-react";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/70 shadow-[0_8px_30px_-12px_rgba(28,77,49,0.18)]"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12 h-20 py-3.5">
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-2.5"
          aria-label="GreenLeaf Paper Exports"
        >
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
            <span className="font-display text-lg font-semibold tracking-tight text-foreground">
              GreenLeaf
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Paper Exports
            </span>
          </span>
        </a>
        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-primary rounded-md
                  after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:8899012345"
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4" />
            88990 12345
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5"
          >
            Request Quote
          </a>
        </div>
        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-secondary transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-400 ease-out bg-background/95 backdrop-blur-md border-b border-border",
          open ? "max-h-[560px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <ul className="flex flex-col px-5 sm:px-8 py-4 gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2 flex flex-col gap-3 px-2">
            <a
              href="tel:8899012345"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
            >
              <Phone className="h-4 w-4" /> 88990 12345
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Request Quote
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
