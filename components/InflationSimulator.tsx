"use client";

import React, { useState } from "react";
import styles from "./InflationSimulator.module.css";

// Historical price index data (2000 = base 1.0)
interface YearlyData {
  year: number;
  index: number; // cumulative multiplier
  breadPrice: number;
  milkPrice: number;
  petrolPrice: number;
  eggPrice: number;
}

const yearlyStats: Record<number, YearlyData> = {
  2000: { year: 2000, index: 1.00, breadPrice: 12, milkPrice: 11, petrolPrice: 22, eggPrice: 18 },
  2001: { year: 2001, index: 1.05, breadPrice: 13, milkPrice: 12, petrolPrice: 23, eggPrice: 19 },
  2002: { year: 2002, index: 1.07, breadPrice: 13, milkPrice: 12, petrolPrice: 22, eggPrice: 20 },
  2003: { year: 2003, index: 1.07, breadPrice: 13, milkPrice: 12, petrolPrice: 23, eggPrice: 19 },
  2004: { year: 2004, index: 1.10, breadPrice: 14, milkPrice: 13, petrolPrice: 25, eggPrice: 21 },
  2005: { year: 2005, index: 1.12, breadPrice: 15, milkPrice: 13, petrolPrice: 26, eggPrice: 22 },
  2006: { year: 2006, index: 1.15, breadPrice: 16, milkPrice: 14, petrolPrice: 27, eggPrice: 23 },
  2007: { year: 2007, index: 1.18, breadPrice: 18, milkPrice: 14, petrolPrice: 29, eggPrice: 24 },
  2008: { year: 2008, index: 1.25, breadPrice: 22, milkPrice: 16, petrolPrice: 31, eggPrice: 26 },
  2009: { year: 2009, index: 1.26, breadPrice: 21, milkPrice: 15, petrolPrice: 28, eggPrice: 25 },
  2010: { year: 2010, index: 1.28, breadPrice: 22, milkPrice: 16, petrolPrice: 31, eggPrice: 26 },
  2011: { year: 2011, index: 1.30, breadPrice: 23, milkPrice: 16, petrolPrice: 34, eggPrice: 27 },
  2012: { year: 2012, index: 1.34, breadPrice: 25, milkPrice: 17, petrolPrice: 36, eggPrice: 30 },
  2013: { year: 2013, index: 1.36, breadPrice: 26, milkPrice: 18, petrolPrice: 36, eggPrice: 32 },
  2014: { year: 2014, index: 1.36, breadPrice: 25, milkPrice: 18, petrolPrice: 35, eggPrice: 30 },
  2015: { year: 2015, index: 1.37, breadPrice: 25, milkPrice: 18, petrolPrice: 31, eggPrice: 29 },
  2016: { year: 2016, index: 1.38, breadPrice: 25, milkPrice: 19, petrolPrice: 29, eggPrice: 28 },
  2017: { year: 2017, index: 1.41, breadPrice: 27, milkPrice: 20, petrolPrice: 31, eggPrice: 30 },
  2018: { year: 2018, index: 1.44, breadPrice: 28, milkPrice: 21, petrolPrice: 32, eggPrice: 32 },
  2019: { year: 2019, index: 1.48, breadPrice: 30, milkPrice: 22, petrolPrice: 32, eggPrice: 33 },
  2020: { year: 2020, index: 1.53, breadPrice: 31, milkPrice: 22, petrolPrice: 28, eggPrice: 34 },
  2021: { year: 2021, index: 1.59, breadPrice: 33, milkPrice: 23, petrolPrice: 33, eggPrice: 35 },
  2022: { year: 2022, index: 1.83, breadPrice: 41, milkPrice: 25, petrolPrice: 42, eggPrice: 42 },
  2023: { year: 2023, index: 2.03, breadPrice: 45, milkPrice: 27, petrolPrice: 40, eggPrice: 52 },
  2024: { year: 2024, index: 2.08, breadPrice: 44, milkPrice: 26, petrolPrice: 38, eggPrice: 49 },
  2025: { year: 2025, index: 2.13, breadPrice: 45, milkPrice: 26, petrolPrice: 39, eggPrice: 49 },
  2026: { year: 2026, index: 2.18, breadPrice: 46, milkPrice: 27, petrolPrice: 40, eggPrice: 50 }
};

