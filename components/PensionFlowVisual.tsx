"use client";

import React, { useMemo, useState } from "react";
import styles from "./PensionFlowVisual.module.css";

type Props = { colorVar?: string };

// Level of pension sustainability relative to a ~4:1 worker/pensioner baseline.
function pensionLevel(ratio: number) {
  return Math.max(20, Math.min(100, Math.round((ratio / 4) * 100)));
}

function levelColor(level: number) {
  if (level >= 80) return "#10b981";
  if (level >= 55) return "#f59e0b";
  return "#ef4444";
}

export default function PensionFlowVisual({ colorVar = "--primary" }: Props) {
  const [ratio, setRatio] = useState(3.4);

  const workers = Math.max(1, Math.round(ratio));
  const level = pensionLevel(ratio);
  const color = levelColor(level);
  const ratioText = ratio.toFixed(1).replace(".", ",");

  // Flowing coins into the pot — more workers, denser stream.
  const inflow = useMemo(
    () => Array.from({ length: Math.max(3, workers + 2) }),
    [workers]
  );
  // Payout to the pensioner scales with the pension level.
  const outflow = useMemo(
    () => Array.from({ length: Math.max(2, Math.round(level / 20)) }),
    [level]
  );

  return (
    <div
      className={`glass-panel ${styles.panel}`}
      style={{ ["--accent-topic" as string]: `var(${colorVar})` }}
    >
      <div className={styles.header}>
        <h3>🤝 Průběžný důchod: štafeta mezi generacemi</h3>
        <p>
          Peníze na dnešní důchody se hned vyplácejí z odvodů dnešních pracujících.
          Posuň jezdcem počet pracujících na jednoho důchodce a sleduj, co dělá
          stárnutí populace s výší důchodů.
        </p>
      </div>

      <div className={styles.stage}>
        <div className={styles.node}>
          <div className={styles.workers} aria-hidden="true">
            {Array.from({ length: workers }).map((_, i) => (
              <span key={i} className={styles.worker}>🧑‍🏭</span>
            ))}
          </div>
          <span className={styles.nodeLabel}>Pracující</span>
          <span className={styles.nodeSub}>odvádějí pojistné</span>
        </div>

        <div className={styles.flow} aria-hidden="true">
          {inflow.map((_, i) => (
            <span
              key={i}
              className={styles.coin}
              style={{ animationDelay: `${(i / inflow.length) * 1.6}s` }}
            >
              🪙
            </span>
          ))}
        </div>

        <div className={styles.node}>
          <span className={styles.pot} style={{ color }}>🏦</span>
          <span className={styles.nodeLabel}>Státní kasa</span>
          <span className={styles.nodeSub}>rozdělí ihned dál</span>
        </div>

        <div className={styles.flow} aria-hidden="true">
          {outflow.map((_, i) => (
            <span
              key={i}
              className={styles.coin}
              style={{ animationDelay: `${(i / outflow.length) * 1.6}s` }}
            >
              🪙
            </span>
          ))}
        </div>

        <div className={styles.node}>
          <span className={styles.pensioner}>👵</span>
          <span className={styles.nodeLabel}>Důchodce</span>
          <span className={styles.nodeSub}>dostává důchod</span>
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.sliderGroup}>
          <div className={styles.sliderHead}>
            <span>Pracujících na 1 důchodce</span>
            <strong>{ratioText} : 1</strong>
          </div>
          <input
            type="range"
            className="range-slider"
            min={1.5}
            max={4}
            step={0.1}
            value={ratio}
            onChange={(e) => setRatio(Number(e.target.value))}
            aria-label="Počet pracujících na jednoho důchodce"
          />
          <div className={styles.scaleHint}>
            <span>1,5 (stárnoucí populace)</span>
            <span>4,0 (mladá populace)</span>
          </div>
        </div>

        <div className={styles.gauge}>
          <span className={styles.gaugeLabel}>Udržitelnost výše důchodu</span>
          <span className={styles.gaugeValue} style={{ color }}>{level} %</span>
          <div className={styles.gaugeTrack}>
            <div
              className={styles.gaugeFill}
              style={{ width: `${level}%`, background: color }}
            />
          </div>
        </div>
      </div>

      <p className={styles.note}>
        Zjednodušený model mezigenerační solidarity, ne fiskální predikce. V ČR dnes
        připadají na jednoho důchodce zhruba 3 pracující a poměr dál klesá — proto se
        řeší věk odchodu do důchodu i výše odvodů.
      </p>
    </div>
  );
}
