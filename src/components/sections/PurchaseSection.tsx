'use client';

import { PurchaseInputs } from '@/types/deal';
import InputField from '@/components/ui/InputField';
import SectionCard from '@/components/ui/SectionCard';
import { formatCurrency } from '@/lib/calculations';

interface Props {
  data: PurchaseInputs;
  onChange: (data: PurchaseInputs) => void;
  totalClosingCosts: number;
  totalLenderFees: number;
  totalBrokerFees: number;
  totalPurchaseCost: number;
}

export default function PurchaseSection({ data, onChange, totalClosingCosts, totalLenderFees, totalBrokerFees, totalPurchaseCost }: Props) {
  const update = (field: keyof PurchaseInputs, value: number) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <SectionCard title="Purchase Price" icon="🏠">
        <InputField label="Purchase Price" value={data.purchasePrice} onChange={(v) => update('purchasePrice', v)} prefix="$" />
      </SectionCard>

      <SectionCard title="Closing Costs" icon="📋">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
          <InputField label="Prorated Interest" value={data.proratedInterest} onChange={(v) => update('proratedInterest', v)} prefix="$" />
          <InputField label="Attorney Fees" value={data.attorneyFees} onChange={(v) => update('attorneyFees', v)} prefix="$" />
          <InputField label="Title Insurance" value={data.titleInsurance} onChange={(v) => update('titleInsurance', v)} prefix="$" />
          <InputField label="Recording Fees" value={data.recordingFees} onChange={(v) => update('recordingFees', v)} prefix="$" />
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
          <span className="text-sm font-medium text-gray-600">Total Closing Costs</span>
          <span className="text-lg font-bold text-blue-600">{formatCurrency(totalClosingCosts)}</span>
        </div>
      </SectionCard>

      <SectionCard title="Lender Fees" icon="🏦">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
          <InputField label="Origination Fee" value={data.originationFee} onChange={(v) => update('originationFee', v)} suffix="%" step={0.25} />
          <InputField label="Underwriting Fee" value={data.underwritingFee} onChange={(v) => update('underwritingFee', v)} prefix="$" />
          <InputField label="Appraisal Fee" value={data.appraisalFee} onChange={(v) => update('appraisalFee', v)} prefix="$" />
          <InputField label="Processing Fee" value={data.processingFee} onChange={(v) => update('processingFee', v)} prefix="$" />
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
          <span className="text-sm font-medium text-gray-600">Total Lender Fees</span>
          <span className="text-lg font-bold text-blue-600">{formatCurrency(totalLenderFees)}</span>
        </div>
      </SectionCard>

      <SectionCard title="Mortgage Broker Fees" icon="🤝">
        <InputField label="Broker Fee" value={data.mortgageBrokerFee} onChange={(v) => update('mortgageBrokerFee', v)} suffix="%" step={0.25} />
        <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
          <span className="text-sm font-medium text-gray-600">Total Broker Fees</span>
          <span className="text-lg font-bold text-blue-600">{formatCurrency(totalBrokerFees)}</span>
        </div>
      </SectionCard>

      <div className="bg-blue-600 text-white rounded-xl p-4 flex justify-between items-center">
        <span className="font-semibold text-lg">Total Purchase Cost</span>
        <span className="font-bold text-2xl">{formatCurrency(totalPurchaseCost)}</span>
      </div>
    </div>
  );
}
