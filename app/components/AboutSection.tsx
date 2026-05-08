export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-28 px-6"
      style={{ background: "var(--cream-dark)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Standards */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px" style={{ background: "var(--bronze)" }} aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold" style={{ color: "var(--bronze)" }}>
                Joel &amp; Nico
              </span>
            </div>
            <h2
              className="font-[family-name:var(--font-source-serif)] font-bold leading-tight mb-8"
              style={{ fontSize: "clamp(2rem,5vw,4rem)", color: "var(--ink)" }}
            >
              A Decade of
              <br />
              <em>Earning Repeat Business.</em>
            </h2>

            <div className="space-y-5 leading-relaxed" style={{ color: "var(--ink-muted)" }}>
              <p>
                Joel and Nico have been working together in Burlington and Oakville
                since 2013. That decade-plus partnership shows in how they move
                through a job — two professionals who don&apos;t need to explain
                to each other why the prep has to be right, why the edges have to
                be cut before you roll, why you don&apos;t leave until the client
                has walked through.
              </p>
              <p>
                Their client list reads like a Burlington neighbourhood address
                book. Bonnie D. has used them for painting projects since 2013 and
                still calls them for every new project. Katelyn I. describes their
                work as perfection and recommends them to everyone she knows.
                Sean C. was amazed at the precision and the clean lines. These
                aren&apos;t one-off jobs — they&apos;re relationships.
              </p>
              <p>
                That loyalty is the real signal. A satisfied client after one job
                is easy. A client who has used the same painters for over a decade
                means something was done right, every single time, with no
                exceptions. Joel and Nico&apos;s work has earned that.
              </p>
            </div>
          </div>

          {/* Right: Principles */}
          <div className="space-y-1">
            <h3
              className="font-[family-name:var(--font-source-serif)] text-xl font-bold mb-6"
              style={{ color: "var(--ink)" }}
            >
              How We Work
            </h3>
            {[
              {
                title: "We Prepare First",
                body: "The majority of painting failures — peeling, drips, poor coverage — trace back to prep that was skipped. Joel and Nico fill, sand, prime, mask, and protect before any finish paint is applied.",
              },
              {
                title: "We Price Honestly",
                body: "Your estimate is the price. No hidden extras added once work starts. If something unexpected arises mid-project, it is discussed before any additional work is done.",
              },
              {
                title: "We Work Clean",
                body: "Floors, furniture, and everything that isn't being painted is protected. The site is cleaned daily and restored completely at project end.",
              },
              {
                title: "We Deliver Precision",
                body: "Clean lines, consistent sheen, even coverage. These aren't aspirational — they're the minimum. Our clients describe our edges as 'perfect' because they are.",
              },
              {
                title: "We Follow Up",
                body: "If something isn't right, we come back and make it right. No pushback, no hesitation. This is part of why clients return for every project.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="py-5 border-b flex gap-5 group hover:pl-2 transition-all duration-200"
                style={{ borderColor: "oklch(0.85 0.015 80)" }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 group-hover:scale-150 transition-transform duration-200"
                  style={{ background: "var(--bronze)" }}
                  aria-hidden="true"
                />
                <div>
                  <h4 className="font-semibold mb-1" style={{ color: "var(--ink)" }}>
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
