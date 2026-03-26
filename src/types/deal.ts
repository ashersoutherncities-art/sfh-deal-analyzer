export interface PurchaseInputs {
  purchasePrice: number;
  // Closing costs
  proratedInterest: number;
  attorneyFees: number;
  titleInsurance: number;
  recordingFees: number;
  // Lender fees
  originationFee: number; // percentage
  underwritingFee: number;
  appraisalFee: number;
  processingFee: number;
  // Broker
  mortgageBrokerFee: number; // percentage
}

export interface RehabInputs {
  renovationCost: number;
  rehabHoldbackPct: number; // percentage held back by lender
}

export interface HardMoneyInputs {
  loanAmountPct: number; // LTV as % of ARV or purchase price
  ltvBasis: 'arv' | 'purchase';
  interestRate: number; // annual %
  points: number; // upfront points %
  termMonths: number;
  amortizationType: 'interest-only' | 'amortizing';
}

export interface RefinanceInputs {
  enabled: boolean;
  newLoanAmountPct: number; // % of ARV
  newInterestRate: number;
  newTermYears: number;
  refinanceCosts: number; // flat fee
}

export interface ValuationInputs {
  salesPrice: number; // ARV
  userEstimatedARV: number;
  useUserARV: boolean;
}

export interface RentalInputs {
  monthlyRent: number;
  vacancyRate: number; // %
  propertyManagementPct: number; // % of rent
  maintenancePct: number; // % of property value
  insurancePct: number; // % of property value
  annualPropertyTax: number;
  hoaMonthly: number;
}

export interface ProjectInputs {
  timelineMonths: number;
  creditScoreEstimate: number;
}

export interface DealInputs {
  purchase: PurchaseInputs;
  rehab: RehabInputs;
  hardMoney: HardMoneyInputs;
  refinance: RefinanceInputs;
  valuation: ValuationInputs;
  rental: RentalInputs;
  project: ProjectInputs;
}

export interface CalculatedResults {
  // Purchase
  totalClosingCosts: number;
  totalLenderFees: number;
  totalBrokerFees: number;
  totalPurchaseCost: number;

  // Rehab
  rehabHoldbackAmount: number;
  totalRehabCost: number;

  // Hard Money
  hardMoneyLoanAmount: number;
  hardMoneyPoints: number;
  monthlyPayment: number;
  totalInterestCost: number;

  // Refinance
  newLoanAmount: number;
  cashOutAvailable: number;
  monthlyRefiPayment: number;
  refiBreakEvenMonths: number;

  // ARV
  effectiveARV: number;

  // Rental
  effectiveGrossIncome: number;
  totalOperatingExpenses: number;
  netMonthlyCashflow: number;
  annualNOI: number;

  // Returns
  totalCashIn: number;
  totalCashOut: number;
  netProfit: number;
  unleveredReturn: number;
  leveredReturn: number;
  cashOnCashReturn: number;
  equityMultiple: number;
  capRate: number;
}
