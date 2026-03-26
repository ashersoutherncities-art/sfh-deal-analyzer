'use client';

import { ProjectInputs, CalculatedResults } from '@/types/deal';
import InputField from '@/components/ui/InputField';
import SectionCard from '@/components/ui/SectionCard';
import MetricCard from '@/components/ui/MetricCard';
import { formatPercent } from '@/lib/calculations';

interface Props {
  project: ProjectInputs;
  onProjectChange: (data: ProjectInputs) => void;
  results: CalculatedResults;
}

export default function ReturnsSection({ project, onProjectChange, results }: Props) {
  const updateProject = (field: keyof ProjectInputs, value: number) => {
    onProjectChange({ ...project, [field]: value });
  };

  return (
    <div className="space-y-4">
      <SectionCard title="Project Details" icon="📅">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
          <InputField label="Project Timeline" value={project.timelineMonths} onChange={(v) => updateProject('timelineMonths', v)} suffix="months" step={1} />
          <InputField label="Est. Credit Score Required" value={project.creditScoreEstimate} onChange={(v) => updateProject('creditScoreEstimate', v)} step={10} />
        </div>
      </SectionCard>

      <SectionCard title="Investment Returns" icon="📈">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <MetricCard
            label="Unlevered Return"
            value={formatPercent(results.unleveredReturn)}
            sublabel="All-cash basis"
            color={results.unleveredReturn > 20 ? 'green' : results.unleveredReturn > 10 ? 'amber' : 'red'}
          />
          <MetricCard
            label="Levered Return"
            value={formatPercent(results.leveredReturn)}
            sublabel="On cash invested"
            color={results.leveredReturn > 30 ? 'green' : results.leveredReturn > 15 ? 'amber' : 'red'}
          />
          <MetricCard
            label="Cash-on-Cash"
            value={formatPercent(results.cashOnCashReturn)}
            sublabel="Annual cashflow / cash in"
            color={results.cashOnCashReturn > 12 ? 'green' : results.cashOnCashReturn > 8 ? 'amber' : 'red'}
          />
          <MetricCard
            label="Equity Multiple"
            value={`${results.equityMultiple.toFixed(2)}x`}
            sublabel="Total return / invested"
            color={results.equityMultiple > 1.5 ? 'green' : results.equityMultiple > 1.2 ? 'amber' : 'red'}
          />
          <MetricCard
            label="Cap Rate"
            value={formatPercent(results.capRate)}
            sublabel="NOI / Property Value"
            color={results.capRate > 8 ? 'green' : results.capRate > 5 ? 'amber' : 'red'}
          />
          <MetricCard
            label="Timeline"
            value={`${project.timelineMonths} mo`}
            sublabel={`~${Math.round(project.timelineMonths * 30.44)} days`}
            color="blue"
          />
        </div>
      </SectionCard>
    </div>
  );
}
