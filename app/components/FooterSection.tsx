export default function FooterSection() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-10 px-6 border-t" style={{ borderColor: "oklch(0.85 0.015 80)" }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p
            className="font-[family-name:var(--font-source-serif)] text-lg font-semibold italic"
            style={{ color: "var(--ink)" }}
          >
            Brush It Quality Painters
          </p>
          <p className="text-sm mt-0.5" style={{ color: "var(--ink-muted)" }}>
            Burlington &amp; Oakville — Interior &amp; Exterior Painting Since 2013
          </p>
        </div>

        <nav className="flex flex-wrap gap-6" aria-label="Footer navigation">
          {[
            { label: "Services", href: "#services" },
            { label: "Work", href: "#work" },
            { label: "About", href: "#about" },
            { label: "FAQ", href: "#faq" },
            { label: "Contact", href: "#contact" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm transition-opacity duration-200 hover:opacity-60"
              style={{ color: "var(--ink-muted)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="text-right">
          <a
            href="tel:9056384997"
            className="font-semibold hover:opacity-70 transition-opacity duration-200 block mb-1"
            style={{ color: "var(--ink)" }}
          >
            905-638-4997
          </a>
          <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
            &copy; {year} Brush It Quality Painters
          </p>
        </div>
      </div>
    </footer>
  );
}
