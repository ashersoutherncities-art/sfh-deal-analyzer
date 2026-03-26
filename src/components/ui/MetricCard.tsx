'use client';

interface MetricCardProps {
  label: string;
  value: string;
  sublabel?: string;
  color?: 'green' | 'red' | 'blue' | 'amber' | 'default';
  large?: boolean;
}

const colorClasses = {
  green: 'bg-emerald-50 border-emerald-200 text-emerald-700',
  red: 'bg-red-50 border-red-200 text-red-700',
  blue: 'bg-blue-50 border-blue-200 text-blue-700',
  amber: 'bg-amber-50 border-amber-200 text-amber-700',
  default: 'bg-white border-gray-200 text-gray-700',
};

export default function MetricCard({ label, value, sublabel, color = 'default', large = false }: MetricCardProps) {
  return (
    <div className={`rounded-xl border-2 p-4 ${colorClasses[color]} transition-all hover:shadow-md`}>
      <p className="text-xs font-semibold uppercase tracking-wide opacity-70">{label}</p>
      <p className={`font-bold mt-1 ${large ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'}`}>{value}</p>
      {sublabel && <p className="text-xs mt-1 opacity-60">{sublabel}</p>}
    </div>
  );
}
