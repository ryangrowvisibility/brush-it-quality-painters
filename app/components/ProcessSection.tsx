const STEPS = [
  {
    num: "1",
    title: "Initial Call",
    desc: "Contact Joel and Nico at 905-638-4997. Describe your project — rooms, surfaces, whether you have colours picked. They'll ask the right questions to understand scope before visiting.",
  },
  {
    num: "2",
    title: "In-Home Consultation",
    desc: "Joel or Nico visits your home to assess surfaces, check for any prep needs (filling, sanding, priming), discuss your colour choices, and ask about your lifestyle — furniture to protect, pets, timeline.",
  },
  {
    num: "3",
    title: "Written Estimate",
    desc: "You receive a detailed, itemized quote with no ambiguity. Labour, materials, number of coats, estimated timeline — everything is clear before you commit to anything.",
  },
  {
    num: "4",
    title: "Surface Preparation",
    desc: "This is where the work actually starts. Walls are cleaned, holes are filled and sanded, tape is applied to every edge, floors are protected, furniture is moved and covered. Prep is half the job — Joel and Nico don't skip it.",
  },
  {
    num: "5",
    title: "Precision Painting",
    desc: "Primer is applied where needed. Edges are cut perfectly by hand. Two full finish coats are rolled for even coverage and consistent sheen. No rushing to the next project — the job gets the time it needs.",
  },
  {
    num: "6",
    title: "Cleanup & Final Walk",
    desc: "Every surface is cleaned, all tape removed, furniture restored, and the space left exactly as you'd want it. Joel or Nico walks through with you to confirm the results match expectations before closing out.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px" style={{ background: "var(--bronze)" }} aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold" style={{ color: "var(--bronze)" }}>
                How It Works
              </span>
            </div>
            <h2
              className="font-[family-name:var(--font-source-serif)] font-bold leading-tight"
              style={{ fontSize: "clamp(2.2rem,5vw,4.5rem)", color: "var(--ink)" }}
            >
              From First Call
              <br />
              <em>to Flawless Finish.</em>
            </h2>
          </div>
          <p className="md:max-w-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            A repeatable, professional process that produces the same quality result
            on every project — first or fifteenth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((step) => (
            <div key={step.num} className="flex flex-col gap-4">
              {/* Number */}
              <div
                className="font-[family-name:var(--font-source-serif)] text-6xl font-bold leading-none"
                style={{ color: "oklch(0.88 0.018 80)" }}
                aria-hidden="true"
              >
                {step.num}
              </div>

              {/* Line separator */}
              <div className="w-8 h-0.5" style={{ background: "var(--bronze)" }} aria-hidden="true" />

              <h3
                className="font-[family-name:var(--font-source-serif)] text-xl font-bold"
                style={{ color: "var(--ink)" }}
              >
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
