import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/alfa-slab-one/400.css";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "@fontsource/atkinson-hyperlegible/400-italic.css";
import "./globals.css";
import { themeCss, themeNames, defaultTheme } from "@/tokens/tokens";

export const metadata: Metadata = {
  title: { default: "Jessie Lacey — design systems for complicated places", template: "%s — Jessie Lacey" },
  description:
    "Jessie Lacey is a product designer who builds: design systems in code, a multi-portal university platform, and apps shipped to the App Store and Google Play.",
};

// Runs before paint so a returning visitor's theme doesn't flash.
const restoreTheme = `try{var t=localStorage.getItem("theme");if(${JSON.stringify(
  themeNames,
)}.indexOf(t)>-1)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme={defaultTheme} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <Link href="/" className="wordmark" aria-label="Jessie Lacey, home">
            JL
            <span className="wordmark-mark" aria-hidden="true" />
          </Link>
          <nav aria-label="Site">
            <Link href="/#work">Work</Link>
            <Link href="/resume/">Resume</Link>
            <Link href="/colophon/">How it’s built</Link>
            <a href="mailto:msjessiemeghan@gmail.com">Email</a>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <p>
            Designed and built by Jessie Lacey in Windham, Maine. Source on{" "}
            <a href="https://github.com/msjessiemeghan/portfolio">GitHub</a>.
          </p>
          <p>
            <a href="mailto:msjessiemeghan@gmail.com">msjessiemeghan@gmail.com</a>
            {"  /  "}
            <a href="https://linkedin.com/in/jessiemlacey">LinkedIn</a>
            {"  /  "}
            <a href="https://github.com/msjessiemeghan">GitHub</a>
          </p>
        </footer>
      </body>
    </html>
  );
}
