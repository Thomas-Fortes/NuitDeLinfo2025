import { useState } from 'react';
import { ArrowLeft, Router, Network, Cable, Monitor, Server, Wifi, AlertTriangle, CheckCircle2, Trophy } from 'lucide-react';
import GameResult from './GameResult';
import { PlayerResources } from '../App';

interface NetworkDiagnosticGameProps {
  onBack: () => void;
  onComplete: (reward: Partial<PlayerResources>) => void;
  isCompleted: boolean;
}

interface NetworkElement {
  id: string;
  name: string;
  icon: React.ElementType;
  hasProblem: boolean;
  problemType: 'cable' | 'config' | 'hardware' | 'signal' | null;
  diagnosed: boolean;
  fixed: boolean;
  x: number;
  y: number;
}

interface Solution {
  id: string;
  label: string;
  elementId: string;
  correct: boolean;
}

const NETWORK_ELEMENTS: NetworkElement[] = [
  { id: '1', name: 'Routeur', icon: Router, hasProblem: false, problemType: null, diagnosed: false, fixed: false, x: 50, y: 20 },
  { id: '2', name: 'Switch', icon: Network, hasProblem: true, problemType: 'config', diagnosed: false, fixed: false, x: 30, y: 40 },
  { id: '3', name: 'Câble RJ45', icon: Cable, hasProblem: true, problemType: 'cable', diagnosed: false, fixed: false, x: 50, y: 50 },
  { id: '4', name: 'PC 1', icon: Monitor, hasProblem: false, problemType: null, diagnosed: false, fixed: false, x: 20, y: 70 },
  { id: '5', name: 'PC 2', icon: Monitor, hasProblem: true, problemType: 'config', diagnosed: false, fixed: false, x: 45, y: 75 },
  { id: '6', name: 'Serveur', icon: Server, hasProblem: false, problemType: null, diagnosed: false, fixed: false, x: 70, y: 40 },
  { id: '7', name: 'Borne WiFi', icon: Wifi, hasProblem: true, problemType: 'signal', diagnosed: false, fixed: false, x: 75, y: 65 },
];

const SOLUTIONS: Solution[] = [
  { id: 's1', label: 'Remplacer le câble défectueux', elementId: '3', correct: true },
  { id: 's2', label: 'Configurer DHCP sur le switch', elementId: '2', correct: true },
  { id: 's3', label: 'Repositionner la borne WiFi', elementId: '7', correct: true },
  { id: 's4', label: 'Configurer DNS sur PC 2', elementId: '5', correct: true },
  { id: 's5', label: 'Redémarrer le routeur', elementId: '1', correct: false },
  { id: 's6', label: 'Réinstaller le serveur', elementId: '6', correct: false },
];

