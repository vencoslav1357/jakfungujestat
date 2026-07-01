"use client";

import React, { useEffect, useMemo, useState } from "react";
import { formatCZK as czk, formatCZKShort as czkShort } from "@/lib/format";
import styles from "./CompoundInterestVisual.module.css";

type Props = {
  /** CSS variable name for the topic accent, e.g. "--color-health". */
  colorVar?: string;
};

const W = 640;
const H = 320;
const PAD = { top: 24, right: 16, bottom: 34, left: 64 };

export default function CompoundInterestVisual({ colorVar = "--primary" }: Props) {
  const [monthly, setMonthly] = useState(2000);
  const [years, setYears] = useState(30);
  const [rate, setRate] = useState(7);
  // Draw-in animation flag; the chart itself always renders regardless.
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const { series, deposited, finalValue, interest } = useMemo(() => {
    const i = rate / 100 / 12;
    const pts: { t: number; dep: number; val: number }[] = [];
    for (let y = 0; y <= years; y++) {
      const n = y * 12;
      const dep = monthly * n;
      const val = i === 0 ? dep : monthly * ((Math.pow(1 + i, n) - 1) / i);
      pts.push({ t: y, dep, val });
    }
    const last = pts[pts.length - 1];
    return {
      series: pts,
      deposited: last.dep,
      finalValue: last.val,
      interest: last.val - last.dep,
    };
  }, [monthly, years, rate]);

  const maxVal = finalValue || 1;
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const baseline = H - PAD.bottom;

  const x = (t: number) => PAD.left + (t / Math.max(1, years)) * innerW;
  const y = (v: number) => baseline - (v / maxVal) * innerH;

  const depArea = useMemo(() => {
    let d = `M ${x(0)} ${baseline}`;
    series.forEach((p) => (d += ` L ${x(p.t)} ${y(p.dep)}`));
    d += ` L ${x(years)} ${baseline} Z`;
    return d;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [series, years, maxVal]);

  const interestArea = useMemo(() => {
    // Stacked band between the deposited curve and the total-value curve.
    let d = `M ${x(0)} ${y(0)}`;
    series.forEach((p) => (d += ` L ${x(p.t)} ${y(p.val)}`));
    for (let k = series.length - 1; k >= 0; k--) {
      d += ` L ${x(series[k].t)} ${y(series[k].dep)}`;
    }
    d += " Z";
    return d;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [series, years, maxVal]);

  const valueLine = useMemo(() => {
    let d = "";
    series.forEach((p, idx) => (d += `${idx === 0 ? "M" : "L"} ${x(p.t)} ${y(p.val)} `));
    return d;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [series, years, maxVal]);

  const gridLevels = 4;
  const accent = `var(${colorVar})`;

  return (
    <div
      className={`glass-panel ${styles.panel}`}
      style={{ ["--accent-topic" as string]: accent }}
    >
      <div className={styles.header}>
        <h3>📈 Kouzlo složeného úroku</h3>
        <p>
          Táhni za posuvníky a sleduj, jak se z pravidelně odkládaných korun
          stává majetek. Světlá spodní plocha je to, co jsi vložil{" "}—
          tmavší vrchní je výnos, který za tebe vydělal úrok z úroku.
        </p>
      </div>

      <div className={styles.layout}>
        <div className={styles.chartWrap}>
          <svg
            className={styles.chart}
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Graf růstu úspor: po ${years} letech vložíš ${czk(
              deposited
            )} a naspoříš ${czk(finalValue)}.`}
          >
            <defs>
              <linearGradient id="ci-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accent} stopOpacity="0.85" />
                <stop offset="100%" stopColor={accent} stopOpacity="0.35" />
              </linearGradient>
            </defs>

            {/* Horizontal gridlines + value labels */}
            {Array.from({ length: gridLevels + 1 }).map((_, k) => {
              const v = (maxVal / gridLevels) * k;
              const gy = y(v);
              return (
                <g key={k}>
                  <line
                    x1={PAD.left}
                    x2={W - PAD.right}
                    y1={gy}
                    y2={gy}
                    className={styles.grid}
                  />
                  <text x={PAD.left - 8} y={gy + 4} className={styles.axisLabel} textAnchor="end">
                    {czkShort(v)}
                  </text>
                </g>
              );
            })}

            <g>
              <path
                d={depArea}
                className={styles.depArea}
                style={{ opacity: drawn ? undefined : 0 }}
              />
              <path
                d={interestArea}
                fill="url(#ci-grad)"
                className={styles.interestArea}
                style={{ opacity: drawn ? undefined : 0 }}
              />
              <path
                d={valueLine}
                className={styles.valueLine}
                pathLength={1}
                style={{ strokeDashoffset: drawn ? 0 : 1 }}
              />
            </g>

            {/* X labels: start / mid / end year */}
            {[0, Math.round(years / 2), years].map((yr, idx) => (
              <text
                key={idx}
                x={x(yr)}
                y={H - 10}
                className={styles.axisLabel}
                textAnchor={idx === 0 ? "start" : idx === 2 ? "end" : "middle"}
              >
                {yr === 0 ? "dnes" : `${yr} let`}
              </text>
            ))}
          </svg>
        </div>

        <div className={styles.controls}>
          <div className={styles.sliderGroup}>
            <div className={styles.sliderHead}>
              <span>Měsíčně odkládám</span>
              <strong>{czk(monthly)}</strong>
            </div>
            <input
              type="range"
              className="range-slider"
              min={500}
              max={10000}
              step={500}
              value={monthly}
              onChange={(e) => setMonthly(Number(e.target.value))}
              aria-label="Měsíční částka v korunách"
            />
          </div>

          <div className={styles.sliderGroup}>
            <div className={styles.sliderHead}>
              <span>Po dobu</span>
              <strong>{years} let</strong>
            </div>
            <input
              type="range"
              className="range-slider"
              min={5}
              max={45}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              aria-label="Počet let spoření"
            />
          </div>

          <div className={styles.sliderGroup}>
            <div className={styles.sliderHead}>
              <span>Roční výnos</span>
              <strong>{rate.toLocaleString("cs-CZ")} %</strong>
            </div>
            <input
              type="range"
              className="range-slider"
              min={1}
              max={10}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              aria-label="Roční úrokový výnos v procentech"
            />
          </div>

          <div className={styles.results}>
            <div className={styles.resultRow}>
              <span className={styles.dotDeposited} /> Vložil jsi
              <strong>{czk(deposited)}</strong>
            </div>
            <div className={styles.resultRow}>
              <span className={styles.dotInterest} /> Vydělal úrok
              <strong style={{ color: accent }}>{czk(interest)}</strong>
            </div>
            <div className={styles.resultTotal}>
              <span>Celkem naspořeno</span>
              <strong>{czk(finalValue)}</strong>
            </div>
          </div>
        </div>
      </div>

      <p className={styles.note}>
        Ilustrační výpočet měsíčního úročení, nezahrnuje daně ani inflaci.
        Historický dlouhodobý výnos širokého akciového trhu se pohybuje kolem 7{" "}% ročně.
      </p>
    </div>
  );
}
