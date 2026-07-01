"use client";

import React, { useEffect, useRef } from "react";
import styles from "./BudgetDetails.module.css";
import { budgetCategories, BudgetCategory } from "../lib/budgetData";

interface BudgetDetailsProps {
  totalDeductions: number;
  activeCategoryId: string | null;
  setActiveCategoryId: (id: string | null) => void;
}

export default function BudgetDetails({
  totalDeductions,
  activeCategoryId,
  setActiveCategoryId,
}: BudgetDetailsProps) {
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const formatCZK = (val: number) => {
    return Math.round(val).toLocaleString("cs-CZ") + " Kč";
  };

  // Scroll the highlighted category into view when activated from the chart
  useEffect(() => {
    if (activeCategoryId && cardRefs.current[activeCategoryId]) {
      cardRefs.current[activeCategoryId]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [activeCategoryId]);

  return (
    <div className={styles.container}>
      <h3 className={styles.sectionTitle}>ℹ️ Podrobné vysvětlení kapitol</h3>
      <p className={styles.sectionSubtitle}>
        Rozklikněte jakoukoliv položku a zjistěte, na co konkrétně vaše peníze stát používá.
      </p>

      <div className={styles.cardsList}>
        {budgetCategories.map((category) => {
          const amount = totalDeductions * (category.percentage / 100);
          const annualAmount = amount * 12;
          const isOpen = activeCategoryId === category.id;

          return (
            <div
              key={category.id}
              ref={(el) => { cardRefs.current[category.id] = el; }}
              className={`${styles.card} ${isOpen ? styles.cardOpen : ""}`}
              style={{
                borderColor: isOpen ? `var(${category.colorVar})` : "var(--card-border)",
              }}
            >
              {/* Header clickable */}
              <button
                type="button"
                className={styles.cardHeader}
                onClick={() => setActiveCategoryId(isOpen ? null : category.id)}
                aria-expanded={isOpen}
              >
                <div className={styles.titleBlock}>
                  <span className={styles.icon}>{category.icon}</span>
                  <div className={styles.textLeft}>
                    <h4>{category.name}</h4>
                    <span className={styles.percentageText}>{category.percentage}% z odvodů</span>
                  </div>
                </div>

                <div className={styles.valueBlock}>
                  <span className={styles.monthlyValue}>{formatCZK(amount)}</span>
                  <span className={styles.monthlyLabel}>/ měsíc</span>
                </div>
              </button>

              {/* Collapsed content body */}
              <div
                className={`${styles.cardBody} ${isOpen ? styles.bodyExpanded : ""}`}
              >
                <div className={styles.divider} />
                <div className={styles.innerContent}>
                  <div className={styles.statsRow}>
                    <div className={styles.statBox}>
                      <span className={styles.statLabel}>Přispějete ročně:</span>
                      <span className={styles.statValue} style={{ color: `var(${category.colorVar})` }}>
                        {formatCZK(annualAmount)}
                      </span>
                    </div>
                    <div className={styles.statBox}>
                      <span className={styles.statLabel}>Podíl na celkových odvodech:</span>
                      <span className={styles.statValue}>{category.percentage} %</span>
                    </div>
                  </div>

                  <p className={styles.longDescription}>{category.longDescription}</p>

                  <div className={styles.examplesBlock}>
                    <h5>📌 Na co konkrétně jdou tyto peníze?</h5>
                    <ul>
                      {category.examples.map((example, idx) => (
                        <li key={idx}>{example}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.footerActions}>
                    <a
                      href={`/vysvetleni/${category.id}`}
                      className={styles.detailLink}
                      style={{ color: `var(${category.colorVar})` }}
                    >
                      Dozvědět se o této kapitole více (statistiky, vývoj v čase) &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
