import { useState } from 'react';
import { ArrowLeft, HardDrive, Cpu, MemoryStick, Fan, Cable, Zap, Droplet, Trophy } from 'lucide-react';
import GameResult from './GameResult';
import { PlayerResources } from '../App';

interface RepairPCGameProps {
  onBack: () => void;
  onComplete: (reward: Partial<PlayerResources>) => void;
  resources: PlayerResources;
  isCompleted: boolean;
}

interface Component {
  id: string;
  name: string;
  icon: React.ElementType;
  status: 'ok' | 'repair' | 'replace' | 'clean';
  action: 'repair' | 'replace' | 'clean' | null;
  cost: number;
  spareParts: number;
}

const INITIAL_COMPONENTS: Component[] = [
  { id: '1', name: 'Disque dur HDD', icon: HardDrive, status: 'replace', action: null, cost: 50, spareParts: 1 },
  { id: '2', name: 'SSD', icon: HardDrive, status: 'ok', action: null, cost: 0, spareParts: 0 },
  { id: '3', name: 'RAM 8GB', icon: MemoryStick, status: 'clean', action: null, cost: 0, spareParts: 0 },
  { id: '4', name: 'Carte mère', icon: Cpu, status: 'repair', action: null, cost: 20, spareParts: 1 },
  { id: '5', name: 'Alimentation', icon: Zap, status: 'ok', action: null, cost: 0, spareParts: 0 },
  { id: '6', name: 'Ventilateur CPU', icon: Fan, status: 'clean', action: null, cost: 0, spareParts: 0 },
  { id: '7', name: 'Câble SATA', icon: Cable, status: 'replace', action: null, cost: 10, spareParts: 1 },
  { id: '8', name: 'Pâte thermique', icon: Droplet, status: 'replace', action: null, cost: 5, spareParts: 1 },
];

