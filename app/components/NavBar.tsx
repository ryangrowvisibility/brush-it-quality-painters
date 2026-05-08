"use client";
import { useState, useEffect } from "react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 border-b"
          : "py-6"
      }`}
      style={
        scrolled
          ? { background: "oklch(0.97 0.012 85 / 0.95)", borderColor: "oklch(0.85 0.018 80)" }
          : {}
      }
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#"
          className="font-[family-name:var(--font-source-serif)] text-lg font-semibold italic tracking-tight hover:opacity-70 transition-opacity duration-200"
          style={{ color: "var(--ink)" }}
          aria-label="Brush It Quality Painters home"
        >
          Brush It
          <span
            className="not-italic font-normal ml-1 text-sm"
            style={{ color: "var(--ink-muted)" }}
          >
            Quality Painters
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {[
            { label: "Services", href: "#services" },
            { label: "Work", href: "#work" },
            { label: "About Joel & Nico", href: "#about" },
            { label: "FAQ", href: "#faq" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium transition-colors duration-200 hover:opacity-60"
              style={{ color: "var(--ink)" }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="tel:9056384997"
          className="group flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 active:scale-[0.97]"
          style={{ background: "var(--ink)", color: "var(--cream)" }}
        >
          905-638-4997
        </a>
      </div>
    </header>
  );
}
