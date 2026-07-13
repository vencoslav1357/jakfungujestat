"use client";

import React from "react";
import styles from "./SalaryBreakdown.module.css";
import { TaxCalculationResult } from "../lib/taxCalculations";

interface SalaryBreakdownProps {
  calculation: TaxCalculationResult;
}

export default function SalaryBreakdown({ calculation }: SalaryBreakdownProps) {
  const {
    grossWage,
    employerSocial,
    employerHealth,
    employerTotalCost,
    employeeSocial,
    employeeHealth,
    netTax,
    netWage,
    totalTaxAndLevies,
  } = calculation;

  // Percentages relative to total employer cost
  const netWagePercent = ((netWage / employerTotalCost) * 100).toFixed(1);
  const employeeLeviesPercent = (((employeeSocial + employeeHealth) / employerTotalCost) * 100).toFixed(1);
  const employeeTaxPercent = ((Math.max(0, netTax) / employerTotalCost) * 100).toFixed(1);
  const employerLeviesPercent = (((employerSocial + employerHealth) / employerTotalCost) * 100).toFixed(1);
  const totalStatePercent = ((totalTaxAndLevies / employerTotalCost) * 100).toFixed(1);

  // Format utility
  const formatCZK = (val: number) => {
    return Math.round(val).toLocaleString("cs-CZ") + " Kč";
  };

  return (
    <div className={`glass-panel ${styles.panel}`}>
      <div className={styles.header}>
        <h2>Rozpad vaší mzdy</h2>
        <p>Kam se ztratí rozdíl mezi tím, co platí firma, a tím, co dostanete?</p>
      </div>

      <div className={styles.barsContainer}>
        {/* Row 1: Employer Cost */}
        <div className={styles.row}>
          <div className={styles.rowHeader}>
            <span className={styles.rowTitle}>💼 Celkové náklady firmy</span>
            <span className={styles.rowValue}>{formatCZK(employerTotalCost)}</span>
          </div>
          <div className={styles.bar}>
            <div
              className={`${styles.barFill} ${styles.bgTotal}`}
              style={{ width: "100%" }}
            />
          </div>
          <div className={styles.rowFooter}>
            <span>Skutečná částka, kterou za vás zaměstnavatel zaplatí</span>
            <span className={styles.percentageBadge}>100 %</span>
          </div>
        </div>

        {/* Row 2: Gross Wage */}
        <div className={styles.row}>
          <div className={styles.rowHeader}>
            <span className={styles.rowTitle}>📄 Hrubá mzda</span>
            <span className={styles.rowValue}>{formatCZK(grossWage)}</span>
          </div>
          <div className={styles.bar}>
            <div
              className={`${styles.barFill} ${styles.bgGross}`}
              style={{ width: `${(grossWage / employerTotalCost) * 100}%` }}
            />
          </div>
          <div className={styles.rowFooter}>
            <span>Částka uvedená ve vaší pracovní smlouvě</span>
            <span className={styles.percentageBadge}>
              {((grossWage / employerTotalCost) * 100).toFixed(1)} %
            </span>
          </div>
        </div>

        {/* Row 3: Net Wage */}
        <div className={styles.row}>
          <div className={styles.rowHeader}>
            <span className={styles.rowTitle}>💰 Čistá mzda (Domů)</span>
            <span className={styles.rowValue}>{formatCZK(netWage)}</span>
          </div>
          <div className={styles.bar}>
            <div
              className={`${styles.barFill} ${styles.bgNet}`}
              style={{ width: `${(netWage / employerTotalCost) * 100}%` }}
            />
          </div>
          <div className={styles.rowFooter}>
            <span>Peníze, které vám skutečně přistanou na účtu</span>
            <span className={styles.percentageBadgeHighlight}>
              {netWagePercent} %
            </span>
          </div>
        </div>
      </div>

      <div className={styles.breakdownCards}>
        <h3>Kdo si co vezme z celkových nákladů:</h3>
        
        <div className={styles.cardGrid}>
          {/* Card: Net Wage */}
          <div className={`${styles.miniCard} ${styles.borderNet}`}>
            <span className={styles.miniCardEmoji}>💳</span>
            <div className={styles.miniCardText}>
              <span className={styles.miniCardTitle}>Vaše čistá mzda</span>
              <span className={styles.miniCardValue}>{formatCZK(netWage)}</span>
              <span className={styles.miniCardPercent}>{netWagePercent}% z celkových nákladů</span>
            </div>
          </div>

          {/* Card: Employer Levies */}
          <div className={`${styles.miniCard} ${styles.borderEmployer}`}>
            <span className={styles.miniCardEmoji}>🏢</span>
            <div className={styles.miniCardText}>
              <span className={styles.miniCardTitle}>Odvody zaměstnavatele</span>
              <span className={styles.miniCardValue}>
                {formatCZK(employerSocial + employerHealth)}
              </span>
              <span className={styles.miniCardPercent}>
                {employerLeviesPercent}% (Soc: {formatCZK(employerSocial)}, Zdrav: {formatCZK(employerHealth)})
              </span>
            </div>
          </div>

          {/* Card: Employee Levies */}
          <div className={`${styles.miniCard} ${styles.borderEmployee}`}>
            <span className={styles.miniCardEmoji}>👤</span>
            <div className={styles.miniCardText}>
              <span className={styles.miniCardTitle}>Odvody zaměstnance</span>
              <span className={styles.miniCardValue}>
                {formatCZK(employeeSocial + employeeHealth)}
              </span>
              <span className={styles.miniCardPercent}>
                {employeeLeviesPercent}% (Soc: {formatCZK(employeeSocial)}, Zdrav: {formatCZK(employeeHealth)})
              </span>
            </div>
          </div>

          {/* Card: Income Tax */}
          <div className={`${styles.miniCard} ${styles.borderTax}`}>
            <span className={styles.miniCardEmoji}>📈</span>
            <div className={styles.miniCardText}>
              <span className={styles.miniCardTitle}>Daň z příjmu fyzických osob</span>
              <span className={styles.miniCardValue}>
                {netTax < 0 ? formatCZK(0) : formatCZK(netTax)}
              </span>
              {netTax < 0 ? (
                <span className={styles.miniCardPercent} style={{ color: "var(--color-transport)" }}>
                  Získáváte daňový bonus: {formatCZK(Math.abs(netTax))}
                </span>
              ) : (
                <span className={styles.miniCardPercent}>{employeeTaxPercent}% z celkových nákladů</span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.totalDeductionPanel}>
          <div className={styles.deductionText}>
            <span>Celkový podíl státu (daně + pojištění)</span>
            <p>Stát si z nákladů firmy na vaši práci vezme celkem:</p>
          </div>
          <div className={styles.deductionValueBlock}>
            <span className={styles.deductionCZK}>{formatCZK(totalTaxAndLevies)}</span>
            <span className={styles.deductionPercent}>{totalStatePercent} %</span>
          </div>
        </div>
      </div>
    </div>
  );
}
