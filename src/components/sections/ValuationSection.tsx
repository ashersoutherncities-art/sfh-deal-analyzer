'use client';

import { ValuationInputs } from '@/types/deal';
import InputField from '@/components/ui/InputField';
import SectionCard from '@/components/ui/SectionCard';
import { formatCurrency } from '@/lib/calculations';

interface Props {
  data: ValuationInputs;
  onChange: (data: ValuationInputs) => void;
  effectiveARV: number;
  purchasePrice: number;
}

export default function ValuationSection({ data, onChange, effectiveARV, purchasePrice }: Props) {
  const update = (field: keyof ValuationInputs, value: number | boolean) => {
    onChange({ ...data, [field]: value });
  };

  const discountToARV = effectiveARV > 0 ? ((1 - purchasePrice / effectiveARV) * 100) : 0;

  return (
    <div className="space-y-4">
      <SectionCard title="Property Valuation" icon="📊">
        <InputField label="Sales Price / ARV" value={data.salesPrice} onChange={(v) => update('salesPrice', v)} prefix="$" />

        <div className="my-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                checked={data.useUserARV}
                onChange={(e) => update('useUserARV', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </div>
            <span className="text-sm font-medium text-gray-700">Use my own ARV estimate</span>
          </label>
        </div>

        {data.useUserARV && (
          <InputField label="Your Estimated ARV" value={data.userEstimatedARV} onChange={(v) => update('userEstimatedARV', v)} prefix="$" />
        )}

        <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Effective ARV</span>
            <span className="text-xl font-bold text-blue-600">{formatCurrency(effectiveARV)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Purchase Price</span>
            <span className="text-lg font-semibold text-gray-700">{formatCurrency(purchasePrice)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Discount to ARV</span>
            <span className={`text-lg font-bold ${discountToARV >= 30 ? 'text-emerald-600' : discountToARV >= 20 ? 'text-amber-600' : 'text-red-600'}`}>
              {discountToARV.toFixed(1)}%
            </span>
          </div>
          <div className="mt-2">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all ${discountToARV >= 30 ? 'bg-emerald-500' : discountToARV >= 20 ? 'bg-amber-500' : 'bg-red-500'}`}
                style={{ width: `${Math.min(100, Math.max(0, discountToARV))}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>0%</span>
              <span className="text-amber-500">20%</span>
              <span className="text-emerald-500">30%+</span>
              <span>50%</span>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
