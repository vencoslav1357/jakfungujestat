export interface TaxCalculationResult {
  grossWage: number;
  employerSocial: number;
  employerHealth: number;
  employerTotalCost: number; // "Superhrubá mzda"
  employeeSocial: number;
  employeeHealth: number;
  grossTax: number;
  taxCreditPoplatnik: number;
  taxCreditChildren: number;
  netTaxBeforeCredits: number;
  netTax: number; // can be negative if tax bonus is generated
  netWage: number;
  totalTaxAndLevies: number; // total state take
}

export function calculateCzechTaxes(
  grossWage: number,
  childCount: number = 0
): TaxCalculationResult {
  // 1. Employer contributions (2025/2026 rates)
  const employerSocial = Math.round(grossWage * 0.248);
  const employerHealth = Math.round(grossWage * 0.090);
  const employerTotalCost = grossWage + employerSocial + employerHealth;

  // 2. Employee contributions
  // Social security: 7.1% (6.5% pension + 0.6% sickness insurance)
  const employeeSocial = Math.round(grossWage * 0.071);
  const employeeHealth = Math.round(grossWage * 0.045);

  // 3. Income Tax
  // 15% up to 3x average wage (~131,000 CZK in 2025/2026), 23% above that
  const taxThreshold = 131000;
  let grossTax = 0;
  if (grossWage <= taxThreshold) {
    grossTax = Math.round(grossWage * 0.15);
  } else {
    const basicTax = taxThreshold * 0.15;
    const progressiveTax = (grossWage - taxThreshold) * 0.23;
    grossTax = Math.round(basicTax + progressiveTax);
  }

  // 4. Tax Credits
  // Sleva na poplatníka (2,570 CZK per month)
  const taxCreditPoplatnik = 2570;

  // Sleva na děti (1st: 1,267 CZK, 2nd: 1,860 CZK, 3rd+: 2,320 CZK per month)
  let taxCreditChildren = 0;
  for (let i = 1; i <= childCount; i++) {
    if (i === 1) {
      taxCreditChildren += 1267;
    } else if (i === 2) {
      taxCreditChildren += 1860;
    } else {
      taxCreditChildren += 2320;
    }
  }

  // Calculate net tax (can become negative -> tax bonus)
  const netTax = grossTax - taxCreditPoplatnik - taxCreditChildren;

  // Net wage calculation
  const netWage = grossWage - employeeSocial - employeeHealth - netTax;

  // Total amount that goes to the state
  const totalTaxAndLevies = employerTotalCost - netWage;

  return {
    grossWage,
    employerSocial,
    employerHealth,
    employerTotalCost,
    employeeSocial,
    employeeHealth,
    grossTax,
    taxCreditPoplatnik,
    taxCreditChildren,
    netTaxBeforeCredits: Math.max(0, grossTax - taxCreditPoplatnik),
    netTax,
    netWage,
    totalTaxAndLevies,
  };
}