export default function RepairPCGame({ onBack, onComplete, resources, isCompleted }: RepairPCGameProps) {
  const [components, setComponents] = useState<Component[]>(INITIAL_COMPONENTS);
  const [showResult, setShowResult] = useState(false);

  // If mission is already completed, show completion screen
  if (isCompleted) {
    return (
      <div className="h-screen flex flex-col bg-gradient-to-br from-blue-50 to-cyan-50">
        <header className="bg-blue-700 text-white p-4 shadow-lg">
          <div className="container mx-auto flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-blue-600 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-xl">Réparer un PC</h1>
              <p className="text-blue-200 text-sm">Mission déjà complétée</p>
            </div>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center p-8">
          <div className="bg-white rounded-xl shadow-lg p-12 max-w-md text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl text-green-700 mb-4">Mission complétée !</h2>
            <p className="text-slate-600 mb-6">
              Vous avez déjà réussi cette mission. Les récompenses ont été attribuées.
            </p>
            <button
              onClick={onBack}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Retour au menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleAction = (id: string, action: 'repair' | 'replace' | 'clean') => {
    setComponents(prev =>
      prev.map(comp =>
        comp.id === id ? { ...comp, action } : comp
      )
    );
  };

  const calculateCosts = () => {
    let totalCost = 0;
    let totalParts = 0;
    
    components.forEach(comp => {
      if (comp.action) {
        totalCost += comp.cost;
        totalParts += comp.spareParts;
      }
    });
    
    return { totalCost, totalParts };
  };

  const handleValidate = () => {
    const allRepaired = components.every(comp => 
      comp.status === 'ok' || comp.action === comp.status
    );
    
    const { totalCost, totalParts } = calculateCosts();
    
    if (allRepaired && resources.budget >= totalCost && resources.spareParts >= totalParts) {
      setShowResult(true);
      onComplete({
        budget: -totalCost,
        spareParts: -totalParts,
        durabilityPoints: 100,
        competenceLevel: 2,
      });
    } else {
      setShowResult(true);
    }
  };

  const isSuccess = components.every(comp => 
    comp.status === 'ok' || comp.action === comp.status
  );

  const { totalCost, totalParts } = calculateCosts();
  const canAfford = resources.budget >= totalCost && resources.spareParts >= totalParts;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ok': return 'text-green-600';
      case 'repair': return 'text-orange-600';
      case 'replace': return 'text-red-600';
      case 'clean': return 'text-blue-600';
      default: return 'text-slate-600';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'ok': return 'OK';
      case 'repair': return 'À réparer';
      case 'replace': return 'À remplacer';
      case 'clean': return 'À nettoyer';
      default: return '';
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Header */}
      <header className="bg-blue-700 text-white p-4 shadow-lg">
        <div className="container mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-blue-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl">Réparer un PC</h1>
            <p className="text-blue-200 text-sm">Diagnostiquez et réparez les composants défectueux</p>
          </div>
          <div className="flex gap-4 text-sm">
            <div className="bg-blue-600 px-4 py-2 rounded-lg">
              <p className="text-blue-200">Budget</p>
              <p>{resources.budget}€</p>
            </div>
            <div className="bg-blue-600 px-4 py-2 rounded-lg">
              <p className="text-blue-200">Pièces</p>
              <p>{resources.spareParts}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="container mx-auto max-w-5xl">
          {/* PC Diagram */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
            <h2 className="text-slate-700 mb-6">Composants du PC</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {components.map(comp => {
                const Icon = comp.icon;
                return (
                  <div
                    key={comp.id}
                    className="border-2 border-slate-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-slate-100 rounded-lg">
                        <Icon className="w-8 h-8 text-slate-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm text-slate-700 mb-1">{comp.name}</h3>
                        <p className={`text-xs mb-3 ${getStatusColor(comp.status)}`}>
                          État : {getStatusLabel(comp.status)}
                        </p>
                        
                        {comp.status !== 'ok' && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleAction(comp.id, comp.status as any)}
                              className={`flex-1 px-3 py-2 text-xs rounded-lg transition-colors ${
                                comp.action === comp.status
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              {comp.status === 'repair' && 'Réparer'}
                              {comp.status === 'replace' && 'Remplacer'}
                              {comp.status === 'clean' && 'Nettoyer'}
                              {comp.cost > 0 && ` (${comp.cost}€)`}
                            </button>
                          </div>
                        )}
                        
                        {comp.action && (
                          <div className="mt-2 text-xs text-green-600 flex items-center gap-1">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            Action sélectionnée
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-slate-700 mb-4">Récapitulatif</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-sm text-slate-600 mb-1">Coût total</p>
                <p className={`text-2xl ${canAfford ? 'text-slate-800' : 'text-red-600'}`}>{totalCost}€</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-sm text-slate-600 mb-1">Pièces nécessaires</p>
                <p className={`text-2xl ${resources.spareParts >= totalParts ? 'text-slate-800' : 'text-red-600'}`}>{totalParts}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-sm text-slate-600 mb-1">Composants réparés</p>
                <p className="text-2xl text-slate-800">
                  {components.filter(c => c.status === 'ok' || c.action).length}/{components.length}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-center">
            <button
              onClick={handleValidate}
              disabled={!isSuccess || !canAfford}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Valider les réparations
            </button>
          </div>
          
          {!canAfford && (
            <p className="text-center mt-4 text-red-600 text-sm">
              Ressources insuffisantes pour effectuer toutes les réparations
            </p>
          )}
        </div>
      </div>

      {showResult && (
        <GameResult
          isSuccess={isSuccess && canAfford}
          title={isSuccess && canAfford ? 'Réparation réussie !' : 'Réparation incomplète'}
          message={
            isSuccess && canAfford
              ? 'Tous les composants ont été réparés avec succès. Le PC est de nouveau opérationnel !'
              : 'Certains composants n\'ont pas été réparés correctement ou vous n\'avez pas les ressources nécessaires.'
          }
          rewards={
            isSuccess && canAfford
              ? [
                  { label: 'Durabilité', value: '+100' },
                  { label: 'Niveau', value: '2' },
                  { label: 'Budget', value: `-${totalCost}€` },
                ]
              : []
          }
          onClose={() => setShowResult(false)}
          onRetry={() => {
            setComponents(INITIAL_COMPONENTS);
            setShowResult(false);
          }}
          onBack={onBack}
        />
      )}
    </div>
  );
}