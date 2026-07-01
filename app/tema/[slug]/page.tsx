import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdBanner from "@/components/AdBanner";
import InflationSimulator from "@/components/InflationSimulator";
import CompoundInterestVisual from "@/components/CompoundInterestVisual";
import DHondtVisual from "@/components/DHondtVisual";
import PensionFlowVisual from "@/components/PensionFlowVisual";
import TaxFlowVisual from "@/components/TaxFlowVisual";
import Reveal from "@/components/Reveal";
import { educationalCategories } from "@/lib/educationalData";
import styles from "./page.module.css";

// Maps a topic slug to its flagship interactive visual (rendered after the article).
function TopicVisual({ slug, colorVar }: { slug: string; colorVar: string }) {
  switch (slug) {
    case "inflace":
      return <InflationSimulator />;
    case "bankovnictvi":
    case "investovani-stari":
      return <CompoundInterestVisual colorVar={colorVar} />;
    case "jak-funguje-parlament":
      return <DHondtVisual colorVar={colorVar} />;
    case "duchodovy-system":
      return <PensionFlowVisual colorVar={colorVar} />;
    case "prime-vs-neprime-dane":
      return <TaxFlowVisual colorVar={colorVar} />;
    default:
      return null;
  }
}

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Helper to find topic and its parent category
function getTopicAndCategory(slug: string) {
  for (const category of educationalCategories) {
    const topic = category.topics.find((t) => t.id === slug);
    if (topic) {
      return { topic, category };
    }
  }
  return null;
}

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getTopicAndCategory(slug);

  if (!data) {
    return {
      title: "Téma nenalezeno | jakfungujestat.cz",
    };
  }

  return {
    title: `${data.topic.title} | jakfungujestat.cz`,
    description: data.topic.shortDescription,
    keywords: data.topic.seoKeywords,
    openGraph: {
      title: data.topic.title,
      description: data.topic.shortDescription,
    },
  };
}

// Pre-render all educational topics at build-time
export async function generateStaticParams() {
  const paths: { slug: string }[] = [];
  for (const category of educationalCategories) {
    for (const topic of category.topics) {
      paths.push({ slug: topic.id });
    }
  }
  return paths;
}

export default async function TopicPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getTopicAndCategory(slug);

  if (!data) {
    notFound();
  }

  const { topic, category } = data;

  return (
    <>
      <Header />
      
      <main className={`container ${styles.page}`}>
        <div className={styles.contentWrapper}>
          <Link href="/#vzdelani" className={styles.backBtn}>
            &larr; Zpět na rozcestník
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
              {category.icon} {category.title}
            </span>
            <h1>
              {topic.icon} {topic.title}
            </h1>
          </header>

          {/* Render generated concept illustration if it's the inflation topic */}
          {slug === "inflace" && (
            <div style={{ margin: "24px 0 32px 0", borderRadius: "var(--radius-md)", overflow: "hidden", border: "1px solid var(--card-border)" }}>
              <Image
                src="/images/inflation_concept.jpg"
                alt="Konceptuální ilustrace inflace"
                width={800}
                height={450}
                sizes="(max-width: 800px) 100vw, 800px"
                style={{ width: "100%", height: "auto" }}
                priority
              />
            </div>
          )}

          <article className={styles.article}>
            {topic.content.map((section, secIdx) => (
              <Reveal key={secIdx} className={styles.section}>
                <h2>{section.sectionTitle}</h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}

                {/* Render bullet points if available in this section */}
                {section.bulletsHeader && section.bullets && (
                  <div className={styles.bulletsContainer}>
                    <h3>{section.bulletsHeader}</h3>
                    <ul className={styles.bulletsList}>
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </Reveal>
            ))}
          </article>

          {/* Render the topic's flagship interactive visual */}
          <TopicVisual slug={slug} colorVar={category.colorVar} />

          {/* Inline Native Ad after finishing the article */}
          <div style={{ margin: "40px 0" }}>
            <AdBanner format="native" label="Chceš si otestovat nově nabité znalosti v rozpočtové hře?" />
          </div>

          <div className={styles.actionFooter}>
            <h4>Vyzkoušel/a jsi už naše interaktivní nástroje?</h4>
            <div className={styles.btnGroup}>
              <Link href="/#kalkulacka" className="btn btn-secondary">
                💰 Daňová kalkulačka
              </Link>
              <Link href="/#simulator" className="btn btn-primary">
                🇨🇿 Rozpočtový simulátor
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
