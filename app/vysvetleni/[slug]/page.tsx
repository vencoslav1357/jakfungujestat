import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import AnimatedNumber from "@/components/AnimatedNumber";
import { budgetCategories } from "@/lib/budgetData";
import styles from "./page.module.css";

// Interface for page props in Next.js 16 (params are Promises)
interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = budgetCategories.find((c) => c.id === slug);

  if (!category) {
    return {
      title: "Stránka nenalezena | jakfungujestat.cz",
    };
  }

  return {
    title: `${category.name} | Kam jdou moje daně?`,
    description: `Podrobné vysvětlení a statistiky pro kapitolu rozpočtu: ${category.name} (${category.percentage}% z odvodů). Zjistěte, jak stát s těmito financemi hospodaří.`,
    openGraph: {
      title: `${category.name} | jakfungujestat.cz`,
      description: `Zjistěte, kolik ze svých odvodů přispíváte na kapitolu: ${category.name}.`,
    },
  };
}

// Pre-generate all static paths during build
export async function generateStaticParams() {
  return budgetCategories.map((category) => ({
    slug: category.id,
  }));
}

export default async function ExplanationPage({ params }: PageProps) {
  const { slug } = await params;
  const category = budgetCategories.find((c) => c.id === slug);

  if (!category) {
    notFound();
  }

  return (
    <>
      <Header />
      
      <main className={`container ${styles.page}`}>
        <div className={styles.contentWrapper}>
          <Link href="/#kalkulacka" className={styles.backBtn}>
            &larr; Zpět na kalkulačku
          </Link>

          <header className={styles.header}>
            <span
              className={styles.categoryBadge}
              style={{
                backgroundColor: `rgba(var(${category.colorVar}-raw, 16, 185, 129), 0.1)`,
                color: `var(${category.colorVar})`,
                border: `1px solid rgba(var(${category.colorVar}-raw, 16, 185, 129), 0.2)`,
              }}
            >
              {category.icon} Kapitola rozpočtu
            </span>
            <h1>{category.name}</h1>
          </header>

          <div className={styles.statsGrid}>
            <div className={`glass-panel ${styles.statCard}`}>
              <span className={styles.statLabel}>Poměrný podíl</span>
              <span className={styles.statValue} style={{ color: `var(${category.colorVar})` }}>
                <AnimatedNumber value={category.percentage} suffix=" %" />
              </span>
            </div>
            <div className={`glass-panel ${styles.statCard}`}>
              <span className={styles.statLabel}>Důležitost v rozpočtu</span>
              <span className={styles.statValue}>
                {category.percentage >= 15
                  ? "Kritická"
                  : category.percentage >= 8
                  ? "Vysoká"
                  : "Střední"}
              </span>
            </div>
          </div>

          <Reveal as="article" className={styles.article}>
            <h3>O co přesně se jedná?</h3>
            <p>{category.longDescription}</p>

            <p>
              Tato kapitola tvoří přibližně <strong>{category.percentage} %</strong> všech odvedených prostředků (které zahrnují jak samotné daně, tak sociální a zdravotní pojištění odváděné vámi i vaším zaměstnavatelem).
            </p>

            <h3>Proč na to stát přispívá?</h3>
            <p>
              Financování této oblasti je základním pilířem fungování moderního sociálního a právního státu. Zajišťuje
              stabilitu, bezpečnost a rovnou příležitost pro všechny obyvatele České republiky. Bez těchto veřejných
              financí by nebylo možné koordinovat služby na celostátní úrovni s garantovaným standardem.
            </p>

            <div className={styles.examplesBox}>
              <h4>Konkrétní příklady financovaných služeb a projektů:</h4>
              <ul>
                {category.examples.map((example, index) => (
                  <li key={index}>{example}</li>
                ))}
              </ul>
            </div>

            <h3>Jak to můžete ovlivnit?</h3>
            <p>
              Rozhodování o prioritách a výši finančních prostředků alokovaných do jednotlivých kapitol leží v rukou
              zvolených zástupců v Poslanecké sněmovně Parlamentu ČR, kteří každoročně schvalují zákon o státním rozpočtu.
              Struktura výdajů je tedy přímým výsledkem politických voleb a vládních priorit.
            </p>
          </Reveal>

          <div className={styles.actionFooter}>
            <Link href="/#kalkulacka" className="btn btn-primary">
              Spočítat můj přesný příspěvek &rarr;
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
