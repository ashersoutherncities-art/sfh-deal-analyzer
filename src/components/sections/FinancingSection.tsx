'use client';

import { HardMoneyInputs, RefinanceInputs } from '@/types/deal';
import InputField from '@/components/ui/InputField';
import SectionCard from '@/components/ui/SectionCard';
import { formatCurrency } from '@/lib/calculations';

interface Props {
  hardMoney: HardMoneyInputs;
  refinance: RefinanceInputs;
  onHardMoneyChange: (data: HardMoneyInputs) => void;
  onRefinanceChange: (data: RefinanceInputs) => void;
  hardMoneyLoanAmount: number;
  hardMoneyPoints: number;
  monthlyPayment: number;
  totalInterestCost: number;
  newLoanAmount: number;
  cashOutAvailable: number;
  monthlyRefiPayment: number;
  refiBreakEvenMonths: number;
}

export default function FinancingSection({
  hardMoney, refinance, onHardMoneyChange, onRefinanceChange,
  hardMoneyLoanAmount, hardMoneyPoints, monthlyPayment, totalInterestCost,
  newLoanAmount, cashOutAvailable, monthlyRefiPayment, refiBreakEvenMonths,
}: Props) {
  const updateHM = (field: keyof HardMoneyInputs, value: string | number) => {
    onHardMoneyChange({ ...hardMoney, [field]: value });
  };

  const updateRefi = (field: keyof RefinanceInputs, value: string | number | boolean) => {
    onRefinanceChange({ ...refinance, [field]: value });
  };

  return (
    <div className="space-y-4">
      <SectionCard title="Hard Money Loan" icon="💰">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
          <InputField label="Loan-to-Value %" value={hardMoney.loanAmountPct} onChange={(v) => updateHM('loanAmountPct', v)} suffix="%" step={1} />
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">LTV Basis</label>
            <select
              value={hardMoney.ltvBasis}
              onChange={(e) => updateHM('ltvBasis', e.target.value)}
              className="w-full border border-gray-300 rounded-lg py-2 px-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="arv">After Repair Value (ARV)</option>
              <option value="purchase">Purchase Price</option>
            </select>
          </div>
          <InputField label="Interest Rate (Annual)" value={hardMoney.interestRate} onChange={(v) => updateHM('interestRate', v)} suffix="%" step={0.25} />
          <InputField label="Points" value={hardMoney.points} onChange={(v) => updateHM('points', v)} suffix="pts" step={0.5} />
          <InputField label="Term (Months)" value={hardMoney.termMonths} onChange={(v) => updateHM('termMonths', v)} suffix="mo" step={1} />
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">Amortization Type</label>
            <select
              value={hardMoney.amortizationType}
              onChange={(e) => updateHM('amortizationType', e.target.value)}
              className="w-full border border-gray-300 rounded-lg py-2 px-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="interest-only">Interest Only</option>
              <option value="amortizing">Fully Amortizing</option>
            </select>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-3">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500">Loan Amount</p>
            <p className="text-lg font-bold text-gray-800">{formatCurrency(hardMoneyLoanAmount)}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500">Points Cost</p>
            <p className="text-lg font-bold text-gray-800">{formatCurrency(hardMoneyPoints)}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500">Monthly Payment</p>
            <p className="text-lg font-bold text-blue-600">{formatCurrency(monthlyPayment)}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500">Total Interest Cost</p>
            <p className="text-lg font-bold text-red-600">{formatCurrency(totalInterestCost)}</p>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Cash-Out Refinance (BRRRR)" icon="🔄">
        <div className="mb-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                checked={refinance.enabled}
                onChange={(e) => updateRefi('enabled', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </div>
            <span className="text-sm font-medium text-gray-700">Enable Refinance Analysis</span>
          </label>
        </div>

        {refinance.enabled && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
              <InputField label="New Loan % of ARV" value={refinance.newLoanAmountPct} onChange={(v) => updateRefi('newLoanAmountPct', v)} suffix="%" step={1} />
              <InputField label="New Interest Rate" value={refinance.newInterestRate} onChange={(v) => updateRefi('newInterestRate', v)} suffix="%" step={0.125} />
              <InputField label="New Term (Years)" value={refinance.newTermYears} onChange={(v) => updateRefi('newTermYears', v)} suffix="yr" step={1} />
              <InputField label="Refinance Costs" value={refinance.refinanceCosts} onChange={(v) => updateRefi('refinanceCosts', v)} prefix="$" />
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">New Loan Amount</p>
                <p className="text-lg font-bold text-gray-800">{formatCurrency(newLoanAmount)}</p>
              </div>
              <div className="bg-emerald-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Cash Out Available</p>
                <p className="text-lg font-bold text-emerald-600">{formatCurrency(cashOutAvailable)}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Monthly Payment</p>
                <p className="text-lg font-bold text-blue-600">{formatCurrency(monthlyRefiPayment)}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Break-Even</p>
                <p className="text-lg font-bold text-gray-800">
                  {refiBreakEvenMonths === -1 ? 'Never' : `${refiBreakEvenMonths} months`}
                </p>
              </div>
            </div>
          </>
        )}
      </SectionCard>
    </div>
  );
}