export default function InflationSimulator() {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const data = yearlyStats[selectedYear];

  // Base purchasing power calculation
  const baseValue = 1000;
  const currentPurchasingPower = Math.round(baseValue / data.index);
  const totalInflationPercent = Math.round((data.index - 1.0) * 100);

  // Determine how many items fit in the cart relative to year 2000
  // Max items = 16 (in year 2000), Min items = 4 (in year 2026)
  const itemsScale = 1.0 / data.index; 
  
  const originalFoodItems = [
    { emoji: "🍞", label: "Chléb" },
    { emoji: "🥛", label: "Mléko" },
    { emoji: "⛽", label: "Benzín" },
    { emoji: "🥚", label: "Vejce" },
    { emoji: "🍎", label: "Jablka" },
    { emoji: "🧀", label: "Sýr" },
    { emoji: "🍗", label: "Maso" },
    { emoji: "🍺", label: "Pivo" },
    { emoji: "🍞", label: "Chléb" },
    { emoji: "🥛", label: "Mléko" },
    { emoji: "⛽", label: "Benzín" },
    { emoji: "🥚", label: "Vejce" },
    { emoji: "🍎", label: "Jablka" },
    { emoji: "🧀", label: "Sýr" },
    { emoji: "🍗", label: "Maso" },
    { emoji: "🍺", label: "Pivo" }
  ];

  // Map items and calculate active ones based on index
  const visibleItemsCount = Math.max(4, Math.round(originalFoodItems.length * itemsScale));

  const formatCZK = (val: number) => {
    return Math.round(val) + " Kč";
  };

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h3>🎛️ Interaktivní laboratoř: Kupní síla tisícikoruny</h3>
        <p>Posouvej jezdec v čase a sleduj, jak inflace v ČR za posledních 26 let postupně vyprazdňovala náš nákupní košík.</p>
      </div>

      <div className={styles.simulatorLayout}>
        {/* Controls and Stats */}
        <div className={styles.controls}>
          <div className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <span className={styles.sliderLabel}>Vyber rok:</span>
              <span className={styles.sliderYear}>{selectedYear}</span>
            </div>
            <input
              type="range"
              min="2000"
              max="2026"
              step="1"
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="range-slider"
              aria-label="Nastavení roku"
            />
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <span className={styles.statLabel}>Reálná hodnota 1 000 Kč</span>
              <span className={styles.statValue} style={{ color: "var(--primary)" }}>
                {currentPurchasingPower} Kč
              </span>
              <span className={styles.statSub}>v hodnotě k roku 2000</span>
            </div>

            <div className={styles.statCard}>
              <span className={styles.statLabel}>Kumulativní inflace</span>
              <span className={styles.statValue} style={{ color: "#f43f5e" }}>
                +{totalInflationPercent} %
              </span>
              <span className={styles.statSub}>od roku 2000</span>
            </div>
          </div>
        </div>

        {/* Visual Shopping Cart */}
        <div className={styles.visualizer}>
          <div className={styles.cartContainer}>
            <div className={styles.itemsContainer}>
              {originalFoodItems.map((item, idx) => {
                const isVisible = idx < visibleItemsCount;
                return (
                  <span
                    key={idx}
                    className={styles.foodItem}
                    style={{
                      opacity: isVisible ? 1 : 0.08,
                      transform: isVisible ? "scale(1)" : "scale(0.8) translateY(10px)",
                    }}
                    title={item.label}
                  >
                    {item.emoji}
                  </span>
                );
              })}
            </div>
            <span className={styles.cartIcon}>🛒</span>
          </div>

          <div className={styles.cartStats}>
            <span className={styles.sliderLabel} style={{ fontSize: "0.85rem", borderBottom: "1px solid var(--card-border)", paddingBottom: "4px" }}>
              Průměrné maloobchodní ceny v ČR:
            </span>
            <div className={styles.itemPriceRow}>
              <span>🍞 Chléb (1 kg):</span>
              <strong>{formatCZK(data.breadPrice)}</strong>
            </div>
            <div className={styles.itemPriceRow}>
              <span>🥛 Mléko (1 litr):</span>
              <strong>{formatCZK(data.milkPrice)}</strong>
            </div>
            <div className={styles.itemPriceRow}>
              <span>🥚 Vejce (10 ks):</span>
              <strong>{formatCZK(data.eggPrice)}</strong>
            </div>
            <div className={styles.itemPriceRow}>
              <span>⛽ Benzín Natural 95 (1 litr):</span>
              <strong>{formatCZK(data.petrolPrice)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
