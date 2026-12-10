import type { Metadata } from "next";
import { getContent } from "@/lib/content/store";
import { metadataFor } from "@/lib/content/schema";
import { Caveat, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";

/**
 * ONE FAMILY, BOTH ROLES
 * Manrope replaces the Playfair Display / Inter pair. It carries the whole
 * site — headings and body — so the page's hierarchy is now built on size and
 * weight alone rather than on a serif/sans contrast.
 *
 * It is loaded ONCE and pointed at both --font-display and --font-sans in
 * globals.css. The two tokens are kept apart even though they resolve to the
 * same family: every heading in the codebase asks for font-display and every
 * paragraph for font-sans, so putting a second face back is a one-line change
 * here instead of a sweep through forty components.
 *
 * Variable 200-800. The heaviest thing on the site is font-extrabold (800),
 * so nothing has to be synthesised — and nothing uses italics, which Manrope
 * does not ship.
 */
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

/**
 * THE SECOND FACE, AND IT EARNS ITS REQUEST IN ONE PLACE.
 *
 * Section 03's mockup annotates the pantry rail in handwriting — "We prepare"
 * at the top of the route and "We deliver" at the bottom. Manrope cannot do
 * that; it does not even ship italics (see above), so the nearest thing in the
 * one-family setup would have been small caps pretending to be a margin note.
 *
 * FOUR WORDS ON ONE SECTION IS THE WHOLE USAGE. That is deliberately narrow,
 * and it is the reason this is acceptable at all: the marks are the only two
 * places on the site where a human hand is meant to be visible, and a
 * handwriting face is the entire point of them. If a third use ever appears,
 * that is the moment to ask whether the face is doing work or decorating.
 *
 * Latin subset only, self-hosted by next/font like Manrope — no request
 * leaves for Google at runtime. `display: swap` means the marks render in the
 * fallback first; they are aria-hidden decoration sitting in empty cream, so
 * the reflow lands on nothing.
 */
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

/**
 * THE HOME PAGE'S METADATA LIVES HERE, and always has — app/(site)/page.tsx
 * declares none of its own and inherits this. So this is the row the SEO panel
 * labels "/" rather than a separate site-wide default.
 *
 * `generateMetadata` rather than a constant: a constant is evaluated once when
 * the module loads and cannot read content that arrives per request.
 *
 * IT IS ALSO THE FALLBACK FOR ANYTHING WITHOUT ITS OWN — the 404, and /admin
 * before its own layout overrides it. Both are better off inheriting a real
 * title than a placeholder.
 */
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  return metadataFor(seo, "/");
}

/**
 * THE ROOT LAYOUT IS NOW ONLY THE DOCUMENT.
 *
 * It used to render the skip link, the Header, <main> and the Footer, which was
 * right while every route under app/ was a page of the public site. /admin is
 * not: a panel wearing the site's sticky scroll-spy header and its 630-line
 * footer would be absurd, and there is no way for a Server Component layout to
 * ask which route is below it.
 *
 * So the chrome moved down one level into app/(site)/layout.tsx and this keeps
 * what genuinely belongs to every route in the application — <html>, <body>,
 * the two font variables and globals.css. A route group's parentheses are not
 * part of the URL, so /menu is still /menu and nothing about the public site's
 * addresses changed when its files moved.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${caveat.variable}`}>
      <body>
        {children}
        <Script src="https://app.isuite.ai/api/public/webchat/dc6ebc3025f0cda8/embed.js" strategy="afterInteractive" />
        {/* WhatsApp floating button — sits above the chat widget in the bottom-right corner */}
        <a
          href="https://wa.me/918838114789"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          style={{
            position: "fixed",
            bottom: "90px",
            right: "20px",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "52px",
            height: "52px",
            borderRadius: "50%",
            backgroundColor: "#25D366",
            boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
          }}
        >
          <svg viewBox="0 0 32 32" width="28" height="28" fill="white" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.655 4.83 1.797 6.854L2 30l7.348-1.775A13.93 13.93 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6a11.56 11.56 0 01-5.9-1.616l-.422-.252-4.36 1.053 1.084-4.247-.276-.437A11.56 11.56 0 014.4 16C4.4 9.59 9.59 4.4 16 4.4S27.6 9.59 27.6 16 22.41 27.6 16 27.6zm6.34-8.634c-.347-.174-2.055-1.013-2.374-1.129-.318-.116-.55-.174-.781.174-.232.347-.896 1.129-1.099 1.36-.202.232-.405.26-.752.087-.347-.174-1.464-.54-2.788-1.72-1.03-.92-1.726-2.055-1.928-2.402-.202-.347-.022-.535.152-.708.156-.156.347-.405.521-.608.174-.202.232-.347.347-.578.116-.232.058-.434-.029-.608-.087-.174-.781-1.882-1.07-2.577-.282-.676-.568-.585-.781-.595l-.666-.012c-.232 0-.608.087-.926.434-.318.347-1.215 1.187-1.215 2.894s1.244 3.356 1.418 3.588c.174.232 2.448 3.737 5.933 5.24.83.358 1.477.572 1.982.732.832.265 1.59.228 2.188.138.668-.1 2.055-.84 2.345-1.652.29-.812.29-1.508.202-1.652-.086-.145-.318-.232-.666-.406z"/>
          </svg>
        </a>
      </body>
    </html>
  );
}
