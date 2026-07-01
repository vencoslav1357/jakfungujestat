"use client";

import React, { useState } from "react";
import { formatCZK as czk } from "@/lib/format";
import styles from "./TaxFlowVisual.module.css";

type Props = { colorVar?: string };
type Mode = "dph" | "prijem";

export default function TaxFlowVisual({ colorVar = "--primary" }: Props) {
  const [mode, setMode] = useState<Mode>("dph");
  const [price, setPrice] = useState(1210);
  const [wage, setWage] = useState(40000);

  const accent = `var(${colorVar})`;

  let amount: number;
  let toState: number;
  let statePct: number;
  let keepLabel: string;
  let explainer: React.ReactNode;

  if (mode === "dph") {
    amount = price;
    const base = price / 1.21;
    toState = price - base;
    statePct = (toState / price) * 100;
    keepLabel = "Cena zboží";
    explainer = (
      <>
        Zaplatíš <strong>{czk(price)}</strong>. Ukrytých{" "}
        <strong style={{ color: accent }}>{czk(toState)}</strong> je DPH (21 %) —
        obchodník ji od tebe vybere a <em>nepřímo</em> odvede státu.
      </>
    );
  } else {
    amount = wage;
    toState = wage * 0.15;
    statePct = 15;
    keepLabel = "Zůstane tobě";
    explainer = (
      <>
        Z hrubé mzdy <strong>{czk(wage)}</strong> ti stát strhne{" "}
        <strong style={{ color: accent }}>{czk(toState)}</strong> daně z příjmu{" "}
        <em>přímo</em> — uvidíš to na výplatní pásce.
      </>
    );
  }

  const keep = amount - toState;

  return (
    <div
      className={`glass-panel ${styles.panel}`}
      style={{ ["--accent-topic" as string]: accent }}
    >
      <div className={styles.header}>
        <h3>🧾 Kudy tečou daně státu</h3>
        <p>
          Některé daně platíš přímo ze své kapsy, jiné jsou schované v ceně zboží.
          Přepni scénář a sleduj, kolik a jakou cestou putuje státu.
        </p>
      </div>

      <div className={styles.toggle} role="tablist" aria-label="Typ daně">
        <button
          role="tab"
          aria-selected={mode === "dph"}
          className={mode === "dph" ? styles.toggleActive : ""}
          onClick={() => setMode("dph")}
        >
          🛒 Nepřímá: DPH v nákupu
        </button>
        <button
          role="tab"
          aria-selected={mode === "prijem"}
          className={mode === "prijem" ? styles.toggleActive : ""}
          onClick={() => setMode("prijem")}
        >
          💼 Přímá: daň z příjmu
        </button>
      </div>

      <div className={styles.splitBar} aria-hidden="true">
        <div className={styles.keepPart} style={{ width: `${100 - statePct}%` }}>
          <span>{keepLabel}</span>
          <strong>{czk(keep)}</strong>
        </div>
        <div className={styles.statePart} style={{ width: `${statePct}%` }}>
          <span>Státu</span>
          <strong>{czk(toState)}</strong>
        </div>
      </div>

      <div className={styles.flowRow} aria-hidden="true">
        <span className={styles.origin}>{mode === "dph" ? "🛍️" : "💼"}</span>
        <div className={styles.pipe}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={styles.coin} style={{ animationDelay: `${i * 0.32}s` }}>
              🪙
            </span>
          ))}
        </div>
        <span className={styles.treasury}>🏛️</span>
      </div>

      <p className={styles.explainer}>{explainer}</p>

      <div className={styles.sliderGroup}>
        {mode === "dph" ? (
          <>
            <div className={styles.sliderHead}>
              <span>Cena nákupu</span>
              <strong>{czk(price)}</strong>
            </div>
            <input
              type="range"
              className="range-slider"
              min={100}
              max={5000}
              step={10}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              aria-label="Cena nákupu v korunách"
            />
          </>
        ) : (
          <>
            <div className={styles.sliderHead}>
              <span>Hrubá mzda</span>
              <strong>{czk(wage)}</strong>
            </div>
            <input
              type="range"
              className="range-slider"
              min={15000}
              max={120000}
              step={1000}
              value={wage}
              onChange={(e) => setWage(Number(e.target.value))}
              aria-label="Hrubá mzda v korunách"
            />
          </>
        )}
      </div>

      <p className={styles.note}>
        Ilustrační zjednodušení. DPH má základní sazbu 21 % a sníženou 12 %; u daně z příjmu
        se počítá se slevami na poplatníka a se sociálním a zdravotním pojištěním, které zde
        neuvádíme.
      </p>
    </div>
  );
}
