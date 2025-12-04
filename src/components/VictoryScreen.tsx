import { Trophy, Award, Leaf, Users, Coins, Wrench, Star } from 'lucide-react';
import { PlayerResources } from '../App';

interface VictoryScreenProps {
  resources: PlayerResources;
  onRestart: () => void;
}

export default function VictoryScreen({ resources, onRestart }: VictoryScreenProps) {
  // Calculer les statistiques globales
  const totalScore = resources.durabilityPoints + resources.inclusionPoints + resources.budget;
  const averagePerMission = Math.round(totalScore / 6); // 6 missions au total

  // Déterminer le grade en fonction des performances
  const getGrade = () => {
    if (totalScore >= 1500) return { letter: 'S', color: 'text-yellow-500', bg: 'bg-yellow-50', border: 'border-yellow-500' };
    if (totalScore >= 1200) return { letter: 'A', color: 'text-green-500', bg: 'bg-green-50', border: 'border-green-500' };
    if (totalScore >= 900) return { letter: 'B', color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-500' };
    return { letter: 'C', color: 'text-slate-500', bg: 'bg-slate-50', border: 'border-slate-500' };
  };

  const grade = getGrade();

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-yellow-50 via-green-50 to-blue-50 overflow-y-auto">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="container mx-auto max-w-4xl">
          {/* Header avec trophée */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-block p-6 bg-yellow-100 rounded-full mb-4 shadow-lg">
              <Trophy className="w-24 h-24 text-yellow-600" />
            </div>
            <h1 className="text-4xl text-slate-800 mb-2">Félicitations !</h1>
            <p className="text-xl text-slate-600">
              Vous avez complété toutes les missions NIRD !
            </p>
          </div>

          {/* Grade */}
          <div className="bg-white rounded-xl shadow-xl p-8 mb-6 text-center">
            <h2 className="text-slate-700 mb-4">Votre grade final</h2>
            <div className={`inline-block w-32 h-32 rounded-full ${grade.bg} border-4 ${grade.border} flex items-center justify-center mb-4`}>
              <span className={`${grade.color} text-6xl`}>{grade.letter}</span>
            </div>
            <p className="text-sm text-slate-600">
              Score total : <span className="text-slate-800">{totalScore} points</span>
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Moyenne par mission : {averagePerMission} points
            </p>
          </div>

          {/* Statistiques détaillées */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Statistiques de gauche */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-slate-700 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-600" />
                Statistiques finales
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Leaf className="w-6 h-6 text-green-600" />
                    <span className="text-sm text-slate-700">Durabilité</span>
                  </div>
                  <span className="text-green-700">{resources.durabilityPoints} pts</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Users className="w-6 h-6 text-blue-600" />
                    <span className="text-sm text-slate-700">Inclusion</span>
                  </div>
                  <span className="text-blue-700">{resources.inclusionPoints} pts</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Coins className="w-6 h-6 text-yellow-600" />
                    <span className="text-sm text-slate-700">Budget final</span>
                  </div>
                  <span className="text-yellow-700">{resources.budget}€</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Wrench className="w-6 h-6 text-slate-600" />
                    <span className="text-sm text-slate-700">Pièces restantes</span>
                  </div>
                  <span className="text-slate-700">{resources.spareParts}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Star className="w-6 h-6 text-purple-600" />
                    <span className="text-sm text-slate-700">Niveau de compétence</span>
                  </div>
                  <span className="text-purple-700">Niveau {resources.competenceLevel}</span>
                </div>
              </div>
            </div>

            {/* Accomplissements */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-slate-700 mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-600" />
                Accomplissements
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-slate-800">Expert Linux</p>
                    <p className="text-xs text-slate-600">Installation complète maîtrisée</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-slate-800">Réparateur certifié</p>
                    <p className="text-xs text-slate-600">Composants PC diagnostiqués et réparés</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-slate-800">Technicien d'optimisation</p>
                    <p className="text-xs text-slate-600">Nettoyage et maintenance accomplis</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-slate-800">Champion du reconditionnement</p>
                    <p className="text-xs text-slate-600">Tablette reconditionnée avec succès</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-slate-800">Expert réseau</p>
                    <p className="text-xs text-slate-600">Problèmes réseau résolus</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-slate-800">Ambassadeur de la sobriété</p>
                    <p className="text-xs text-slate-600">Impact environnemental réduit</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Impact global */}
          <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl shadow-xl p-8 text-white mb-6">
            <h3 className="text-xl mb-4 text-center">Votre impact NIRD</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl mb-2">🌍</div>
                <div className="text-2xl mb-1">{resources.durabilityPoints}</div>
                <div className="text-xs opacity-90">Points de durabilité</div>
                <div className="text-xs opacity-75 mt-1">≈ {Math.round(resources.durabilityPoints / 10)} kg CO₂ évités</div>
              </div>
              <div>
                <div className="text-3xl mb-2">👥</div>
                <div className="text-2xl mb-1">{resources.inclusionPoints}</div>
                <div className="text-xs opacity-90">Points d'inclusion</div>
                <div className="text-xs opacity-75 mt-1">≈ {Math.round(resources.inclusionPoints / 20)} personnes aidées</div>
              </div>
              <div>
                <div className="text-3xl mb-2">♻️</div>
                <div className="text-2xl mb-1">6</div>
                <div className="text-xs opacity-90">Appareils sauvés</div>
                <div className="text-xs opacity-75 mt-1">≈ 30 kg de déchets évités</div>
              </div>
            </div>
          </div>

          {/* Bouton de recommencer */}
          <div className="text-center">
            <button
              onClick={onRestart}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg text-lg"
            >
              Recommencer une nouvelle partie
            </button>
            <p className="text-sm text-slate-600 mt-4">
              Vous pouvez recommencer pour améliorer votre score !
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
