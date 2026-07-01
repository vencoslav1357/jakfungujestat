"use client";

import React, { useState, useEffect } from "react";
import styles from "./BudgetSimulator.module.css";

interface BudgetState {
  incomeTaxRate: number;      // 10% - 25% (baseline 15)
  vatRate: number;            // 15% - 27% (baseline 21)
  pensionLevel: number;        // 80% - 120% (baseline 100)
  educationLevel: number;      // 80% - 130% (baseline 100)
  infrastructureLevel: number; // 50% - 150% (baseline 100)
  defenseLevel: number;        // 1.0% - 3.0% of GDP (baseline 2.0)
}

export default function BudgetSimulator() {
  // Baseline states
  const [state, setState] = useState<BudgetState>({
    incomeTaxRate: 15,
    vatRate: 21,
    pensionLevel: 100,
    educationLevel: 100,
    infrastructureLevel: 100,
    defenseLevel: 2.0,
  });

  // Derived financial variables (in Billions of CZK)
  const [finances, setFinances] = useState({
    revenue: 2250,
    expenditure: 2500,
    balance: -250,
    pensionsCost: 950,
    educationCost: 275,
    infraCost: 200,
    defenseCost: 160,
    otherCost: 915, // includes admin, debt interest, health, other
  });

  // Social indicators (0% - 100%)
  const [indicators, setIndicators] = useState({
    satisfaction: 55,
    quality: 60,
    infrastructure: 55,
    security: 70,
  });

  // Dynamic news headline
  const [headline, setHeadline] = useState({
    title: "Vláda schválila vyrovnané tempo rozpočtu",
    type: "neutral", // neutral, success, warning, danger
    description: "Nový rozpočet se snaží balancovat investice a sociální smír. Odborníci hodnotí plán jako stabilizační.",
  });

  // Calculate finances and indicators whenever state changes
  useEffect(() => {
    // 1. Calculate Revenues
    // Baseline Income Tax Revenue (Personal + Corporate) = 350B
    const taxDiff = state.incomeTaxRate - 15;
    const incomeTaxRev = 350 + taxDiff * 23.3; // 23.3B per 1% of tax rate

    // Baseline VAT + Consumer Tax Revenue = 700B
    const vatDiff = state.vatRate - 21;
    const vatRev = 700 + vatDiff * 28.5; // 28.5B per 1% of VAT rate

    // Social & Health insurance revenue = 1200B (stays relatively stable or scales slightly with tax)
    const insuranceRev = 1200;

    const totalRevenue = Math.round(incomeTaxRev + vatRev + insuranceRev);

    // 2. Calculate Expenditures
    const pensionsCost = Math.round(950 * (state.pensionLevel / 100));
    const educationCost = Math.round(275 * (state.educationLevel / 100));
    const infraCost = Math.round(200 * (state.infrastructureLevel / 100));
    const defenseCost = Math.round(80 * state.defenseLevel); // 80B per 1% of GDP (GDP approx 8000B CZK)

    // Other costs: healthcare (approx 475B from health insurance) + admin/debt interest (approx 440B) = 915B
    const otherCost = 915;

    const totalExpenditure = Math.round(pensionsCost + educationCost + infraCost + defenseCost + otherCost);
    const balance = totalRevenue - totalExpenditure;

    setFinances({
      revenue: totalRevenue,
      expenditure: totalExpenditure,
      balance,
      pensionsCost,
      educationCost,
      infraCost,
      defenseCost,
      otherCost,
    });

    // 3. Calculate Indicators (0-100)
    // Satisfaction increases with spending and lower taxes
    const taxSatisfactionImpact = (15 - state.incomeTaxRate) * 2.5; // lower tax = happier (+12.5% max)
    const vatSatisfactionImpact = (21 - state.vatRate) * 2.5; // lower VAT = happier (+15% max)
    const pensionSatisfactionImpact = (state.pensionLevel - 100) * 1.5; // higher pensions = happier (+30% max)
    const budgetDeficitImpact = balance < -350 ? (balance + 350) * 0.1 : 0; // major deficit makes people worry about future (-25% max)
    
    const satisfaction = Math.min(
      100,
      Math.max(
        5,
        Math.round(55 + taxSatisfactionImpact + vatSatisfactionImpact + pensionSatisfactionImpact + budgetDeficitImpact)
      )
    );

    // Quality of education & healthcare
    const quality = Math.min(
      100,
      Math.max(
        10,
        Math.round(60 + (state.educationLevel - 100) * 1.2)
      )
    );

    // Infrastructure Index
    const infrastructure = Math.min(
      100,
      Math.max(
        10,
        Math.round(55 + (state.infrastructureLevel - 100) * 0.8)
      )
    );

    // Security & NATO Index
    const security = Math.min(
      100,
      Math.max(
        10,
        Math.round(40 + (state.defenseLevel * 15)) // 2% gives 70
      )
    );

    setIndicators({
      satisfaction,
      quality,
      infrastructure,
      security,
    });

    // 4. Generate News Headline based on outcomes
    if (balance < -450) {
      setHeadline({
        title: "🚨 Ratingové agentury prudce snižují rating ČR!",
        type: "danger",
        description: "Rozpočtový deficit přesáhl kritickou mez. Stát si půjčuje za obrovské úroky, hrozí bankrot a řecký scénář.",
      });
    } else if (satisfaction < 30) {
      setHeadline({
        title: "🔥 Masové demonstrace a generální stávka v Praze!",
        type: "danger",
        description: "Lidé odmítají drastické škrty a vysoké daně. Odbory požadují demisi ministra financí. Doprava v zemi kolabuje.",
      });
    } else if (state.defenseLevel < 1.4) {
      setHeadline({
        title: "⚠️ NATO vyjadřuje vážné znepokojení nad obranou ČR",
        type: "warning",
        description: "Česká republika drasticky osekala výdaje na obranu. Spojenci varují před porušením aliančních závazků.",
      });
    } else if (state.educationLevel < 90) {
      setHeadline({
        title: "🏫 Učitelé hrozí uzavřením škol a stávkou",
        type: "warning",
        description: "Škrty v rozpočtu školství vyvolaly vlnu odporu. Chybí peníze na učebnice, platy klesají pod průměr.",
      });
    } else if (balance >= 0 && satisfaction >= 50) {
      setHeadline({
        title: "🎉 Český rozpočtový zázrak: Přebytkový rozpočet při vysoké spokojenosti!",
        type: "success",
        description: "Podařilo se vám nemožné. Rozpočet je v černých číslech a občané jsou spokojeni se státními službami.",
      });
    } else if (balance >= 0) {
      setHeadline({
        title: "📈 Rozpočet je poprvé po letech plně vyrovnaný!",
        type: "success",
        description: "Stát přestal žít na dluh a stabilizoval finance. Opozice však kritizuje, že škrty dusí hospodářský rozvoj.",
      });
    } else if (state.educationLevel >= 120 && state.infrastructureLevel >= 120) {
      setHeadline({
        title: "🚀 Česko masivně investuje do budoucnosti",
        type: "success",
        description: "Kombinace vysokých investic do dálnic a vzdělání slibuje dlouhodobý růst a technologický pokrok.",
      });
    } else {
      setHeadline({
        title: "📰 Rozpočet odeslán k projednání do Sněmovny",
        type: "neutral",
        description: "Návrh rozpočtu míří do parlamentu. Očekává se ostrá debata o prioritách státu, ale systém je stabilní.",
      });
    }
  }, [state]);

  const updateState = (key: keyof BudgetState, value: number) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const getEmojiForSatisfaction = (sat: number) => {
    if (sat >= 75) return "😊";
    if (sat >= 45) return "😐";
    return "😠";
  };

  return (
    <div className={`glass-panel ${styles.container}`}>
      <div className={styles.header}>
        <span className={styles.badge}>HRA: STÁTNÍ ROZPOČET</span>
        <h2>Vyzkoušej si roli ministra financí 🇨🇿</h2>
        <p>
          Udržet státní pokladnu v rovnováze a zároveň nezlobit občany je nesmírně těžké. 
          Najdi správný kompromis mezi daněmi, investicemi a sociálním smírem.
        </p>
      </div>

      <div className={styles.layoutGrid}>
        {/* Sliders (Controls) */}
        <div className={styles.controlsPanel}>
          <h3>⚙️ Nastavení priorit rozpočtu</h3>
          
          <div className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <span className={styles.sliderLabel}>📈 Daň z příjmu fyzických osob:</span>
              <span className={styles.sliderValue}>{state.incomeTaxRate} %</span>
            </div>
            <input
              type="range"
              min="10"
              max="25"
              step="1"
              value={state.incomeTaxRate}
              onChange={(e) => updateState("incomeTaxRate", Number(e.target.value))}
              className="range-slider"
              aria-label="Daň z příjmu"
            />
            <span className={styles.sliderHint}>Základní sazba ze mzdy. Nižší daně těší lidi, ale vyprazdňují rozpočet.</span>
          </div>

          <div className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <span className={styles.sliderLabel}>🛒 Sazba DPH (Daň z přidané hodnoty):</span>
              <span className={styles.sliderValue}>{state.vatRate} %</span>
            </div>
            <input
              type="range"
              min="15"
              max="27"
              step="0.5"
              value={state.vatRate}
              onChange={(e) => updateState("vatRate", Number(e.target.value))}
              className="range-slider"
              aria-label="DPH"
            />
            <span className={styles.sliderHint}>Platí se při každém nákupu. Zvýšení přináší nejvíce peněz, ale zdražuje život všem.</span>
          </div>

          <div className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <span className={styles.sliderLabel}>👴 Úroveň důchodů:</span>
              <span className={styles.sliderValue}>{state.pensionLevel} %</span>
            </div>
            <input
              type="range"
              min="80"
              max="120"
              step="2"
              value={state.pensionLevel}
              onChange={(e) => updateState("pensionLevel", Number(e.target.value))}
              className="range-slider"
              aria-label="Úroveň důchodů"
            />
            <span className={styles.sliderHint}>Výše penzí. Snížení vyřeší deficit, ale uvrhne seniory do chudoby a naštve voliče.</span>
          </div>

          <div className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <span className={styles.sliderLabel}>🏫 Investice do školství:</span>
              <span className={styles.sliderValue}>{state.educationLevel} %</span>
            </div>
            <input
              type="range"
              min="80"
              max="130"
              step="5"
              value={state.educationLevel}
              onChange={(e) => updateState("educationLevel", Number(e.target.value))}
              className="range-slider"
              aria-label="Investice do školství"
            />
            <span className={styles.sliderHint}>Platy učitelů, vybavení škol, věda. Určuje dlouhodobou vzdělanost a budoucnost země.</span>
          </div>

          <div className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <span className={styles.sliderLabel}>🛣️ Stavba dálnic a infrastruktury:</span>
              <span className={styles.sliderValue}>{state.infrastructureLevel} %</span>
            </div>
            <input
              type="range"
              min="50"
              max="150"
              step="5"
              value={state.infrastructureLevel}
              onChange={(e) => updateState("infrastructureLevel", Number(e.target.value))}
              className="range-slider"
              aria-label="Investice do infrastruktury"
            />
            <span className={styles.sliderHint}>Opravy silnic, železnic, dálnic. Podporuje ekonomický růst a mobilitu.</span>
          </div>

          <div className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <span className={styles.sliderLabel}>🛡️ Výdaje na obranu (NATO):</span>
              <span className={styles.sliderValue}>{state.defenseLevel.toFixed(1)} % HDP</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="3.0"
              step="0.1"
              value={state.defenseLevel}
              onChange={(e) => updateState("defenseLevel", Number(e.target.value))}
              className="range-slider"
              aria-label="Výdaje na obranu"
            />
            <span className={styles.sliderHint}>Závazek vůči spojencům v NATO je 2,0 %. Snížení ušetří miliardy, ale ohrozí bezpečnost.</span>
          </div>
        </div>

        {/* Results Panel */}
        <div className={styles.resultsPanel}>
          {/* Deficit / Surplus Counter */}
          <div className={`${styles.balanceCard} ${
            finances.balance >= 0 ? styles.balanceSurplus : styles.balanceDeficit
          }`}>
            <span className={styles.balanceLabel}>Výsledek rozpočtu (Saldo)</span>
            <span className={styles.balanceValue}>
              {finances.balance >= 0 ? "+" : ""}
              {finances.balance.toLocaleString("cs-CZ")} miliard Kč
            </span>
            <p className={styles.balanceSub}>
              {finances.balance >= 0 
                ? "Skvělé! Stát hospodaří s přebytkem a splácí staré dluhy."
                : "Rozpočet je ztrátový. Každý rok prohlubuješ státní dluh."
              }
            </p>
            
            <div className={styles.miniLedger}>
              <div className={styles.ledgerLine}>
                <span>Celkové příjmy:</span>
                <strong>{finances.revenue} mld. Kč</strong>
              </div>
              <div className={styles.ledgerLine}>
                <span>Celkové výdaje:</span>
                <strong>{finances.expenditure} mld. Kč</strong>
              </div>
            </div>
          </div>

          {/* Social Indicators */}
          <div className={styles.indicatorsCard}>
            <h3>📊 Indikátory úspěšnosti</h3>
            
            <div className={styles.indicatorRow}>
              <div className={styles.indHeader}>
                <span>{getEmojiForSatisfaction(indicators.satisfaction)} Spokojenost občanů:</span>
                <strong>{indicators.satisfaction} %</strong>
              </div>
              <div className={styles.indBar}>
                <div 
                  className={`${styles.indFill} ${
                    indicators.satisfaction >= 65 
                      ? styles.bgGreen 
                      : indicators.satisfaction >= 40 
                      ? styles.bgOrange 
                      : styles.bgRed
                  }`}
                  style={{ width: `${indicators.satisfaction}%` }}
                />
              </div>
            </div>

            <div className={styles.indicatorRow}>
              <div className={styles.indHeader}>
                <span>🎓 Kvalita školství & vědy:</span>
                <strong>{indicators.quality} %</strong>
              </div>
              <div className={styles.indBar}>
                <div 
                  className={styles.indFill} 
                  style={{ width: `${indicators.quality}%`, backgroundColor: "var(--color-education)" }}
                />
              </div>
            </div>

            <div className={styles.indicatorRow}>
              <div className={styles.indHeader}>
                <span>🛣️ Stav silnic & dálnic:</span>
                <strong>{indicators.infrastructure} %</strong>
              </div>
              <div className={styles.indBar}>
                <div 
                  className={styles.indFill} 
                  style={{ width: `${indicators.infrastructure}%`, backgroundColor: "var(--color-transport)" }}
                />
              </div>
            </div>

            <div className={styles.indicatorRow}>
              <div className={styles.indHeader}>
                <span>🛡️ Bezpečnost & armáda:</span>
                <strong>{indicators.security} %</strong>
              </div>
              <div className={styles.indBar}>
                <div 
                  className={styles.indFill} 
                  style={{ width: `${indicators.security}%`, backgroundColor: "var(--color-defense)" }}
                />
              </div>
            </div>
          </div>

          {/* Press Headline */}
          <div className={`${styles.headlineCard} ${
            headline.type === "danger"
              ? styles.headDanger
              : headline.type === "warning"
              ? styles.headWarning
              : headline.type === "success"
              ? styles.headSuccess
              : styles.headNeutral
          }`}>
            <span className={styles.newsLabel}>📰 ZPRÁVY Z TISKU</span>
            <h4>{headline.title}</h4>
            <p>{headline.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
