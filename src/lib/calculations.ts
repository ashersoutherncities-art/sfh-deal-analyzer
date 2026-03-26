import { DealInputs, CalculatedResults } from '@/types/deal';

export function calculateDeal(inputs: DealInputs): CalculatedResults {
  const { purchase, rehab, hardMoney, refinance, valuation, rental } = inputs;

  // === PURCHASE ===
  const totalClosingCosts =
    purchase.proratedInterest +
    purchase.attorneyFees +
    purchase.titleInsurance +
    purchase.recordingFees;

  const originationAmount = (purchase.originationFee / 100) * purchase.purchasePrice;
  const totalLenderFees =
    originationAmount +
    purchase.underwritingFee +
    purchase.appraisalFee +
    purchase.processingFee;

  const totalBrokerFees = (purchase.mortgageBrokerFee / 100) * purchase.purchasePrice;

  const totalPurchaseCost =
    purchase.purchasePrice + totalClosingCosts + totalLenderFees + totalBrokerFees;

  // === REHAB ===
  const rehabHoldbackAmount = (rehab.rehabHoldbackPct / 100) * rehab.renovationCost;
  const totalRehabCost = rehab.renovationCost;

  // === VALUATION ===
  const effectiveARV = valuation.useUserARV ? valuation.userEstimatedARV : valuation.salesPrice;

  // === HARD MONEY ===
  const ltvBase = hardMoney.ltvBasis === 'arv' ? effectiveARV : purchase.purchasePrice;
  const hardMoneyLoanAmount = (hardMoney.loanAmountPct / 100) * ltvBase;
  const hardMoneyPointsCost = (hardMoney.points / 100) * hardMoneyLoanAmount;

  const monthlyRate = hardMoney.interestRate / 100 / 12;
  let monthlyPayment: number;

  if (hardMoney.amortizationType === 'interest-only') {
    monthlyPayment = hardMoneyLoanAmount * monthlyRate;
  } else {
    // Fully amortizing
    if (monthlyRate === 0) {
      monthlyPayment = hardMoneyLoanAmount / hardMoney.termMonths;
    } else {
      monthlyPayment =
        (hardMoneyLoanAmount * monthlyRate * Math.pow(1 + monthlyRate, hardMoney.termMonths)) /
        (Math.pow(1 + monthlyRate, hardMoney.termMonths) - 1);
    }
  }

  const totalInterestCost =
    hardMoney.amortizationType === 'interest-only'
      ? monthlyPayment * hardMoney.termMonths
      : monthlyPayment * hardMoney.termMonths - hardMoneyLoanAmount;

  // === REFINANCE ===
  const newLoanAmount = refinance.enabled
    ? (refinance.newLoanAmountPct / 100) * effectiveARV
    : 0;

  // After rehab, you owe the hard money loan. Cash out = new loan - hard money payoff - refi costs
  const hardMoneyPayoff = hardMoneyLoanAmount; // simplified: interest-only, pay off principal
  const cashOutAvailable = refinance.enabled
    ? Math.max(0, newLoanAmount - hardMoneyPayoff - refinance.refinanceCosts)
    : 0;

  const refiMonthlyRate = refinance.newInterestRate / 100 / 12;
  const refiTermMonths = refinance.newTermYears * 12;
  let monthlyRefiPayment = 0;
  if (refinance.enabled && refiMonthlyRate > 0 && newLoanAmount > 0) {
    monthlyRefiPayment =
      (newLoanAmount * refiMonthlyRate * Math.pow(1 + refiMonthlyRate, refiTermMonths)) /
      (Math.pow(1 + refiMonthlyRate, refiTermMonths) - 1);
  }

  // Break-even: months of cashflow savings to recoup refi costs
  const monthlySavings = monthlyPayment - monthlyRefiPayment;
  const refiBreakEvenMonths =
    refinance.enabled && monthlySavings > 0
      ? Math.ceil(refinance.refinanceCosts / monthlySavings)
      : refinance.enabled ? -1 : 0; // -1 means never breaks even

  // === RENTAL ===
  const grossMonthlyRent = rental.monthlyRent;
  const vacancyLoss = (rental.vacancyRate / 100) * grossMonthlyRent;
  const effectiveGrossIncome = grossMonthlyRent - vacancyLoss;

  const propertyValue = effectiveARV;
  const monthlyPropMgmt = (rental.propertyManagementPct / 100) * grossMonthlyRent;
  const monthlyMaintenance = ((rental.maintenancePct / 100) * propertyValue) / 12;
  const monthlyInsurance = ((rental.insurancePct / 100) * propertyValue) / 12;
  const monthlyPropertyTax = rental.annualPropertyTax / 12;
  const monthlyHOA = rental.hoaMonthly;

  const totalOperatingExpenses =
    monthlyPropMgmt + monthlyMaintenance + monthlyInsurance + monthlyPropertyTax + monthlyHOA;

  const annualNOI = (effectiveGrossIncome - totalOperatingExpenses) * 12;

  // Net cashflow after debt service (use refi payment if enabled, otherwise hard money)
  const debtService = refinance.enabled ? monthlyRefiPayment : monthlyPayment;
  const netMonthlyCashflow = effectiveGrossIncome - totalOperatingExpenses - debtService;

  // === RETURNS ===
  // Total Cash In = down payment + closing costs + rehab (what you actually pay out of pocket)
  const downPayment = totalPurchaseCost - hardMoneyLoanAmount;
  const totalCashIn = Math.max(0, downPayment) + totalRehabCost + hardMoneyPointsCost + totalInterestCost;

  // If selling: Total Cash Out = Sales Price - remaining loan payoff - selling costs (6% agent)
  const sellingCosts = effectiveARV * 0.06;
  const totalCashOutSale = effectiveARV - hardMoneyPayoff - sellingCosts;

  // If BRRRR (refi): Cash out from refi
  const totalCashOut = refinance.enabled ? cashOutAvailable : totalCashOutSale;

  const netProfit = totalCashOut - totalCashIn;

  // Unlevered Return: return if you paid all cash (no financing)
  const totalAllCashInvestment = totalPurchaseCost + totalRehabCost;
  const unleveredReturn =
    totalAllCashInvestment > 0
      ? ((effectiveARV - totalAllCashInvestment) / totalAllCashInvestment) * 100
      : 0;

  // Levered Return: return on actual cash invested
  const leveredReturn =
    totalCashIn > 0 ? (netProfit / totalCashIn) * 100 : 0;

  // Cash-on-Cash: annual cashflow / cash invested
  const annualCashflow = netMonthlyCashflow * 12;
  const cashInForCOC = refinance.enabled
    ? Math.max(0, totalCashIn - cashOutAvailable)
    : totalCashIn;
  const cashOnCashReturn =
    cashInForCOC > 0 ? (annualCashflow / cashInForCOC) * 100 : 0;

  // Equity Multiple
  const equityMultiple =
    totalCashIn > 0 ? (totalCashIn + netProfit) / totalCashIn : 0;

  // Cap Rate
  const capRate = effectiveARV > 0 ? (annualNOI / effectiveARV) * 100 : 0;

  return {
    totalClosingCosts,
    totalLenderFees,
    totalBrokerFees,
    totalPurchaseCost,
    rehabHoldbackAmount,
    totalRehabCost,
    hardMoneyLoanAmount,
    hardMoneyPoints: hardMoneyPointsCost,
    monthlyPayment,
    totalInterestCost,
    newLoanAmount,
    cashOutAvailable,
    monthlyRefiPayment,
    refiBreakEvenMonths,
    effectiveARV,
    effectiveGrossIncome,
    totalOperatingExpenses,
    netMonthlyCashflow,
    annualNOI,
    totalCashIn,
    totalCashOut,
    netProfit,
    unleveredReturn,
    leveredReturn,
    cashOnCashReturn,
    equityMultiple,
    capRate,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}

export function getDefaultInputs(): DealInputs {
  return {
    purchase: {
      purchasePrice: 150000,
      proratedInterest: 500,
      attorneyFees: 1200,
      titleInsurance: 1500,
      recordingFees: 250,
      originationFee: 1,
      underwritingFee: 500,
      appraisalFee: 450,
      processingFee: 350,
      mortgageBrokerFee: 1,
    },
    rehab: {
      renovationCost: 40000,
      rehabHoldbackPct: 10,
    },
    hardMoney: {
      loanAmountPct: 70,
      ltvBasis: 'arv',
      interestRate: 12,
      points: 2,
      termMonths: 12,
      amortizationType: 'interest-only',
    },
    refinance: {
      enabled: false,
      newLoanAmountPct: 75,
      newInterestRate: 7.5,
      newTermYears: 30,
      refinanceCosts: 4000,
    },
    valuation: {
      salesPrice: 250000,
      userEstimatedARV: 250000,
      useUserARV: false,
    },
    rental: {
      monthlyRent: 1800,
      vacancyRate: 8,
      propertyManagementPct: 10,
      maintenancePct: 1,
      insurancePct: 0.8,
      annualPropertyTax: 3000,
      hoaMonthly: 0,
    },
    project: {
      timelineMonths: 6,
      creditScoreEstimate: 680,
    },
  };
}
