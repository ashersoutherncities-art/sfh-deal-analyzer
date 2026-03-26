'use client';

import { useState, useMemo } from 'react';
import { DealInputs } from '@/types/deal';
import { calculateDeal, getDefaultInputs } from '@/lib/calculations';
import PurchaseSection from '@/components/sections/PurchaseSection';
import RehabSection from '@/components/sections/RehabSection';
import FinancingSection from '@/components/sections/FinancingSection';
import ValuationSection from '@/components/sections/ValuationSection';
import RentalSection from '@/components/sections/RentalSection';
import ReturnsSection from '@/components/sections/ReturnsSection';
import SummaryDashboard from '@/components/sections/SummaryDashboard';

const tabs = [
  { id: 'summary', label: 'Summary', icon: '📊' },
  { id: 'purchase', label: 'Purchase', icon: '🏠' },
  { id: 'rehab', label: 'Rehab', icon: '🔨' },
  { id: 'financing', label: 'Financing', icon: '💰' },
  { id: 'valuation', label: 'Valuation', icon: '📈' },
  { id: 'rental', label: 'Rental', icon: '🏘️' },
  { id: 'returns', label: 'Returns', icon: '🎯' },
] as const;

type TabId = typeof tabs[number]['id'];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('summary');
  const [inputs, setInputs] = useState<DealInputs>(getDefaultInputs());

  const results = useMemo(() => calculateDeal(inputs), [inputs]);

  const updateInputs = <K extends keyof DealInputs>(section: K, data: DealInputs[K]) => {
    setInputs((prev) => ({ ...prev, [section]: data }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">SFH Deal Analyzer</h1>
              <p className="text-xs text-gray-500">Southern Cities Enterprises</p>
            </div>
            <button
              onClick={() => {
                if (confirm('Reset all inputs to defaults?')) {
                  setInputs(getDefaultInputs());
                }
              }}
              className="text-sm text-gray-500 hover:text-red-600 transition-colors no-print"
            >
              ↺ Reset
            </button>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-[57px] z-40 no-print">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex overflow-x-auto scrollbar-hide -mb-px">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span>{tab.icon}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        {activeTab === 'summary' && (
          <SummaryDashboard inputs={inputs} results={results} />
        )}

        {activeTab === 'purchase' && (
          <PurchaseSection
            data={inputs.purchase}
            onChange={(data) => updateInputs('purchase', data)}
            totalClosingCosts={results.totalClosingCosts}
            totalLenderFees={results.totalLenderFees}
            totalBrokerFees={results.totalBrokerFees}
            totalPurchaseCost={results.totalPurchaseCost}
          />
        )}

        {activeTab === 'rehab' && (
          <RehabSection
            data={inputs.rehab}
            onChange={(data) => updateInputs('rehab', data)}
            rehabHoldbackAmount={results.rehabHoldbackAmount}
            totalRehabCost={results.totalRehabCost}
          />
        )}

        {activeTab === 'financing' && (
          <FinancingSection
            hardMoney={inputs.hardMoney}
            refinance={inputs.refinance}
            onHardMoneyChange={(data) => updateInputs('hardMoney', data)}
            onRefinanceChange={(data) => updateInputs('refinance', data)}
            hardMoneyLoanAmount={results.hardMoneyLoanAmount}
            hardMoneyPoints={results.hardMoneyPoints}
            monthlyPayment={results.monthlyPayment}
            totalInterestCost={results.totalInterestCost}
            newLoanAmount={results.newLoanAmount}
            cashOutAvailable={results.cashOutAvailable}
            monthlyRefiPayment={results.monthlyRefiPayment}
            refiBreakEvenMonths={results.refiBreakEvenMonths}
          />
        )}

        {activeTab === 'valuation' && (
          <ValuationSection
            data={inputs.valuation}
            onChange={(data) => updateInputs('valuation', data)}
            effectiveARV={results.effectiveARV}
            purchasePrice={inputs.purchase.purchasePrice}
          />
        )}

        {activeTab === 'rental' && (
          <RentalSection
            data={inputs.rental}
            onChange={(data) => updateInputs('rental', data)}
            effectiveGrossIncome={results.effectiveGrossIncome}
            totalOperatingExpenses={results.totalOperatingExpenses}
            netMonthlyCashflow={results.netMonthlyCashflow}
            annualNOI={results.annualNOI}
          />
        )}

        {activeTab === 'returns' && (
          <ReturnsSection
            project={inputs.project}
            onProjectChange={(data) => updateInputs('project', data)}
            results={results}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-4 mt-8 no-print">
        <div className="max-w-5xl mx-auto px-4 text-center text-xs text-gray-400">
          SFH Deal Analyzer &copy; {new Date().getFullYear()} Southern Cities Enterprises
        </div>
      </footer>
    </div>
  );
}
