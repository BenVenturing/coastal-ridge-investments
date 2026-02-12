import "./globals.css";
import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import Link from "next/link";
import { site } from "../content";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: site.name,
  description: "Premium coastal real estate investments in Indonesia."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-mist text-ink font-sans">
        <header className="sticky top-0 z-50 border-b border-ink/10 bg-mist/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-display">
              {site.name}
            </Link>
            <nav className="hidden items-center gap-6 text-sm uppercase tracking-[0.2em] text-slate md:flex">
              {site.nav.map((item) => (
                <Link key={item.label} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link
              href={site.primaryCta.href}
              className="rounded-full bg-ink px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-mist"
            >
              {site.primaryCta.label}
            </Link>
          </div>
        </header>

        <main>{children}</main>

        <footer className="border-t border-ink/10 bg-white/70">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-3">
            <div className="space-y-3">
              <p className="text-lg font-display text-ink">{site.name}</p>
              <p className="text-sm text-slate">
                Investor-ready coastal real estate platforms in Indonesia.
              </p>
            </div>
            <div className="space-y-3 text-sm uppercase tracking-[0.2em] text-slate">
              <p className="text-xs">Quick Links</p>
              <div className="flex flex-col gap-2">
                {site.nav.map((item) => (
                  <Link key={item.label} href={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="space-y-3 text-sm uppercase tracking-[0.2em] text-slate">
              <p className="text-xs">Social</p>
              <div className="flex flex-col gap-2">
                <span>LinkedIn</span>
                <span>Instagram</span>
                <span>WhatsApp</span>
              </div>
            </div>
          </div>
          <div className="border-t border-ink/10 py-6 text-center text-xs uppercase tracking-[0.3em] text-slate">
            Operated by PT Xavier Tiga Naga
          </div>
        </footer>

        <a
          href="https://wa.me/0000000000"
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-ocean text-sm font-semibold uppercase tracking-[0.15em] text-white shadow-lift"
          aria-label="Chat on WhatsApp"
        >
          WA
        </a>
      </body>
    </html>
  );
}
