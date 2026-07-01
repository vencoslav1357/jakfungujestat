"use client";

import React, { useEffect, useMemo, useState } from "react";
import styles from "./DHondtVisual.module.css";

type Props = { colorVar?: string };

const TOTAL_SEATS = 200;
const THRESHOLD = 0.05;

const PARTIES = [
  { id: "A", name: "Strana A", color: "#10b981" },
  { id: "B", name: "Strana B", color: "#0ea5e9" },
  { id: "C", name: "Strana C", color: "#f59e0b" },
  { id: "D", name: "Strana D", color: "#8b5cf6" },
];

// Fixed hemicycle geometry — computed once, only the colouring changes.
function buildHemicycle() {
  const cx = 330;
  const cy = 336;
  const rows = 10;
  const r0 = 120;
  const rMax = 320;
  const radii = Array.from(
    { length: rows },
    (_, i) => r0 + ((rMax - r0) * i) / (rows - 1)
  );
  const sumR = radii.reduce((a, b) => a + b, 0);
  const counts = radii.map((r) => Math.max(1, Math.round((TOTAL_SEATS * r) / sumR)));
  // Correct rounding drift so the seats sum to exactly TOTAL_SEATS.
  let drift = TOTAL_SEATS - counts.reduce((a, b) => a + b, 0);
  let idx = counts.length - 1;
  while (drift !== 0) {
    counts[idx] += drift > 0 ? 1 : -1;
    drift += drift > 0 ? -1 : 1;
    idx = (idx - 1 + counts.length) % counts.length;
  }

  const seats: { x: number; y: number; angle: number }[] = [];
  radii.forEach((r, row) => {
    const n = counts[row];
    for (let k = 0; k < n; k++) {
      const frac = n === 1 ? 0.5 : k / (n - 1);
      const angle = Math.PI * (1 - frac);
      seats.push({
        x: cx + r * Math.cos(angle),
        y: cy - r * Math.sin(angle),
        angle,
      });
    }
  });
  // Sort left-to-right so each party occupies a contiguous wedge.
  return seats
    .map((s, i) => ({ ...s, i }))
    .sort((a, b) => b.angle - a.angle);
}

function dhondt(votes: number[]) {
  const total = votes.reduce((a, b) => a + b, 0) || 1;
  const eligible = votes.map((v) => v / total >= THRESHOLD);
  const seats = votes.map(() => 0);
  for (let s = 0; s < TOTAL_SEATS; s++) {
    let best = -1;
    let bestQ = -1;
    votes.forEach((v, p) => {
      if (!eligible[p]) return;
      const q = v / (seats[p] + 1);
      if (q > bestQ) {
        bestQ = q;
        best = p;
      }
    });
    if (best === -1) break;
    seats[best]++;
  }
  return { seats, eligible, total };
}

export default function DHondtVisual({ colorVar = "--primary" }: Props) {
  const [votes, setVotes] = useState([32, 24, 15, 9]);
  // Staggered fill-in flag; seats are always coloured once mounted.
  const [drawn, setDrawn] = useState(false);

  const layout = useMemo(buildHemicycle, []);
  const { seats, eligible, total } = useMemo(() => dhondt(votes), [votes]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Expand seat assignments into a left-to-right colour sequence.
  const seatColors = useMemo(() => {
    const seq: (string | null)[] = [];
    PARTIES.forEach((p, i) => {
      for (let s = 0; s < seats[i]; s++) seq.push(p.color);
    });
    while (seq.length < TOTAL_SEATS) seq.push(null);
    return seq;
  }, [seats]);

  return (
    <div
      className={`glass-panel ${styles.panel}`}
      style={{ ["--accent-topic" as string]: `var(${colorVar})` }}
    >
      <div className={styles.header}>
        <h3>🏛️ Jak se z hlasů stanou křesla</h3>
        <p>
          Uprav podporu stran a sleduj, jak D&apos;Hondtova metoda rozdělí 200 křesel
          Poslanecké sněmovny. Kdo nepřekročí <strong>5 %</strong>, nezíská ani jedno.
        </p>
      </div>

      <div className={styles.hemicycleWrap}>
        <svg viewBox="0 0 660 360" className={styles.hemicycle} role="img"
          aria-label={`Rozdělení 200 křesel: ${PARTIES.map((p, i) => `${p.name} ${seats[i]}`).join(", ")}.`}>
          {layout.map((seat, order) => {
            const color = seatColors[order];
            return (
              <circle
                key={seat.i}
                cx={seat.x}
                cy={seat.y}
                r={7}
                className={styles.seat}
                style={{
                  fill: drawn && color ? color : "var(--card-border)",
                  transitionDelay: drawn ? `${order * 3}ms` : "0ms",
                }}
              />
            );
          })}
          <text x="330" y="330" textAnchor="middle" className={styles.centerLabel}>
            200 křesel
          </text>
        </svg>
      </div>

      <div className={styles.parties}>
        {PARTIES.map((p, i) => {
          const share = ((votes[i] / total) * 100).toFixed(1).replace(".", ",");
          const passed = eligible[i];
          return (
            <div key={p.id} className={styles.party}>
              <div className={styles.partyTop}>
                <span className={styles.swatch} style={{ background: p.color }} />
                <span className={styles.partyName}>{p.name}</span>
                <span className={styles.partySeats} style={{ color: passed ? p.color : "var(--text-dark)" }}>
                  {passed ? `${seats[i]} křesel` : "pod 5 %"}
                </span>
              </div>
              <input
                type="range"
                className="range-slider"
                min={0}
                max={40}
                step={1}
                value={votes[i]}
                onChange={(e) => {
                  const next = [...votes];
                  next[i] = Number(e.target.value);
                  setVotes(next);
                }}
                aria-label={`Podpora strany ${p.name}`}
                style={{ ["--slider-accent" as string]: p.color }}
              />
              <span className={styles.partyShare}>{share} % hlasů</span>
            </div>
          );
        })}
      </div>

      <p className={styles.note}>
        Každé z 200 křesel připadne straně s aktuálně nejvyšším podílem
        <em> hlasy ÷ (získaná křesla + 1)</em>. Reálně se přepočet dělá zvlášť ve 14 krajích;
        zde je zjednodušen na jeden celostátní obvod kvůli názornosti.
      </p>
    </div>
  );
}
