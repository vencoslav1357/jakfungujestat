"use client";

import React, { useState } from "react";
import styles from "./TaxCalculator.module.css";
import { calculateCzechTaxes } from "../lib/taxCalculations";
import WageSlider from "./WageSlider";
import SalaryBreakdown from "./SalaryBreakdown";
import BudgetPieChart from "./BudgetPieChart";
import BudgetDetails from "./BudgetDetails";

export default function TaxCalculator() {
  const [grossWage, setGrossWage] = useState<number>(46500); // Default Czech average wage (approx)
  const [childCount, setChildCount] = useState<number>(0);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);

  const calculation = calculateCzechTaxes(grossWage, childCount);

  return (
    <section id="kalkulacka" className={styles.calculatorSection}>
      <div className="grid-cols-2">
        {/* Left Column: Personal Salary Input & Breakdown */}
        <div className={styles.column}>
          <WageSlider
            grossWage={grossWage}
            setGrossWage={setGrossWage}
            childCount={childCount}
            setChildCount={setChildCount}
          />
          <SalaryBreakdown calculation={calculation} />
        </div>

        {/* Right Column: State Budget Distribution & Explanations */}
        <div className={styles.column}>
          <BudgetPieChart
            totalDeductions={calculation.totalTaxAndLevies}
            activeCategoryId={activeCategoryId}
            setActiveCategoryId={setActiveCategoryId}
          />
          <BudgetDetails
            totalDeductions={calculation.totalTaxAndLevies}
            activeCategoryId={activeCategoryId}
            setActiveCategoryId={setActiveCategoryId}
          />
        </div>
      </div>
    </section>
  );
}
