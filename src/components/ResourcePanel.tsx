import { DollarSign, Leaf, Users, Wrench, TrendingUp } from 'lucide-react';
import { PlayerResources } from '../App';

interface ResourcePanelProps {
  resources: PlayerResources;
}

export default function ResourcePanel({ resources }: ResourcePanelProps) {
  const resourceItems = [
    { label: 'Budget', value: `${resources.budget}€`, icon: DollarSign, color: 'text-green-600', bgColor: 'bg-green-50' },
    { label: 'Durabilité', value: resources.durabilityPoints, icon: Leaf, color: 'text-emerald-600', bgColor: 'bg-emerald-50' },
    { label: 'Inclusion', value: resources.inclusionPoints, icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { label: 'Pièces détachées', value: resources.spareParts, icon: Wrench, color: 'text-orange-600', bgColor: 'bg-orange-50' },
    { label: 'Niveau', value: resources.competenceLevel, icon: TrendingUp, color: 'text-purple-600', bgColor: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-3">
      <h2 className="text-slate-700 mb-4">Vos Ressources</h2>
      {resourceItems.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className={`${item.bgColor} rounded-lg p-3 flex items-center gap-3`}>
            <div className={`${item.color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-slate-600">{item.label}</p>
              <p className={`${item.color}`}>{item.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
