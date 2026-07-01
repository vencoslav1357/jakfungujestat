"use client";

import React from "react";
import styles from "./AdBanner.module.css";

interface AdBannerProps {
  format: "horizontal" | "native";
  label?: string;
}

export default function AdBanner({ format, label = "Partner webu / Inzerce" }: AdBannerProps) {
  return (
    <div className={styles.adContainer}>
      <span className={styles.adLabel}>— Reklama —</span>
      <div className={`${styles.adBox} ${styles[format]}`}>
        <h4 className={styles.adDemoTitle}>{label}</h4>
        <p className={styles.adPlaceholderText}>
          Tento prostor pomáhá financovat vývoj a bezplatný chod portálu pro studenty.
          Při nasazení se zde načte inzertní síť (AdSense / Sklik).
        </p>
      </div>
    </div>
  );
}
