import { ArrowLeft, Target, CheckCircle2, Circle, Lock, Lightbulb } from 'lucide-react';
import { GameScreen, MissionId } from '../App';
import { MISSIONS_DATA } from '../data/missions';

interface MissionsPanelProps {
  onBack: () => void;
  onNavigate: (screen: GameScreen) => void;
  completedMissions: Set<MissionId>;
}

export default function MissionsPanel({ onBack, onNavigate, completedMissions }: MissionsPanelProps) {
  const missions = Object.values(MISSIONS_DATA);

  const getStatus = (missionId: MissionId): 'completed' | 'available' | 'locked' => {
    if (completedMissions.has(missionId)) {
      return 'completed';
    }
    return 'available';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-6 h-6 text-green-600" />;
      case 'available':
        return <Circle className="w-6 h-6 text-blue-600" />;
      case 'locked':
        return <Lock className="w-6 h-6 text-slate-400" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-500 bg-green-50';
      case 'available':
        return 'border-blue-500 bg-white hover:bg-blue-50';
      case 'locked':
        return 'border-slate-300 bg-slate-100';
      default:
        return 'border-slate-200 bg-white';
    }
  };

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
          <div className="flex-1">
            <h1 className="text-xl">Missions NIRD</h1>
            <p className="text-slate-300 text-sm">Complétez les missions pour progresser</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-700 px-4 py-2 rounded-lg">
            <Target className="w-5 h-5 text-slate-300" />
            <span className="text-sm">
              {missions.filter(m => completedMissions.has(m.id)).length}/{missions.length}
            </span>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="container mx-auto max-w-4xl">
          {/* Introduction */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-slate-700 mb-2">Démarche NIRD</h2>
            <p className="text-slate-600 text-sm">
              Les missions suivent la philosophie NIRD : Numérique Inclusif, Responsable et Durable. 
              Chaque mission vous permet de développer vos compétences en réparation, 
              reconditionnement et maintenance du matériel informatique tout en adoptant 
              une approche respectueuse de l'environnement.
            </p>
          </div>

          {/* Missions list */}
          <div className="space-y-4">
            {missions.map(mission => {
              const status = getStatus(mission.id);
              return (
                <div
                  key={mission.id}
                  className={`border-2 rounded-lg p-6 transition-all ${getStatusColor(status)} ${
                    status === 'available' ? 'cursor-pointer' : 'cursor-default'
                  }`}
                  onClick={() => {
                    if (status === 'available') {
                      onNavigate(mission.id as GameScreen);
                    }
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      {getStatusIcon(status)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-slate-800">{mission.title}</h3>
                        {status === 'locked' && (
                          <span className="px-3 py-1 bg-slate-300 text-slate-600 text-xs rounded-full">
                            Verrouillé
                          </span>
                        )}
                        {status === 'completed' && (
                          <span className="px-3 py-1 bg-green-200 text-green-700 text-xs rounded-full">
                            Complété
                          </span>
                        )}
                      </div>
                      
                      <p className="text-sm text-slate-600 mb-2">{mission.description}</p>
                      
                      {/* Objective */}
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mb-3">
                        <p className="text-xs text-slate-700">
                          <strong>Objectif :</strong> {mission.objective}
                        </p>
                      </div>
                      
                      {/* Hints */}
                      {status === 'available' && mission.hints.length > 0 && (
                        <details className="mb-3">
                          <summary className="text-xs text-blue-600 cursor-pointer flex items-center gap-1 hover:text-blue-700">
                            <Lightbulb className="w-4 h-4" />
                            Voir les indices
                          </summary>
                          <div className="mt-2 space-y-1">
                            {mission.hints.map((hint, index) => (
                              <div key={index} className="text-xs text-slate-600 flex items-start gap-2">
                                <span className="text-blue-500">•</span>
                                <span>{hint}</span>
                              </div>
                            ))}
                          </div>
                        </details>
                      )}
                      
                      <div className="flex gap-4 text-xs">
                        {mission.rewards.durability > 0 && (
                          <div className="flex items-center gap-1">
                            <span className="text-slate-500">Durabilité:</span>
                            <span className="text-emerald-600">+{mission.rewards.durability}</span>
                          </div>
                        )}
                        {mission.rewards.inclusion > 0 && (
                          <div className="flex items-center gap-1">
                            <span className="text-slate-500">Inclusion:</span>
                            <span className="text-blue-600">+{mission.rewards.inclusion}</span>
                          </div>
                        )}
                        {mission.rewards.budget !== 0 && (
                          <div className="flex items-center gap-1">
                            <span className="text-slate-500">Budget:</span>
                            <span className={mission.rewards.budget > 0 ? 'text-green-600' : 'text-red-600'}>
                              {mission.rewards.budget > 0 ? '+' : ''}{mission.rewards.budget}€
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-slate-700 mb-4">Légende</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-slate-600">Mission complétée</span>
              </div>
              <div className="flex items-center gap-3">
                <Circle className="w-5 h-5 text-blue-600" />
                <span className="text-slate-600">Mission disponible - cliquez pour commencer</span>
              </div>
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-slate-400" />
                <span className="text-slate-600">Mission verrouillée - complétez les autres missions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}