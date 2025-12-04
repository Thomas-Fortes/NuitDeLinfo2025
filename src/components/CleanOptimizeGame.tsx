import { useState } from 'react';
import { ArrowLeft, Fan, Flame, Cable, Monitor, Usb, FileX, Package, Trophy } from 'lucide-react';
import GameResult from './GameResult';
import { PlayerResources } from '../App';

interface CleanOptimizeGameProps {
  onBack: () => void;
  onComplete: (reward: Partial<PlayerResources>) => void;
  isCompleted: boolean;
}

interface CleanItem {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  needsCleaning: boolean;
  cleaned: boolean;
  x: number;
  y: number;
}

const CLEAN_ITEMS: CleanItem[] = [
  { id: '1', name: 'Ventilateur poussiéreux', icon: Fan, description: 'Nettoyer la poussière', needsCleaning: true, cleaned: false, x: 25, y: 20 },
  { id: '2', name: 'Radiateur encrassé', icon: Flame, description: 'Éliminer l\'encrassement', needsCleaning: true, cleaned: false, x: 60, y: 25 },
  { id: '3', name: 'Câbles mal rangés', icon: Cable, description: 'Organiser les câbles', needsCleaning: true, cleaned: false, x: 40, y: 50 },
  { id: '4', name: 'Écran sale', icon: Monitor, description: 'Nettoyer l\'écran', needsCleaning: true, cleaned: false, x: 70, y: 60 },
  { id: '5', name: 'Ports USB obstrués', icon: Usb, description: 'Dégager les ports', needsCleaning: true, cleaned: false, x: 30, y: 70 },
  { id: '6', name: 'Fichiers temporaires', icon: FileX, description: 'Supprimer les fichiers', needsCleaning: true, cleaned: false, x: 15, y: 45 },
  { id: '7', name: 'Logiciels inutiles', icon: Package, description: 'Désinstaller', needsCleaning: true, cleaned: false, x: 80, y: 35 },
];

