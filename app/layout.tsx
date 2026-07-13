import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jak funguje stát? | Kam jdou moje daně a odvody",
  description: "Interaktivní kalkulačka, která lidem srozumitelně vysvětlí rozdíly mezi hrubou, čistou a superhrubou mzdou a ukáže přesné rozdělení jejich daní do státního rozpočtu ČR.",
  keywords: ["státní rozpočet", "daně", "odvody", "kalkulačka mzdy", "kam jdou moje daně", "čistá mzda", "hrubá mzda", "superhrubá mzda", "výdaje státu", "česká republika"],
  authors: [{ name: "jakfungujestat.cz" }],
  openGraph: {
    title: "Jak funguje stát? | Kam jdou moje daně",
    description: "Spočítejte si své reálné odvody a zjistěte, kolik přesně přispíváte na důchody, zdravotnictví, školství či obranu.",
    type: "website",
    locale: "cs_CZ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${inter.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (!theme) {
                    theme = 'dark'; // Default theme is dark
                  }
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <SmoothScroll />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
