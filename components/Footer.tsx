import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.logo}>🇨🇿 jakfunguje<span className="gradient-text">stat.cz</span></span>
            <p className={styles.tagline}>
              Jednoduchý a přehledný průvodce českými veřejnými financemi, daněmi a státním rozpočtem.
            </p>
          </div>
          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <h4>Zdroje dat</h4>
              <a href="https://monitor.mfcr.cz" target="_blank" rel="noopener noreferrer">Monitor MFČR</a>
              <a href="https://www.czso.cz" target="_blank" rel="noopener noreferrer">Český statistický úřad</a>
              <a href="https://kamtecoumojedane.cz" target="_blank" rel="noopener noreferrer">Kam tečou moje daně</a>
            </div>
            <div className={styles.linkGroup}>
              <h4>O projektu</h4>
              <a href="#kalkulacka">Kalkulačka</a>
              <a href="#jak-to-funguje">Jak to funguje</a>
              <a href="#faq">Časté otázky</a>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>© {currentYear} jakfungujestat.cz. Vytvořeno jako vzdělávací open-source projekt.</p>
          <p className={styles.disclaimer}>
            Upozornění: Výpočty jsou orientační a vycházejí z průměrného poměrného rozdělení celkových veřejných výdajů ČR. Nejedná se o daňové poradenství.
          </p>
        </div>
      </div>
    </footer>
  );
}