export default function CleanOptimizeGame({ onBack, onComplete, isCompleted }: CleanOptimizeGameProps) {
  const [items, setItems] = useState<CleanItem[]>(CLEAN_ITEMS);
  const [showResult, setShowResult] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CleanItem | null>(null);

  // If mission is already completed, show completion screen
  if (isCompleted) {
    return (
      <div className="h-screen flex flex-col bg-gradient-to-br from-cyan-50 to-teal-50">
        <header className="bg-cyan-700 text-white p-4 shadow-lg">
          <div className="container mx-auto flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-cyan-600 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-xl">Nettoyer et optimiser</h1>
              <p className="text-cyan-200 text-sm">Mission déjà complétée</p>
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
              className="px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
            >
              Retour au menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleClean = (id: string) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, cleaned: true } : item
      )
    );
    setSelectedItem(null);
  };

  const handleValidate = () => {
    const allCleaned = items.filter(i => i.needsCleaning).every(i => i.cleaned);
    setShowResult(true);
    
    if (allCleaned) {
      onComplete({
        durabilityPoints: 80,
        budget: 20,
        spareParts: 2, // Récompense de 2 pièces détachées
        competenceLevel: 2,
      });
    }
  };

  const cleanedCount = items.filter(i => i.needsCleaning && i.cleaned).length;
  const totalToClean = items.filter(i => i.needsCleaning).length;
  const isComplete = cleanedCount === totalToClean;

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-cyan-50 to-teal-50">
      {/* Header */}
      <header className="bg-cyan-700 text-white p-4 shadow-lg">
        <div className="container mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-cyan-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl">Nettoyer et optimiser</h1>
            <p className="text-cyan-200 text-sm">Cliquez sur les éléments pour les nettoyer</p>
          </div>
          <div className="bg-cyan-600 px-4 py-2 rounded-lg">
            <p className="text-cyan-200 text-sm">Progression</p>
            <p className="text-lg">{cleanedCount}/{totalToClean}</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* PC View */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-slate-700 mb-6">Vue de l'ordinateur</h2>
              <div className="relative w-full aspect-video bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg overflow-hidden border-4 border-slate-300">
                {/* Computer representation */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <Monitor className="w-64 h-64 text-slate-400" />
                </div>

                {/* Clickable items */}
                {items.map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                      style={{ left: `${item.x}%`, top: `${item.y}%` }}
                    >
                      <div className="relative">
                        {/* Indicator for items needing cleaning */}
                        {item.needsCleaning && !item.cleaned && (
                          <>
                            <div className="absolute inset-0 bg-red-500 opacity-20 blur-xl rounded-full scale-150 animate-pulse" />
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
                          </>
                        )}
                        
                        {/* Cleaned indicator */}
                        {item.cleaned && (
                          <div className="absolute inset-0 bg-green-500 opacity-20 blur-xl rounded-full scale-150" />
                        )}

                        <div className={`relative p-4 rounded-xl shadow-lg transition-all ${
                          item.cleaned
                            ? 'bg-green-500 text-white'
                            : item.needsCleaning
                            ? 'bg-red-500 text-white group-hover:bg-red-600'
                            : 'bg-slate-300 text-slate-600'
                        }`}>
                          <Icon className="w-6 h-6" />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Item detail panel */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-slate-700 mb-4">Détails</h2>
              
              {selectedItem ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    {(() => {
                      const Icon = selectedItem.icon;
                      return (
                        <div className={`p-3 rounded-lg ${
                          selectedItem.cleaned ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          <Icon className={`w-8 h-8 ${
                            selectedItem.cleaned ? 'text-green-600' : 'text-red-600'
                          }`} />
                        </div>
                      );
                    })()}
                    <div>
                      <h3 className="text-sm text-slate-800">{selectedItem.name}</h3>
                      <p className="text-xs text-slate-500">{selectedItem.description}</p>
                    </div>
                  </div>

                  <div className={`p-3 rounded-lg ${
                    selectedItem.cleaned ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                  }`}>
                    <p className={`text-xs ${
                      selectedItem.cleaned ? 'text-green-700' : 'text-red-700'
                    }`}>
                      {selectedItem.cleaned ? '✓ Nettoyé' : '⚠ Nécessite un nettoyage'}
                    </p>
                  </div>

                  {selectedItem.needsCleaning && !selectedItem.cleaned && (
                    <button
                      onClick={() => handleClean(selectedItem.id)}
                      className="w-full px-4 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
                    >
                      Nettoyer maintenant
                    </button>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Monitor className="w-16 h-16 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-400">
                    Cliquez sur un élément pour voir les détails
                  </p>
                </div>
              )}

              {/* Progress */}
              <div className="mt-6 pt-6 border-t border-slate-200">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-600">Progression</span>
                  <span className="text-slate-700">{Math.round((cleanedCount / totalToClean) * 100)}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-cyan-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(cleanedCount / totalToClean) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Validate button */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleValidate}
              disabled={!isComplete}
              className="px-8 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Valider l'optimisation
            </button>
          </div>
        </div>
      </div>

      {showResult && (
        <GameResult
          isSuccess={isComplete}
          title={isComplete ? 'Optimisation réussie !' : 'Nettoyage incomplet'}
          message={
            isComplete
              ? 'Tous les éléments ont été nettoyés et optimisés. Le PC fonctionne maintenant de manière optimale !'
              : 'Certains éléments n\'ont pas été nettoyés. Continuez le nettoyage pour optimiser le PC.'
          }
          rewards={
            isComplete
              ? [
                  { label: 'Durabilité', value: '+80' },
                  { label: 'Budget', value: '+20€' },
                  { label: 'Pièces détachées', value: '+2' },
                  { label: 'Niveau', value: '2' },
                ]
              : []
          }
          onClose={() => setShowResult(false)}
          onRetry={() => {
            setItems(CLEAN_ITEMS);
            setShowResult(false);
            setSelectedItem(null);
          }}
          onBack={onBack}
        />
      )}
    </div>
  );
}