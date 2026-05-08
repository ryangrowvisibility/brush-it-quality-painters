import type { Metadata } from "next";
import { Source_Serif_4, DM_Sans } from "next/font/google";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Brush It Quality Painters | Burlington & Oakville | Joel & Nico",
  description:
    "Brush It Quality Painters — Joel and Nico have been the trusted painting team in Burlington, Oakville, and surrounding communities since 2013. Interior and exterior residential painting with flawless finishes, zero mess, and perfect clean lines. 5-star rated across 14 Google reviews.",
  openGraph: {
    title: "Brush It Quality Painters | Burlington & Oakville",
    description:
      "Burlington's most trusted painters since 2013. Joel and Nico deliver flawless interiors and exteriors — clean lines, zero mess, on time. Call 905-638-4997.",
    images: [
      "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEvy0X7rRuL9OopQUBsel36wVjrIMcn3jvz1RbTaTbSVrg-sndXPQnlVXM3vQzLF0Gh7X-7bJVVVQc-w8v3N__EXEVAanSMXfQlLrGRbXy7lkhTO_2iRqfGjPwgAWqSjCRcZ2Pryaa-WSXq=w800-h600-k-no",
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${dmSans.variable} antialiased`}
    >
      <body style={{ background: "var(--cream)", color: "var(--ink)" }}>
        {children}
      </body>
    </html>
  );
}
