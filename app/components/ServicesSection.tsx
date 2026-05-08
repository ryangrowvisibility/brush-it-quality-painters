const SERVICES = [
  {
    title: "Interior Painting",
    desc: "Joel and Nico bring exceptional attention to detail to every interior space. Walls, ceilings, trim, doors — every surface gets meticulous prep and clean execution. No missed edges, no roller lap marks, no furniture left dusty. Clients consistently describe the results as perfection.",
    detail: "Includes surface prep, priming where needed, two full coats minimum, masking and floor protection, full cleanup.",
    tags: ["Living Rooms", "Bedrooms", "Kitchens", "Ceilings", "Trim"],
  },
  {
    title: "Exterior Painting",
    desc: "Burlington and Oakville homes trust Joel and Nico for exterior projects because they understand that the outside of your home is its first impression. Full prep — power washing, scraping, priming — before any paint is applied. Results that last through multiple Ontario winters.",
    detail: "Includes pressure washing, scraping, caulking, priming, two full coats, cleanup.",
    tags: ["Siding", "Trim", "Fascia", "Doors", "Garages"],
  },
  {
    title: "Accent Walls",
    desc: "An accent wall changes a room entirely when it's done with precision. Joel and Nico create dramatic focal points with zero bleed, perfectly straight edges, and consistent sheen. Whether it's a bold contrasting colour, a subtle tonal shift, or a decorative finish, the result reads as intentional.",
    detail: "Includes surface assessment, prep, masking, and two coats of featured colour.",
    tags: ["Feature Walls", "Colour Blocking", "Contrast Finishes"],
  },
  {
    title: "Trim & Millwork Painting",
    desc: "Baseboards, door casings, crown moulding, window frames — the details separate a house from a home. Joel and Nico approach millwork with a patience most painters skip. Clean painter's tape lines, smooth application on intricate profiles, and a finish that makes the whole room feel complete.",
    detail: "Works independently or as part of full-room repaints. Ask about trim-only refresh pricing.",
    tags: ["Baseboards", "Crown Moulding", "Door Casings", "Window Frames"],
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-28 px-6"
      style={{ background: "var(--cream-dark)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px" style={{ background: "var(--bronze)" }} aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold" style={{ color: "var(--bronze)" }}>
                What We Do
              </span>
            </div>
            <h2
              className="font-[family-name:var(--font-source-serif)] font-bold leading-tight"
              style={{ fontSize: "clamp(2.2rem,5vw,4.5rem)", color: "var(--ink)" }}
            >
              Every Service,
              <br />
              <em>Flawlessly Done.</em>
            </h2>
          </div>
          <p className="md:max-w-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            Interior painting, exterior painting, accent walls, trim work. Joel and
            Nico cover the full scope of residential painting for Burlington and Oakville.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SERVICES.map((svc, i) => (
            <div
              key={svc.title}
              className="p-2 rounded-3xl group"
              style={{ background: i % 2 === 0 ? "var(--cream)" : "oklch(0.90 0.020 75)" }}
            >
              <div
                className="p-8 rounded-[calc(1.5rem-0.5rem)] h-full flex flex-col gap-4"
                style={{
                  background: i % 2 === 0 ? "white" : "var(--cream)",
                  boxShadow: "inset 0 1px 1px rgba(255,255,255,0.7)",
                }}
              >
                <h3
                  className="font-[family-name:var(--font-source-serif)] text-2xl font-bold"
                  style={{ color: "var(--ink)" }}
                >
                  {svc.title}
                </h3>
                <p className="leading-relaxed flex-1" style={{ color: "var(--ink-muted)" }}>
                  {svc.desc}
                </p>
                <p className="text-sm italic" style={{ color: "var(--bronze)" }}>
                  {svc.detail}
                </p>
                <div className="flex flex-wrap gap-2 pt-2 border-t" style={{ borderColor: "oklch(0.88 0.015 80)" }}>
                  {svc.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-wider"
                      style={{ background: "oklch(0.92 0.018 80)", color: "var(--ink-muted)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