export default function NetworkDiagnosticGame({ onBack, onComplete, isCompleted }: NetworkDiagnosticGameProps) {
  const [elements, setElements] = useState<NetworkElement[]>(NETWORK_ELEMENTS);
  const [selectedElement, setSelectedElement] = useState<NetworkElement | null>(null);
  const [phase, setPhase] = useState<'diagnostic' | 'solution'>('diagnostic');
  const [selectedSolutions, setSelectedSolutions] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);

  // If mission is already completed, show completion screen
  if (isCompleted) {
    return (
      <div className="h-screen flex flex-col bg-gradient-to-br from-green-50 to-emerald-50">
        <header className="bg-green-700 text-white p-4 shadow-lg">
          <div className="container mx-auto flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-green-600 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-xl">Diagnostic réseau</h1>
              <p className="text-green-200 text-sm">Mission déjà complétée</p>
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
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Retour au menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleDiagnose = (id: string) => {
    setElements(prev =>
      prev.map(el =>
        el.id === id ? { ...el, diagnosed: true } : el
      )
    );
  };

  const toggleSolution = (solutionId: string) => {
    setSelectedSolutions(prev =>
      prev.includes(solutionId)
        ? prev.filter(id => id !== solutionId)
        : [...prev, solutionId]
    );
  };

  const handleNextPhase = () => {
    const allDiagnosed = elements.filter(e => e.hasProblem).every(e => e.diagnosed);
    if (allDiagnosed) {
      setPhase('solution');
    }
  };

  const handleValidate = () => {
    const correctSolutions = SOLUTIONS.filter(s => s.correct);
    const allCorrect = correctSolutions.every(s => selectedSolutions.includes(s.id));
    const noWrong = selectedSolutions.every(id => 
      SOLUTIONS.find(s => s.id === id)?.correct
    );
    
    setShowResult(true);
    
    if (allCorrect && noWrong) {
      onComplete({
        durabilityPoints: 90,
        inclusionPoints: 60,
        competenceLevel: 3,
      });
    }
  };

  const diagnosedCount = elements.filter(e => e.hasProblem && e.diagnosed).length;
  const problemCount = elements.filter(e => e.hasProblem).length;
  const isSuccess = SOLUTIONS.filter(s => s.correct).every(s => selectedSolutions.includes(s.id)) &&
                    selectedSolutions.every(id => SOLUTIONS.find(s => s.id === id)?.correct);

  const getProblemLabel = (type: string | null) => {
    switch (type) {
      case 'cable': return 'Câble défectueux';
      case 'config': return 'Configuration incorrecte';
      case 'hardware': return 'Matériel défaillant';
      case 'signal': return 'Signal faible';
      default: return 'Aucun problème';
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      <header className="bg-green-700 text-white p-4 shadow-lg">
        <div className="container mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-green-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl">Diagnostic réseau</h1>
            <p className="text-green-200 text-sm">
              {phase === 'diagnostic' ? 'Diagnostiquez les problèmes' : 'Proposez des solutions'}
            </p>
          </div>
          {phase === 'diagnostic' && (
            <div className="bg-green-600 px-4 py-2 rounded-lg">
              <p className="text-green-200 text-sm">Diagnostics</p>
              <p>{diagnosedCount}/{problemCount}</p>
            </div>
          )}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="container mx-auto max-w-6xl">
          {phase === 'diagnostic' ? (
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Network diagram */}
              <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-slate-700 mb-6">Schéma réseau</h2>
                <div className="relative w-full aspect-square bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border-2 border-slate-200">
                  {/* Connection lines */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <line x1="50%" y1="20%" x2="30%" y2="40%" stroke="#cbd5e1" strokeWidth="2" />
                    <line x1="50%" y1="20%" x2="70%" y2="40%" stroke="#cbd5e1" strokeWidth="2" />
                    <line x1="30%" y1="40%" x2="50%" y2="50%" stroke="#cbd5e1" strokeWidth="2" />
                    <line x1="50%" y1="50%" x2="20%" y2="70%" stroke="#cbd5e1" strokeWidth="2" />
                    <line x1="50%" y1="50%" x2="45%" y2="75%" stroke="#cbd5e1" strokeWidth="2" />
                    <line x1="50%" y1="20%" x2="75%" y2="65%" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" />
                  </svg>

                  {/* Network elements */}
                  {elements.map(element => {
                    const Icon = element.icon;
                    return (
                      <button
                        key={element.id}
                        onClick={() => setSelectedElement(element)}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-10"
                        style={{ left: `${element.x}%`, top: `${element.y}%` }}
                      >
                        <div className="relative">
                          {element.hasProblem && !element.diagnosed && (
                            <>
                              <div className="absolute inset-0 bg-red-500 opacity-20 blur-xl rounded-full scale-150 animate-pulse" />
                              <AlertTriangle className="absolute -top-2 -right-2 w-5 h-5 text-red-500 animate-bounce" />
                            </>
                          )}
                          
                          {element.diagnosed && (
                            <CheckCircle2 className="absolute -top-2 -right-2 w-5 h-5 text-green-500" />
                          )}

                          <div className={`relative p-4 rounded-xl shadow-lg transition-all ${
                            element.diagnosed
                              ? 'bg-green-500 text-white'
                              : element.hasProblem
                              ? 'bg-red-500 text-white group-hover:bg-red-600'
                              : 'bg-slate-400 text-white group-hover:bg-slate-500'
                          }`}>
                            <Icon className="w-8 h-8" />
                          </div>
                          
                          <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                            <span className="text-xs text-slate-600 bg-white px-2 py-1 rounded shadow">
                              {element.name}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Element details */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-slate-700 mb-4">Détails</h2>
                
                {selectedElement ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      {(() => {
                        const Icon = selectedElement.icon;
                        return (
                          <div className={`p-3 rounded-lg ${
                            selectedElement.diagnosed
                              ? 'bg-green-100'
                              : selectedElement.hasProblem
                              ? 'bg-red-100'
                              : 'bg-slate-100'
                          }`}>
                            <Icon className={`w-8 h-8 ${
                              selectedElement.diagnosed
                                ? 'text-green-600'
                                : selectedElement.hasProblem
                                ? 'text-red-600'
                                : 'text-slate-600'
                            }`} />
                          </div>
                        );
                      })()}
                      <div>
                        <h3 className="text-sm text-slate-800">{selectedElement.name}</h3>
                        <p className="text-xs text-slate-500">Équipement réseau</p>
                      </div>
                    </div>

                    <div className={`p-3 rounded-lg border ${
                      selectedElement.diagnosed
                        ? 'bg-green-50 border-green-200'
                        : selectedElement.hasProblem
                        ? 'bg-red-50 border-red-200'
                        : 'bg-slate-50 border-slate-200'
                    }`}>
                      <p className="text-xs mb-1 text-slate-600">État du diagnostic</p>
                      <p className={`text-sm ${
                        selectedElement.diagnosed
                          ? 'text-green-700'
                          : selectedElement.hasProblem
                          ? 'text-red-700'
                          : 'text-slate-700'
                      }`}>
                        {selectedElement.diagnosed
                          ? `✓ Diagnostiqué : ${getProblemLabel(selectedElement.problemType)}`
                          : selectedElement.hasProblem
                          ? '⚠ Nécessite un diagnostic'
                          : '✓ Fonctionne correctement'
                        }
                      </p>
                    </div>

                    {selectedElement.hasProblem && !selectedElement.diagnosed && (
                      <button
                        onClick={() => handleDiagnose(selectedElement.id)}
                        className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Diagnostiquer
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Network className="w-16 h-16 text-slate-300 mx-auto mb-3" />
                    <p className="text-sm text-slate-400">
                      Cliquez sur un élément pour le diagnostiquer
                    </p>
                  </div>
                )}

                {diagnosedCount === problemCount && (
                  <button
                    onClick={handleNextPhase}
                    className="w-full mt-6 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Passer aux solutions →
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-slate-700 mb-6">Sélectionnez les solutions appropriées</h2>
              
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {SOLUTIONS.map(solution => (
                  <button
                    key={solution.id}
                    onClick={() => toggleSolution(solution.id)}
                    className={`border-2 rounded-lg p-4 text-left transition-all ${
                      selectedSolutions.includes(solution.id)
                        ? 'border-green-500 bg-green-50'
                        : 'border-slate-200 hover:border-green-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        selectedSolutions.includes(solution.id)
                          ? 'bg-green-500 border-green-500'
                          : 'border-slate-300'
                      }`}>
                        {selectedSolutions.includes(solution.id) && (
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <p className="text-sm text-slate-700">{solution.label}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-center">
                <button
                  onClick={handleValidate}
                  disabled={selectedSolutions.length === 0}
                  className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Valider les solutions
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showResult && (
        <GameResult
          isSuccess={isSuccess}
          title={isSuccess ? 'Diagnostic réussi !' : 'Solutions incorrectes'}
          message={
            isSuccess
              ? 'Vous avez correctement identifié tous les problèmes et proposé les bonnes solutions. Le réseau est maintenant opérationnel !'
              : 'Certaines solutions sont incorrectes ou incomplètes. Réessayez en analysant mieux les problèmes diagnostiqués.'
          }
          rewards={
            isSuccess
              ? [
                  { label: 'Durabilité', value: '+90' },
                  { label: 'Inclusion', value: '+60' },
                  { label: 'Niveau', value: '3' },
                ]
              : []
          }
          onClose={() => setShowResult(false)}
          onRetry={() => {
            setElements(NETWORK_ELEMENTS);
            setSelectedElement(null);
            setPhase('diagnostic');
            setSelectedSolutions([]);
            setShowResult(false);
          }}
          onBack={onBack}
        />
      )}
    </div>
  );
}