import Image from "next/image";

const HERO_PHOTO =
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEvy0X7rRuL9OopQUBsel36wVjrIMcn3jvz1RbTaTbSVrg-sndXPQnlVXM3vQzLF0Gh7X-7bJVVVQc-w8v3N__EXEVAanSMXfQlLrGRbXy7lkhTO_2iRqfGjPwgAWqSjCRcZ2Pryaa-WSXq=w800-h600-k-no";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center pt-28 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Editorial headline */}
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-8 fade-up">
              <div className="w-8 h-px" style={{ background: "var(--bronze)" }} aria-hidden="true" />
              <span
                className="text-[11px] uppercase tracking-[0.25em] font-semibold"
                style={{ color: "var(--bronze)" }}
              >
                Burlington &amp; Oakville — Est. 2013
              </span>
            </div>

            {/* Serif headline — editorial scale */}
            <h1
              className="font-[family-name:var(--font-source-serif)] font-bold leading-[1.05] mb-8 fade-up delay-1"
              style={{
                fontSize: "clamp(3rem, 8vw, 7rem)",
                color: "var(--ink)",
              }}
            >
              Burlington&apos;s
              <br />
              <em
                className="not-italic"
                style={{ color: "var(--bronze)" }}
              >
                Best Painters,
              </em>
              <br />
              Since 2013.
            </h1>

            <p
              className="text-lg leading-relaxed mb-10 max-w-md fade-up delay-2"
              style={{ color: "var(--ink-muted)" }}
            >
              Joel and Nico have spent over a decade building a reputation as
              the painting team Burlington homeowners return to for every
              project. Flawless finishes, zero mess, perfect clean lines —
              every time.
            </p>

            {/* CTA row */}
            <div className="flex flex-col sm:flex-row gap-4 fade-up delay-3">
              <a
                href="tel:9056384997"
                className="group inline-flex items-center gap-3 font-semibold px-8 py-4 rounded-full transition-all duration-300 active:scale-[0.97] hover:opacity-90"
                style={{ background: "var(--ink)", color: "var(--cream)" }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l1.45-1.45a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
                </svg>
                Call 905-638-4997
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-full border transition-all duration-200"
                style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
              >
                See Our Work
              </a>
            </div>

            {/* Trust strip */}
            <div
              className="mt-10 pt-8 border-t grid grid-cols-3 gap-6 fade-up delay-4"
              style={{ borderColor: "oklch(0.85 0.015 80)" }}
            >
              {[
                { val: "5.0★", label: "Google Rating" },
                { val: "10+", label: "Years Together" },
                { val: "Burlington", label: "Home Base" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    className="font-[family-name:var(--font-source-serif)] text-2xl font-bold"
                    style={{ color: "var(--bronze)" }}
                  >
                    {s.val}
                  </div>
                  <div className="text-xs uppercase tracking-wider font-medium mt-0.5" style={{ color: "var(--ink-muted)" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Hero photo with editorial frame */}
          <div className="relative fade-up delay-2">
            {/* Outer frame */}
            <div
              className="p-2 rounded-3xl"
              style={{ background: "oklch(0.88 0.025 75)" }}
            >
              <div className="relative rounded-[calc(1.5rem-0.5rem)] overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <Image
                  src={HERO_PHOTO}
                  alt="Brush It Quality Painters — Joel and Nico at work in Burlington"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Overlay badge */}
                <div
                  className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl"
                  style={{ background: "oklch(0.12 0.015 240 / 0.88)", backdropFilter: "blur(8px)" }}
                >
                  <p className="font-[family-name:var(--font-source-serif)] text-white font-semibold italic">
                    &ldquo;Joel and Nico are the best painters in Burlington.&rdquo;
                  </p>
                  <p className="text-white/60 text-xs mt-1 font-medium uppercase tracking-wider">
                    Bonnie D. &mdash; Repeat Client Since 2013
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative year marker */}
            <div
              className="absolute -top-4 -right-4 w-20 h-20 rounded-full flex flex-col items-center justify-center"
              style={{ background: "var(--bronze)", color: "white" }}
            >
              <div className="font-[family-name:var(--font-source-serif)] text-xl font-bold leading-none">
                &rsquo;13
              </div>
              <div className="text-[9px] uppercase tracking-wider font-semibold opacity-80">
                Since
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
