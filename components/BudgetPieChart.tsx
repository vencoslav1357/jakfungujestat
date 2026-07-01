"use client";

import React, { useState } from "react";
import styles from "./BudgetPieChart.module.css";
import { budgetCategories, BudgetCategory } from "../lib/budgetData";

interface BudgetPieChartProps {
  totalDeductions: number;
  activeCategoryId: string | null;
  setActiveCategoryId: (id: string | null) => void;
}

export default function BudgetPieChart({
  totalDeductions,
  activeCategoryId,
  setActiveCategoryId,
}: BudgetPieChartProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Math variables for SVG circle
  const radius = 65;
  const circumference = 2 * Math.PI * radius; // ~408.4

  let accumulatedPercent = 0;

  const currentActiveId = hoveredId || activeCategoryId;
  const activeCategory = budgetCategories.find((c) => c.id === currentActiveId);

  const formatCZK = (val: number) => {
    return Math.round(val).toLocaleString("cs-CZ") + " Kč";
  };

  return (
    <div className={`glass-panel ${styles.panel}`}>
      <div className={styles.header}>
        <h2>Kam přesně jdou vaše odvody?</h2>
        <p>Kliknutím na část grafu nebo seznam níže zobrazíte podrobnosti.</p>
      </div>

      <div className={styles.chartWrapper}>
        <div className={styles.svgContainer}>
          <svg
            viewBox="0 0 180 180"
            className={styles.svg}
            aria-label="Donut graf rozdělení daní"
          >
            {/* Background ring */}
            <circle
              cx="90"
              cy="90"
              r={radius}
              className={styles.bgRing}
              strokeWidth="16"
              fill="none"
            />

            {/* Segment rings */}
            {budgetCategories.map((category) => {
              const share = category.percentage / 100;
              const strokeLength = share * circumference;
              const strokeOffset = circumference - (accumulatedPercent / 100) * circumference;
              
              // Accumulate for next iteration
              accumulatedPercent += category.percentage;

              const isHighlighted = currentActiveId === category.id;
              const isSelected = activeCategoryId === category.id;

              return (
                <circle
                  key={category.id}
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  className={`${styles.segment} ${
                    isHighlighted ? styles.segmentHighlighted : ""
                  } ${isSelected ? styles.segmentSelected : ""}`}
                  stroke={`var(${category.colorVar})`}
                  strokeWidth={isHighlighted ? "20" : "16"}
                  strokeDasharray={`${strokeLength} ${circumference}`}
                  strokeDashoffset={strokeOffset}
                  onClick={() => {
                    if (activeCategoryId === category.id) {
                      setActiveCategoryId(null); // Deselect
                    } else {
                      setActiveCategoryId(category.id);
                    }
                  }}
                  onMouseEnter={() => setHoveredId(category.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{ cursor: "pointer" }}
                />
              );
            })}
          </svg>

          {/* Center Info Text */}
          <div className={styles.centerInfo}>
            {activeCategory ? (
              <>
                <span className={styles.centerEmoji}>{activeCategory.icon}</span>
                <span className={styles.centerLabel}>{activeCategory.name}</span>
                <span className={styles.centerValue}>
                  {formatCZK(totalDeductions * (activeCategory.percentage / 100))}
                </span>
                <span className={styles.centerDetail}>měsíčně ({activeCategory.percentage} %)</span>
              </>
            ) : (
              <>
                <span className={styles.centerEmoji}>🇨🇿</span>
                <span className={styles.centerLabel}>Celkem odvedete</span>
                <span className={styles.centerValue}>{formatCZK(totalDeductions)}</span>
                <span className={styles.centerDetail}>státu každý měsíc</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mini Legend */}
      <div className={styles.legend}>
        {budgetCategories.map((category) => {
          const amount = totalDeductions * (category.percentage / 100);
          const isSelected = activeCategoryId === category.id;

          return (
            <button
              key={category.id}
              className={`${styles.legendItem} ${isSelected ? styles.legendItemActive : ""}`}
              onClick={() => {
                if (activeCategoryId === category.id) {
                  setActiveCategoryId(null);
                } else {
                  setActiveCategoryId(category.id);
                }
              }}
              onMouseEnter={() => setHoveredId(category.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <span
                className={styles.colorDot}
                style={{ backgroundColor: `var(${category.colorVar})` }}
              />
              <span className={styles.legendName}>{category.name}</span>
              <span className={styles.legendValue}>
                {formatCZK(amount)} ({category.percentage} %)
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
