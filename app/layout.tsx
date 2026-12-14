import "./globals.css";
// rehype-katex renders with its own KaTeX copy; its stylesheet must match that copy or sub/superscripts lose their size.
// If this path stops resolving, npm has merged the two copies: go back to "katex/dist/katex.min.css".
import "../node_modules/rehype-katex/node_modules/katex/dist/katex.min.css";
import "highlight.js/styles/github-dark-dimmed.css";
import "./design/lantern.css"; // last: the shared Lantern skin
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import AppShell from "@/components/AppShell";
import { getOutline } from "@/lib/content";
import { THEME_SCRIPT } from "@/lib/theme-script";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "LLM Engineering 1 → 100 · Kushal Rana", template: "%s · LLM 1 → 100" },
  description:
    "Learn how large language models work and how they are built: every idea explained with the maths, a live simulation and hands-on labs.",
  authors: [{ name: "Kushal Rana", url: "https://kushalranaai.github.io/" }],
  creator: "Kushal Rana",
  publisher: "Kushal Rana",
  keywords: ["LLM", "large language models", "transformer", "attention", "pretraining", "fine-tuning", "RLHF", "LLM evaluation", "interview prep", "Kushal Rana"],
  openGraph: {
    type: "website",
    siteName: "LLM Engineering 1 → 100 by Kushal Rana",
    title: "LLM Engineering 1 → 100 - built by Kushal Rana",
    description: "Learn how large language models work and how they are built: maths, live simulations and labs.",
  },
  twitter: { card: "summary_large_image", site: "@KushalranaAI", creator: "@KushalranaAI" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f2e8" },
    { media: "(prefers-color-scheme: dark)", color: "#100f24" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script sets data-theme before React hydrates
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      {/* browser extensions add attributes to <body> before React loads */}
      <body suppressHydrationWarning>
        <AppShell topics={getOutline().reduce((a, m) => a + m.lessons.reduce((b, l) => b + l.topics.length, 0), 0)}>{children}</AppShell>
      </body>
    </html>
  );
}
