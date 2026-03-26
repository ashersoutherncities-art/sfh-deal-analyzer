'use client';

import { RehabInputs } from '@/types/deal';
import InputField from '@/components/ui/InputField';
import SectionCard from '@/components/ui/SectionCard';
import { formatCurrency } from '@/lib/calculations';

interface Props {
  data: RehabInputs;
  onChange: (data: RehabInputs) => void;
  rehabHoldbackAmount: number;
  totalRehabCost: number;
}

export default function RehabSection({ data, onChange, rehabHoldbackAmount, totalRehabCost }: Props) {
  const update = (field: keyof RehabInputs, value: number) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <SectionCard title="Renovation Costs" icon="🔨">
        <InputField label="Total Renovation Cost" value={data.renovationCost} onChange={(v) => update('renovationCost', v)} prefix="$" />
        <InputField
          label="Rehab Holdback %"
          value={data.rehabHoldbackPct}
          onChange={(v) => update('rehabHoldbackPct', v)}
          suffix="%"
          step={1}
          tooltip="Percentage of rehab funds held back by lender until work is complete"
        />
        <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Holdback Amount</span>
            <span className="font-semibold text-amber-600">{formatCurrency(rehabHoldbackAmount)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Released at Completion</span>
            <span className="font-semibold text-green-600">{formatCurrency(rehabHoldbackAmount)}</span>
          </div>
        </div>
      </SectionCard>

      <div className="bg-amber-600 text-white rounded-xl p-4 flex justify-between items-center">
        <span className="font-semibold text-lg">Total Rehab Cost</span>
        <span className="font-bold text-2xl">{formatCurrency(totalRehabCost)}</span>
      </div>
    </div>
  );
}
