import { ArrowLeft, Wrench, HardDrive, Cpu, MemoryStick, Cable, Battery } from 'lucide-react';
import { PlayerResources } from '../App';

interface InventoryPanelProps {
  resources: PlayerResources;
  onBack: () => void;
}

interface InventoryItem {
  id: string;
  name: string;
  icon: React.ElementType;
  quantity: number;
  description: string;
}

export default function InventoryPanel({ resources, onBack }: InventoryPanelProps) {
  const items: InventoryItem[] = [
    { id: '1', name: 'Pièces détachées', icon: Wrench, quantity: resources.spareParts, description: 'Pièces universelles pour réparations' },
    { id: '2', name: 'Disques SSD', icon: HardDrive, quantity: 2, description: 'Stockage de remplacement' },
    { id: '3', name: 'Modules RAM', icon: MemoryStick, quantity: 3, description: 'Mémoire vive 8GB' },
    { id: '4', name: 'Processeurs', icon: Cpu, quantity: 1, description: 'CPU de récupération' },
    { id: '5', name: 'Câbles divers', icon: Cable, quantity: 10, description: 'SATA, USB, alimentation' },
    { id: '6', name: 'Batteries', icon: Battery, quantity: 2, description: 'Pour portables et tablettes' },
  ];

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-100 to-slate-200">
      {/* Header */}
      <header className="bg-slate-800 text-white p-4 shadow-lg">
        <div className="container mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl">Inventaire</h1>
            <p className="text-slate-300 text-sm">Vos pièces et composants disponibles</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="container mx-auto max-w-4xl">
          {/* Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-slate-700 mb-4">Résumé des ressources</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                <p className="text-sm text-green-700 mb-1">Budget</p>
                <p className="text-2xl text-green-800">{resources.budget}€</p>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-center">
                <p className="text-sm text-emerald-700 mb-1">Durabilité</p>
                <p className="text-2xl text-emerald-800">{resources.durabilityPoints}</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                <p className="text-sm text-blue-700 mb-1">Inclusion</p>
                <p className="text-2xl text-blue-800">{resources.inclusionPoints}</p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                <p className="text-sm text-purple-700 mb-1">Niveau</p>
                <p className="text-2xl text-purple-800">{resources.competenceLevel}</p>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-slate-700 mb-6">Composants et pièces</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {items.map(item => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="border-2 border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-slate-100 rounded-lg">
                        <Icon className="w-8 h-8 text-slate-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm text-slate-800 mb-1">{item.name}</h3>
                        <p className="text-xs text-slate-500 mb-2">{item.description}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-600">Quantité :</span>
                          <span className="px-2 py-1 bg-slate-700 text-white text-xs rounded">
                            {item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tips */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-blue-800 mb-2">💡 Conseil</h3>
            <p className="text-sm text-blue-700">
              Complétez les mini-jeux pour obtenir plus de ressources et débloquer de nouvelles pièces. 
              Les pièces détachées sont essentielles pour réparer et reconditionner le matériel.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
