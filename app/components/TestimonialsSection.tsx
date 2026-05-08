import Image from "next/image";

const TESTIMONIALS = [
  {
    name: "Bonnie D.",
    location: "Burlington",
    service: "Interior Painting — Repeat Client Since 2013",
    quote:
      "I've used Joel and Nico for various painting projects since 2013. They are the best painters in Burlington. Their attention to detail, quality of work, and respectfulness is unmatched. I won't use anyone else.",
    photo:
      "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEvy0X7rRuL9OopQUBsel36wVjrIMcn3jvz1RbTaTbSVrg-sndXPQnlVXM3vQzLF0Gh7X-7bJVVVQc-w8v3N__EXEVAanSMXfQlLrGRbXy7lkhTO_2iRqfGjPwgAWqSjCRcZ2Pryaa-WSXq=w800-h600-k-no",
    featured: true,
  },
  {
    name: "Katelyn I.",
    location: "Burlington",
    service: "Interior Painting",
    quote:
      "Joel and Nico are the best. Always reliable, professional, and their work is perfection. I'm so thankful to have painters I can trust. Highly recommend them to everyone.",
    stars: 5,
  },
  {
    name: "Sean C.",
    location: "Burlington",
    service: "Interior Painting",
    quote:
      "Joel and Nico showed up on time, worked with amazing precision, and completely transformed the space. Perfect clean lines, flawless finishes, and zero mess left behind.",
    photo:
      "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHNe7N7jRjamxOZ5MBXTWBDQMdBArt-iUSL_7NU7-r43IhDD8twfRVynM_xT18KthLPiHOEHUsbArcVXebl4yHDRijk14oQfFu4QGi2mojR58hp_uFYBVOYvIUqmtlIjDbXbo7-NxLRcSXv=w800-h600-k-no",
    stars: 5,
  },
  {
    name: "Burlington Homeowner",
    location: "Oakville Area",
    service: "Exterior Painting",
    quote:
      "Professional from start to finish. The prep work alone was more thorough than anything we'd seen. The final result looks like our house was just built. Exceptional value.",
    stars: 5,
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ color: "var(--bronze)" }} aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const featured = TESTIMONIALS[0];
  const rest = TESTIMONIALS.slice(1);

  return (
    <section
      id="testimonials"
      className="py-28 px-6"
      style={{ background: "var(--cream-dark)" }}
      aria-label="Customer testimonials"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px" style={{ background: "var(--bronze)" }} aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold" style={{ color: "var(--bronze)" }}>
                5.0★ &middot; 14 Google Reviews
              </span>
            </div>
            <h2
              className="font-[family-name:var(--font-source-serif)] font-bold leading-tight"
              style={{ fontSize: "clamp(2.2rem,5vw,4.5rem)", color: "var(--ink)" }}
            >
              What Burlington
              <br />
              <em>Homeowners Say.</em>
            </h2>
          </div>
          <p className="md:max-w-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            14 verified Google reviews. Clients have been returning to Joel and Nico since
            2013 — that repeat business says more than any star rating.
          </p>
        </div>

        {/* Featured testimonial */}
        <div
          className="mb-4 p-2 rounded-3xl"
          style={{ background: "var(--ink)" }}
        >
          <article
            className="p-8 md:p-10 rounded-[calc(1.5rem-0.5rem)] flex flex-col md:flex-row gap-8 items-start"
            style={{ background: "oklch(0.16 0.015 240)" }}
          >
            {/* Photo */}
            <div className="relative w-full md:w-64 flex-shrink-0 rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <Image
                src={featured.photo!}
                alt={`Painting work for ${featured.name}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 256px"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col justify-between flex-1">
              <Stars />
              <blockquote
                className="font-[family-name:var(--font-source-serif)] text-2xl md:text-3xl italic leading-snug mt-4 mb-6"
                style={{ color: "var(--cream)" }}
              >
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <footer>
                <p className="font-semibold" style={{ color: "oklch(0.72 0.10 65)" }}>
                  {featured.name}
                </p>
                <p className="text-xs uppercase tracking-widest font-medium mt-0.5" style={{ color: "oklch(0.55 0.01 240)" }}>
                  {featured.service}
                </p>
              </footer>
            </div>
          </article>
        </div>

        {/* Supporting testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rest.map((t) => (
            <article
              key={t.name}
              className="p-6 rounded-3xl flex flex-col gap-4"
              style={{ background: "white" }}
            >
              {t.photo && (
                <div className="relative w-full rounded-2xl overflow-hidden" style={{ aspectRatio: "16/9" }}>
                  <Image
                    src={t.photo}
                    alt={`Painting project for ${t.name}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                  />
                </div>
              )}
              <Stars />
              <blockquote className="leading-relaxed flex-1 italic" style={{ color: "var(--ink)" }}>
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <footer className="pt-3 border-t" style={{ borderColor: "oklch(0.90 0.015 80)" }}>
                <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                  {t.name}
                </p>
                <p className="text-xs uppercase tracking-wider font-medium mt-0.5" style={{ color: "var(--bronze)" }}>
                  {t.service}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
