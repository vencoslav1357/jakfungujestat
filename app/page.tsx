import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EducationalHub from "@/components/EducationalHub";
import BudgetSimulator from "@/components/BudgetSimulator";
import TaxCalculator from "@/components/TaxCalculator";
import FaqList from "@/components/FaqList";
import AdBanner from "@/components/AdBanner";
import Reveal from "@/components/Reveal";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <Header />
      
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={`container ${styles.hero}`}>
          <div className={styles.heroOrbs} aria-hidden="true">
            <span className={`${styles.orb} ${styles.orb1}`} />
            <span className={`${styles.orb} ${styles.orb2}`} />
            <span className={`${styles.orb} ${styles.orb3}`} />
          </div>
          <div className={`${styles.badge} ${styles.heroReveal}`}>
            Průvodce občanskou a finanční gramotností
          </div>
          <h1 className={styles.heroReveal} style={{ animationDelay: "0.08s" }}>
            Jak funguje náš stát, <br />
            <span className={`gradient-text ${styles.heroGradient}`}>volby a společné peníze?</span>
          </h1>
          <p className={styles.heroReveal} style={{ animationDelay: "0.16s" }}>
            Vzdělávací portál pro studenty středních škol a gymnázií.
            Nauč se, jak se volí zástupci, jak fungují daně a jak se sestavuje státní rozpočet.
          </p>
        </section>

        {/* Primary Focus: Educational Category Hub */}
        <div className="container">
          <EducationalHub />
        </div>

        {/* Ad Placement A (Spacer) */}
        <div className="container" style={{ marginTop: "40px" }}>
          <AdBanner format="horizontal" label="Chceš vědět víc o osobních financích? Zjisti, jak na finanční nezávislost" />
        </div>

        {/* Interactive Challenge: Budget Simulator */}
        <section id="simulator" style={{ paddingTop: "64px", marginTop: "24px" }}>
          <div className="container">
            <Reveal className={styles.sectionHeader}>
              <h2>Hra: Simulátor státního rozpočtu</h2>
              <p className="text-muted">
                Vyzkoušej si na vlastní kůži sestavit rozpočet České republiky.
                Dokážeš ušetřit miliardy a zároveň udržet občany spokojené?
              </p>
            </Reveal>
            <Reveal delay={80}>
              <BudgetSimulator />
            </Reveal>
          </div>
        </section>

        {/* Secondary Tool: Personal Tax Calculator */}
        <section id="kalkulacka" style={{ paddingTop: "64px", marginTop: "48px" }}>
          <div className="container">
            <Reveal className={styles.sectionHeader}>
              <h2>Kam tečou moje daně? (Osobní kalkulačka)</h2>
              <p className="text-muted">
                Zadej svou hrubou mzdu z budoucí práce nebo brigády a podívej se na
                přesný rozpad odvodů na zdravotnictví, důchody či obranu.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <TaxCalculator />
            </Reveal>
          </div>
        </section>

        {/* Ad Placement B (Spacer) */}
        <div className="container" style={{ marginTop: "48px" }}>
          <AdBanner format="horizontal" label="Příprava na maturitu a VŠ? Zjisti, jak ti pomohou naši partneři" />
        </div>

        {/* FAQ Section */}
        <section id="faq" className={styles.faqSection} style={{ marginTop: "24px" }}>
          <div className="container">
            <Reveal className={styles.sectionHeader}>
              <h2>Často kladené otázky</h2>
              <p className="text-muted">
                Máš nejasnosti ohledně výplatní pásky, solidární daně či fungování státního rozpočtu? Zde najde odpověď každý student.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <FaqList />
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
