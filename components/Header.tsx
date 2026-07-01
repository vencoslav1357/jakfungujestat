"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>🇨🇿</span>
          <span className={styles.logoText}>
            jakfunguje<span className="gradient-text">stat.cz</span>
          </span>
        </Link>
        
        <nav className={styles.nav}>
          <a href="#vzdelani" className={styles.navLink}>Témata</a>
          <a href="#simulator" className={styles.navLink}>Rozpočtová hra</a>
          <a href="#kalkulacka" className={styles.navLink}>Kalkulačka odvodů</a>
          <a href="#faq" className={styles.navLink}>Časté dotazy</a>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
