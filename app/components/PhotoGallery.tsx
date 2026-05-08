import Image from "next/image";

const PHOTOS = [
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEvy0X7rRuL9OopQUBsel36wVjrIMcn3jvz1RbTaTbSVrg-sndXPQnlVXM3vQzLF0Gh7X-7bJVVVQc-w8v3N__EXEVAanSMXfQlLrGRbXy7lkhTO_2iRqfGjPwgAWqSjCRcZ2Pryaa-WSXq=w800-h600-k-no",
    alt: "Brush It Quality Painters — interior painting project Burlington",
    wide: true,
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHNe7N7jRjamxOZ5MBXTWBDQMdBArt-iUSL_7NU7-r43IhDD8twfRVynM_xT18KthLPiHOEHUsbArcVXebl4yHDRijk14oQfFu4QGi2mojR58hp_uFYBVOYvIUqmtlIjDbXbo7-NxLRcSXv=w800-h600-k-no",
    alt: "Brush It Quality Painters — exterior painting Burlington home",
    wide: false,
  },
];

export default function PhotoGallery() {
  return (
    <section id="work" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px" style={{ background: "var(--bronze)" }} aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold" style={{ color: "var(--bronze)" }}>
                Portfolio
              </span>
            </div>
            <h2
              className="font-[family-name:var(--font-source-serif)] font-bold leading-tight"
              style={{ fontSize: "clamp(2.2rem,5vw,4.5rem)", color: "var(--ink)" }}
            >
              The Work
              <br />
              <em>Speaks for Itself.</em>
            </h2>
          </div>
          <p className="md:max-w-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            Interiors and exteriors across Burlington and Oakville. Every project
            finished the same way — perfectly.
          </p>
        </div>

        {/* Asymmetric photo grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* First photo — tall */}
          <div
            className="md:col-span-2 relative rounded-3xl overflow-hidden ring-1"
            style={{ aspectRatio: "16/9" }}
          >
            <Image
              src={PHOTOS[0].url}
              alt={PHOTOS[0].alt}
              fill
              className="object-cover hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
              priority
              sizes="(max-width: 768px) 100vw, 66vw"
            />
          </div>

          <div className="flex flex-col gap-4">
            {/* Second photo */}
            <div
              className="relative rounded-3xl overflow-hidden ring-1 flex-1"
              style={{ minHeight: "200px" }}
            >
              <Image
                src={PHOTOS[1].url}
                alt={PHOTOS[1].alt}
                fill
                className="object-cover hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>

            {/* Text card */}
            <div
              className="p-6 rounded-3xl"
              style={{ background: "var(--ink)" }}
            >
              <p
                className="font-[family-name:var(--font-source-serif)] text-xl italic leading-snug"
                style={{ color: "var(--cream)" }}
              >
                &ldquo;Their work is
                <br />
                perfection.&rdquo;
              </p>
              <p className="text-xs mt-3 uppercase tracking-widest font-medium" style={{ color: "oklch(0.65 0.10 65)" }}>
                Katelyn I. — Burlington
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
