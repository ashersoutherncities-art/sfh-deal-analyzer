'use client';

import { RentalInputs } from '@/types/deal';
import InputField from '@/components/ui/InputField';
import SectionCard from '@/components/ui/SectionCard';
import { formatCurrency } from '@/lib/calculations';

interface Props {
  data: RentalInputs;
  onChange: (data: RentalInputs) => void;
  effectiveGrossIncome: number;
  totalOperatingExpenses: number;
  netMonthlyCashflow: number;
  annualNOI: number;
}

export default function RentalSection({
  data, onChange, effectiveGrossIncome, totalOperatingExpenses, netMonthlyCashflow, annualNOI,
}: Props) {
  const update = (field: keyof RentalInputs, value: number) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <SectionCard title="Rental Income" icon="🏘️">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
          <InputField label="Estimated Monthly Rent" value={data.monthlyRent} onChange={(v) => update('monthlyRent', v)} prefix="$" />
          <InputField label="Vacancy Rate" value={data.vacancyRate} onChange={(v) => update('vacancyRate', v)} suffix="%" step={1} />
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
          <span className="text-sm text-gray-600">Effective Gross Income</span>
          <span className="text-lg font-bold text-blue-600">{formatCurrency(effectiveGrossIncome)}/mo</span>
        </div>
      </SectionCard>

      <SectionCard title="Operating Expenses" icon="📉">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
          <InputField label="Property Management" value={data.propertyManagementPct} onChange={(v) => update('propertyManagementPct', v)} suffix="% of rent" step={1} />
          <InputField label="Maintenance/Repairs" value={data.maintenancePct} onChange={(v) => update('maintenancePct', v)} suffix="% of value" step={0.25} />
          <InputField label="Insurance" value={data.insurancePct} onChange={(v) => update('insurancePct', v)} suffix="% of value" step={0.1} />
          <InputField label="Annual Property Tax" value={data.annualPropertyTax} onChange={(v) => update('annualPropertyTax', v)} prefix="$" />
          <InputField label="HOA Fees (Monthly)" value={data.hoaMonthly} onChange={(v) => update('hoaMonthly', v)} prefix="$" />
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
          <span className="text-sm text-gray-600">Total Monthly OpEx</span>
          <span className="text-lg font-bold text-red-600">{formatCurrency(totalOperatingExpenses)}/mo</span>
        </div>
      </SectionCard>

      <div className="grid grid-cols-2 gap-3">
        <div className={`rounded-xl p-4 ${netMonthlyCashflow >= 0 ? 'bg-emerald-600' : 'bg-red-600'} text-white`}>
          <p className="text-xs font-semibold uppercase tracking-wide opacity-80">Net Monthly Cashflow</p>
          <p className="text-2xl font-bold mt-1">{formatCurrency(netMonthlyCashflow)}</p>
        </div>
        <div className="bg-blue-600 text-white rounded-xl p-4">
          <p className="text-xs font-semibold uppercase tracking-wide opacity-80">Annual NOI</p>
          <p className="text-2xl font-bold mt-1">{formatCurrency(annualNOI)}</p>
        </div>
      </div>
    </div>
  );
}
