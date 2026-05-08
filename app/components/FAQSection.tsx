"use client";
import { useState } from "react";

const FAQS = [
  {
    q: "Do you offer free estimates?",
    a: "Yes. Joel or Nico will visit your home in person to assess the project and provide a written, itemized estimate at no charge. We don't quote jobs over the phone — seeing the space in person is the only way to price it accurately.",
  },
  {
    q: "What areas do you serve?",
    a: "Brush It Quality Painters serves Burlington, Oakville, and surrounding areas. Call 905-638-4997 to confirm your location.",
  },
  {
    q: "How long does a typical interior project take?",
    a: "A single room typically takes one day. Whole-home interiors vary based on size and prep required — we'll give you an accurate timeline in the estimate. Joel and Nico are efficient but never rushed.",
  },
  {
    q: "Do you handle all the prep work?",
    a: "Yes — prep is included in every project. We fill holes, sand surfaces, tape all edges, protect floors and furniture, and prime where needed. Prep is half the job and we treat it that way.",
  },
  {
    q: "Can I provide my own paint?",
    a: "Yes. If you have a colour you've already purchased, we can work with it. We can also recommend brands and finishes based on the project type — certain sheens work better for kitchens and bathrooms, for example.",
  },
  {
    q: "Do you handle colour selection?",
    a: "Joel and Nico can advise on finishes and whether a colour will work as intended on your walls, but we recommend working with a paint retailer for formal colour consultation. We're experts at applying the colour perfectly once you've chosen it.",
  },
  {
    q: "Are you insured?",
    a: "Yes. Brush It Quality Painters carries liability insurance for all residential work. Documentation is available on request.",
  },
  {
    q: "What if I'm not satisfied with the result?",
    a: "We come back and make it right. This is not a policy we debate — it's a standard Joel and Nico have held since 2013. If the result isn't what was agreed, we fix it before closing out the job.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px" style={{ background: "var(--bronze)" }} aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-semibold" style={{ color: "var(--bronze)" }}>
              FAQ
            </span>
          </div>
          <h2
            className="font-[family-name:var(--font-source-serif)] font-bold leading-tight"
            style={{ fontSize: "clamp(2.2rem,5vw,4.5rem)", color: "var(--ink)" }}
          >
            Questions
            <br />
            <em>We Hear Often.</em>
          </h2>
        </div>

        <div>
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="border-b"
              style={{ borderColor: "oklch(0.85 0.015 80)" }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-start justify-between py-5 text-left gap-4 group"
                aria-expanded={open === i}
              >
                <span
                  className="font-[family-name:var(--font-source-serif)] text-lg font-semibold leading-snug group-hover:opacity-70 transition-opacity duration-200"
                  style={{ color: "var(--ink)" }}
                >
                  {faq.q}
                </span>
                <span
                  className="flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-200 mt-0.5"
                  style={
                    open === i
                      ? { background: "var(--bronze)", borderColor: "var(--bronze)" }
                      : { borderColor: "oklch(0.75 0.015 80)" }
                  }
                  aria-hidden="true"
                >
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    className={`transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}
                    stroke={open === i ? "white" : "var(--ink)"}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <path d="M5 1v8M1 5h8" />
                  </svg>
                </span>
              </button>
              {open === i && (
                <p
                  className="pb-6 leading-relaxed"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
