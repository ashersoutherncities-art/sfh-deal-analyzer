'use client';

import { CalculatedResults, DealInputs } from '@/types/deal';
import MetricCard from '@/components/ui/MetricCard';
import { formatCurrency, formatPercent } from '@/lib/calculations';

interface Props {
  inputs: DealInputs;
  results: CalculatedResults;
}

export default function SummaryDashboard({ inputs, results }: Props) {
  const handlePrint = () => {
    window.print();
  };

  const handleExport = () => {
    const data = {
      inputs,
      results,
      exportDate: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `deal-analysis-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const dealGrade = (() => {
    let score = 0;
    if (results.cashOnCashReturn > 12) score += 2;
    else if (results.cashOnCashReturn > 8) score += 1;
    if (results.capRate > 8) score += 2;
    else if (results.capRate > 5) score += 1;
    if (results.netProfit > 0) score += 2;
    if (results.equityMultiple > 1.5) score += 2;
    else if (results.equityMultiple > 1.2) score += 1;
    const discountToARV = results.effectiveARV > 0 ? (1 - inputs.purchase.purchasePrice / results.effectiveARV) * 100 : 0;
    if (discountToARV >= 30) score += 2;
    else if (discountToARV >= 20) score += 1;

    if (score >= 8) return { grade: 'A', color: 'text-emerald-600', bg: 'bg-emerald-50', label: 'Excellent Deal' };
    if (score >= 6) return { grade: 'B', color: 'text-blue-600', bg: 'bg-blue-50', label: 'Good Deal' };
    if (score >= 4) return { grade: 'C', color: 'text-amber-600', bg: 'bg-amber-50', label: 'Marginal Deal' };
    return { grade: 'D', color: 'text-red-600', bg: 'bg-red-50', label: 'Poor Deal' };
  })();

  return (
    <div className="space-y-4">
      {/* Deal Grade */}
      <div className={`${dealGrade.bg} rounded-2xl p-6 text-center border-2 ${dealGrade.color.replace('text-', 'border-')}`}>
        <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">Deal Grade</p>
        <p className={`text-6xl font-black mt-2 ${dealGrade.color}`}>{dealGrade.grade}</p>
        <p className={`text-lg font-semibold mt-1 ${dealGrade.color}`}>{dealGrade.label}</p>
      </div>

      {/* Key Money Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <MetricCard
          label="Total Cash In"
          value={formatCurrency(results.totalCashIn)}
          sublabel="Down payment + costs + rehab"
          color="blue"
          large
        />
        <MetricCard
          label="Total Cash Out"
          value={formatCurrency(results.totalCashOut)}
          sublabel={inputs.refinance.enabled ? 'From refinance' : 'From sale'}
          color={results.totalCashOut > 0 ? 'green' : 'red'}
          large
        />
        <MetricCard
          label="Net Profit"
          value={formatCurrency(results.netProfit)}
          sublabel="Cash out - Cash in"
          color={results.netProfit > 0 ? 'green' : 'red'}
          large
        />
      </div>

      {/* Returns Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <MetricCard label="Unlevered Return" value={formatPercent(results.unleveredReturn)} color={results.unleveredReturn > 20 ? 'green' : 'default'} />
        <MetricCard label="Levered Return" value={formatPercent(results.leveredReturn)} color={results.leveredReturn > 30 ? 'green' : 'default'} />
        <MetricCard label="Cash-on-Cash" value={formatPercent(results.cashOnCashReturn)} color={results.cashOnCashReturn > 12 ? 'green' : 'default'} />
        <MetricCard label="Equity Multiple" value={`${results.equityMultiple.toFixed(2)}x`} color={results.equityMultiple > 1.5 ? 'green' : 'default'} />
        <MetricCard label="Cap Rate" value={formatPercent(results.capRate)} color={results.capRate > 8 ? 'green' : 'default'} />
        <MetricCard label="Monthly Cashflow" value={formatCurrency(results.netMonthlyCashflow)} color={results.netMonthlyCashflow > 0 ? 'green' : 'red'} />
      </div>

      {/* Financing Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
        <h3 className="text-base font-semibold text-gray-800 mb-3">💵 Financing Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-gray-600">Hard Money Loan</span><span className="font-semibold">{formatCurrency(results.hardMoneyLoanAmount)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Monthly HM Payment</span><span className="font-semibold">{formatCurrency(results.monthlyPayment)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Points Cost</span><span className="font-semibold">{formatCurrency(results.hardMoneyPoints)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Total Interest</span><span className="font-semibold text-red-600">{formatCurrency(results.totalInterestCost)}</span></div>
          {inputs.refinance.enabled && (
            <>
              <hr className="my-2" />
              <div className="flex justify-between"><span className="text-gray-600">Refi Loan Amount</span><span className="font-semibold">{formatCurrency(results.newLoanAmount)}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Monthly Refi Payment</span><span className="font-semibold">{formatCurrency(results.monthlyRefiPayment)}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Cash Out</span><span className="font-semibold text-emerald-600">{formatCurrency(results.cashOutAvailable)}</span></div>
            </>
          )}
        </div>
      </div>

      {/* Property Quick Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
        <h3 className="text-base font-semibold text-gray-800 mb-3">🏠 Property Overview</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-gray-600">Purchase Price</span><span className="font-semibold">{formatCurrency(inputs.purchase.purchasePrice)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Rehab Cost</span><span className="font-semibold">{formatCurrency(inputs.rehab.renovationCost)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">All-In Cost</span><span className="font-semibold">{formatCurrency(results.totalPurchaseCost + results.totalRehabCost)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">After Repair Value</span><span className="font-semibold text-blue-600">{formatCurrency(results.effectiveARV)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Potential Equity</span><span className="font-semibold text-emerald-600">{formatCurrency(results.effectiveARV - results.totalPurchaseCost - results.totalRehabCost)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Annual NOI</span><span className="font-semibold">{formatCurrency(results.annualNOI)}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Project Timeline</span><span className="font-semibold">{inputs.project.timelineMonths} months</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Credit Score Est.</span><span className="font-semibold">{inputs.project.creditScoreEstimate}+</span></div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 no-print">
        <button
          onClick={handlePrint}
          className="flex-1 bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
        >
          🖨️ Print Analysis
        </button>
        <button
          onClick={handleExport}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
        >
          📥 Export JSON
        </button>
      </div>
    </div>
  );
}
