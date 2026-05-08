export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-28 px-6"
      style={{ background: "var(--ink)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px" style={{ background: "oklch(0.65 0.10 65)" }} aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold" style={{ color: "oklch(0.65 0.10 65)" }}>
                Get a Quote
              </span>
            </div>
            <h2
              className="font-[family-name:var(--font-source-serif)] font-bold leading-tight mb-6"
              style={{ fontSize: "clamp(2.2rem,5vw,4.5rem)", color: "var(--cream)" }}
            >
              Ready to Start?
              <br />
              <em style={{ color: "oklch(0.72 0.10 65)" }}>Let&apos;s Talk.</em>
            </h2>
            <p className="leading-relaxed mb-10 max-w-sm" style={{ color: "oklch(0.65 0.01 240)" }}>
              Call or text Joel and Nico directly at 905-638-4997. Free in-person
              estimates, honest pricing, and a team Burlington homeowners have trusted
              since 2013.
            </p>

            {/* Big phone */}
            <a
              href="tel:9056384997"
              className="group block mb-6"
              aria-label="Call Brush It Quality Painters"
            >
              <div
                className="inline-flex items-center gap-4 px-8 py-6 rounded-2xl hover:opacity-90 transition-opacity duration-200 active:scale-[0.98]"
                style={{ background: "oklch(0.58 0.12 60)" }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(255,255,255,0.15)" }}
                  aria-hidden="true"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l1.45-1.45a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
                  </svg>
                </div>
                <div>
                  <div
                    className="font-[family-name:var(--font-source-serif)] text-3xl font-bold text-white leading-none"
                  >
                    905-638-4997
                  </div>
                  <div className="text-white/60 text-xs mt-1 font-medium uppercase tracking-wider">
                    Call or text Joel &amp; Nico
                  </div>
                </div>
              </div>
            </a>
          </div>

          {/* Right: details */}
          <div className="space-y-4">
            {[
              { label: "Phone", value: "905-638-4997", href: "tel:9056384997" },
              { label: "Service Area", value: "Burlington, Oakville, and surrounding communities" },
              { label: "Hours", value: "Monday–Friday, closes 5 PM" },
              { label: "Serving Burlington Since", value: "2013 — over a decade of quality painting" },
              { label: "Specialties", value: "Interior painting, exterior painting, accent walls, trim & millwork" },
            ].map((item) => (
              <div
                key={item.label}
                className="p-5 rounded-2xl"
                style={{ background: "oklch(0.16 0.015 240)" }}
              >
                <p className="text-[10px] uppercase tracking-widest font-semibold mb-1" style={{ color: "oklch(0.65 0.10 65)" }}>
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="font-semibold hover:opacity-70 transition-opacity duration-200"
                    style={{ color: "var(--cream)" }}
                  >
                    {item.value}
                  </a>
                ) : (
                  <p style={{ color: "oklch(0.65 0.01 240)" }}>{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
