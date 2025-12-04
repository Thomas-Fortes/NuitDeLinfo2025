import { useState } from 'react';
import { ArrowLeft, Battery, Smartphone, Cable, Wifi, RefreshCw, Trash2, Check, Trophy } from 'lucide-react';
import GameResult from './GameResult';
import { PlayerResources } from '../App';

interface RefurbishGameProps {
  onBack: () => void;
  onComplete: (reward: Partial<PlayerResources>) => void;
  resources: PlayerResources;
  isCompleted: boolean;
}

interface RefurbishAction {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  cost: number;
  spareParts: number;
  value: number;
  selected: boolean;
  mandatory: boolean;
}

const ACTIONS: RefurbishAction[] = [
  { id: '1', name: 'Batterie', icon: Battery, description: 'Remplacer la batterie défectueuse', cost: 40, spareParts: 1, value: 100, selected: false, mandatory: true },
  { id: '2', name: 'Écran', icon: Smartphone, description: 'Réparer les pixels morts', cost: 30, spareParts: 1, value: 80, selected: false, mandatory: false },
  { id: '3', name: 'Chargeur', icon: Cable, description: 'Nouveau chargeur compatible', cost: 15, spareParts: 1, value: 40, selected: false, mandatory: false },
  { id: '4', name: 'Port USB', icon: Cable, description: 'Réparer le port de charge', cost: 20, spareParts: 1, value: 50, selected: false, mandatory: true },
  { id: '5', name: 'Carte WiFi', icon: Wifi, description: 'Remplacer la carte WiFi', cost: 25, spareParts: 1, value: 60, selected: false, mandatory: false },
  { id: '6', name: 'Mise à jour OS', icon: RefreshCw, description: 'Installer Linux/Android optimisé', cost: 0, spareParts: 0, value: 50, selected: false, mandatory: true },
  { id: '7', name: 'Nettoyage données', icon: Trash2, description: 'Effacement sécurisé', cost: 0, spareParts: 0, value: 30, selected: false, mandatory: true },
];

