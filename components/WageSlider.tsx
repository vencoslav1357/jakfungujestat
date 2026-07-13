"use client";

import React from "react";
import styles from "./WageSlider.module.css";

interface WageSliderProps {
  grossWage: number;
  setGrossWage: (value: number) => void;
  childCount: number;
  setChildCount: (value: number) => void;
}

export default function WageSlider({
  grossWage,
  setGrossWage,
  childCount,
  setChildCount,
}: WageSliderProps) {
  // Quick presets for wages in Czech Republic (2025/2026 approx)
  const presets = [
    { label: "Minimální mzda", value: 18900 },
    { label: "Průměrná mzda", value: 46500 },
    { label: "1.5x Průměr", value: 70000 },
    { label: "Vyšší příjem", value: 120000 },
  ];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setGrossWage(Number(e.target.value));
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = Number(e.target.value.replace(/[^0-9]/g, ""));
    if (val > 1000000) val = 1000000; // Limit at 1M monthly
    setGrossWage(val);
  };

  return (
    <div className={`glass-panel ${styles.panel}`}>
      <div className={styles.sectionHeader}>
        <h2>Zadejte své údaje</h2>
        <p>Upravte posuvník nebo vepište svou hrubou měsíční mzdu.</p>
      </div>

      <div className={styles.wageInputContainer}>
        <div className={styles.inputWrapper}>
          <input
            id="wage-numeric-input"
            type="text"
            className="text-input"
            value={grossWage.toLocaleString("cs-CZ")}
            onChange={handleTextChange}
            aria-label="Hrubá měsíční mzda v Kč"
          />
          <span className={styles.currencySuffix}>Kč / měsíc</span>
        </div>
      </div>

      <div className={styles.sliderContainer}>
        <input
          id="wage-range-slider"
          type="range"
          min="15000"
          max="250000"
          step="500"
          value={grossWage > 250000 ? 250000 : grossWage < 15000 ? 15000 : grossWage}
          onChange={handleSliderChange}
          className="range-slider"
          aria-label="Posuvník hrubé mzdy"
        />
        <div className={styles.sliderLabels}>
          <span>15 000 Kč</span>
          <span>130 000 Kč</span>
          <span>250 000 Kč+</span>
        </div>
      </div>

      <div className={styles.presets}>
        {presets.map((preset) => (
          <button
            key={preset.value}
            type="button"
            className={`${styles.presetBtn} ${
              grossWage === preset.value ? styles.presetBtnActive : ""
            }`}
            onClick={() => setGrossWage(preset.value)}
          >
            {preset.label} ({preset.value.toLocaleString("cs-CZ")} Kč)
          </button>
        ))}
      </div>

      <div className={styles.childrenContainer}>
        <span className={styles.childrenLabel}>
          👨‍👩‍👧‍👦 Uplatňuji daňové zvýhodnění na děti:
        </span>
        <div className={styles.childrenButtons}>
          {[0, 1, 2, 3].map((count) => (
            <button
              key={count}
              type="button"
              id={`child-count-btn-${count}`}
              className={`${styles.childBtn} ${
                childCount === count ? styles.childBtnActive : ""
              }`}
              onClick={() => setChildCount(count)}
            >
              {count === 3 ? "3 a více" : count}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