export default function RefurbishGame({ onBack, onComplete, resources, isCompleted }: RefurbishGameProps) {
  const [actions, setActions] = useState<RefurbishAction[]>(ACTIONS);
  const [showResult, setShowResult] = useState(false);

  // If mission is already completed, show completion screen
  if (isCompleted) {
    return (
      <div className="h-screen flex flex-col bg-gradient-to-br from-orange-50 to-amber-50">
        <header className="bg-orange-700 text-white p-4 shadow-lg">
          <div className="container mx-auto flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-orange-600 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-xl">Reconditionner une tablette</h1>
              <p className="text-orange-200 text-sm">Mission déjà complétée</p>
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
              className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              Retour au menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  const toggleAction = (id: string) => {
    setActions(prev =>
      prev.map(action =>
        action.id === id ? { ...action, selected: !action.selected } : action
      )
    );
  };

  const calculateStats = () => {
    const selectedActions = actions.filter(a => a.selected);
    const totalCost = selectedActions.reduce((sum, a) => sum + a.cost, 0);
    const totalParts = selectedActions.reduce((sum, a) => sum + a.spareParts, 0);
    const totalValue = selectedActions.reduce((sum, a) => sum + a.value, 0);
    const mandatoryComplete = actions.filter(a => a.mandatory).every(a => a.selected);
    
    return { totalCost, totalParts, totalValue, mandatoryComplete };
  };

  const handleValidate = () => {
    const { totalCost, totalParts, totalValue, mandatoryComplete } = calculateStats();
    const canAfford = resources.budget >= totalCost && resources.spareParts >= totalParts;
    
    setShowResult(true);
    
    if (mandatoryComplete && canAfford) {
      const profit = totalValue - totalCost;
      onComplete({
        budget: profit,
        spareParts: -totalParts,
        durabilityPoints: 120,
        inclusionPoints: 80,
        competenceLevel: 3,
      });
    }
  };

  const { totalCost, totalParts, totalValue, mandatoryComplete } = calculateStats();
  const canAfford = resources.budget >= totalCost && resources.spareParts >= totalParts;
  const profit = totalValue - totalCost;

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Header */}
      <header className="bg-orange-700 text-white p-4 shadow-lg">
        <div className="container mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-orange-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl">Reconditionner une tablette</h1>
            <p className="text-orange-200 text-sm">Choisissez les opérations rentables</p>
          </div>
          <div className="flex gap-4 text-sm">
            <div className="bg-orange-600 px-4 py-2 rounded-lg">
              <p className="text-orange-200">Budget</p>
              <p>{resources.budget}€</p>
            </div>
            <div className="bg-orange-600 px-4 py-2 rounded-lg">
              <p className="text-orange-200">Pièces</p>
              <p>{resources.spareParts}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Actions list */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-slate-700 mb-4">Opérations disponibles</h2>
                <div className="space-y-3">
                  {actions.map(action => {
                    const Icon = action.icon;
                    return (
                      <div
                        key={action.id}
                        className={`border-2 rounded-lg p-4 transition-all cursor-pointer ${
                          action.selected
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-slate-200 bg-white hover:border-orange-300'
                        }`}
                        onClick={() => toggleAction(action.id)}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-lg ${
                            action.selected ? 'bg-orange-200' : 'bg-slate-100'
                          }`}>
                            <Icon className={`w-6 h-6 ${
                              action.selected ? 'text-orange-700' : 'text-slate-600'
                            }`} />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-sm text-slate-800">{action.name}</h3>
                              {action.mandatory && (
                                <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">
                                  Obligatoire
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 mb-2">{action.description}</p>
                            
                            <div className="flex gap-4 text-xs">
                              <span className="text-red-600">
                                Coût : {action.cost}€
                                {action.spareParts > 0 && ` + ${action.spareParts} pièce(s)`}
                              </span>
                              <span className="text-green-600">
                                Valeur : +{action.value}€
                              </span>
                            </div>
                          </div>
                          
                          <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                            action.selected
                              ? 'bg-orange-500 border-orange-500'
                              : 'border-slate-300'
                          }`}>
                            {action.selected && <Check className="w-4 h-4 text-white" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Summary panel */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-slate-700 mb-4">Récapitulatif</h2>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-sm text-slate-600">Coût total</span>
                    <span className={`${
                      canAfford ? 'text-slate-800' : 'text-red-600'
                    }`}>
                      {totalCost}€
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-sm text-slate-600">Pièces utilisées</span>
                    <span className={`${
                      resources.spareParts >= totalParts ? 'text-slate-800' : 'text-red-600'
                    }`}>
                      {totalParts}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-sm text-slate-600">Valeur ajoutée</span>
                    <span className="text-green-600">{totalValue}€</span>
                  </div>
                  
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-slate-700">Profit estimé</span>
                    <span className={`text-lg ${
                      profit > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {profit > 0 ? '+' : ''}{profit}€
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-sm text-slate-700 mb-3">Statut</h3>
                <div className="space-y-2">
                  <div className={`flex items-center gap-2 text-xs ${
                    mandatoryComplete ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${
                      mandatoryComplete ? 'bg-green-500' : 'bg-red-500'
                    }`} />
                    {mandatoryComplete ? 'Actions obligatoires complètes' : 'Actions obligatoires manquantes'}
                  </div>
                  
                  <div className={`flex items-center gap-2 text-xs ${
                    canAfford ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${
                      canAfford ? 'bg-green-500' : 'bg-red-500'
                    }`} />
                    {canAfford ? 'Ressources suffisantes' : 'Ressources insuffisantes'}
                  </div>
                </div>
              </div>

              <button
                onClick={handleValidate}
                disabled={!mandatoryComplete || !canAfford}
                className="w-full px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Valider le reconditionnement
              </button>
            </div>
          </div>
        </div>
      </div>

      {showResult && (
        <GameResult
          isSuccess={mandatoryComplete && canAfford}
          title={mandatoryComplete && canAfford ? 'Reconditionnement réussi !' : 'Reconditionnement impossible'}
          message={
            mandatoryComplete && canAfford
              ? `La tablette a été reconditionnée avec succès ! Profit réalisé : ${profit}€. Elle peut maintenant être réutilisée ou revendue.`
              : 'Les opérations obligatoires n\'ont pas été effectuées ou vous n\'avez pas les ressources nécessaires.'
          }
          rewards={
            mandatoryComplete && canAfford
              ? [
                  { label: 'Durabilité', value: '+120' },
                  { label: 'Inclusion', value: '+80' },
                  { label: 'Profit', value: `+${profit}€` },
                  { label: 'Niveau', value: '3' },
                ]
              : []
          }
          onClose={() => setShowResult(false)}
          onRetry={() => {
            setActions(ACTIONS);
            setShowResult(false);
          }}
          onBack={onBack}
        />
      )}
    </div>
  );
}