import { ArrowLeft, HelpCircle, Lightbulb, Target, Leaf, Users, Book, Gamepad2 } from 'lucide-react';
import { GameScreen } from '../App';
import { MISSIONS_DATA } from '../data/missions';

interface HelpPanelProps {
  onBack: () => void;
  onNavigate: (screen: GameScreen) => void;
}

export default function HelpPanel({ onBack, onNavigate }: HelpPanelProps) {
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
            <h1 className="text-xl">Aide et Tutoriels</h1>
            <p className="text-slate-300 text-sm">Tout savoir sur l'application NIRD</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="container mx-auto max-w-4xl space-y-6">
          {/* Introduction */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <HelpCircle className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h2 className="text-slate-800 mb-2">Bienvenue dans NIRD !</h2>
                <p className="text-sm text-slate-600">
                  Cette application vous permet d'apprendre la réparation, le reconditionnement et 
                  la maintenance du matériel informatique dans un environnement ludique et pédagogique. 
                  Suivez le principe NIRD : Numérique Inclusif, Responsable et Durable.
                </p>
              </div>
            </div>
          </div>

          {/* NIRD Principles */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-slate-700 mb-4 flex items-center gap-2">
              <Book className="w-5 h-5" />
              Les principes NIRD
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-sm text-slate-800 mb-1">Numérique Inclusif</h3>
                  <p className="text-xs text-slate-600">
                    Rendre le numérique accessible à tous en reconditionnant du matériel qui peut être 
                    redistribué aux personnes qui en ont besoin. Chaque appareil réparé peut aider 
                    quelqu'un à accéder aux ressources numériques.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-sm text-slate-800 mb-1">Responsable</h3>
                  <p className="text-xs text-slate-600">
                    Adopter une approche responsable du numérique en réduisant les déchets électroniques. 
                    La réparation et le réemploi sont préférables au remplacement systématique.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Leaf className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-sm text-slate-800 mb-1">Durable</h3>
                  <p className="text-xs text-slate-600">
                    Prolonger la durée de vie du matériel informatique et optimiser sa consommation 
                    énergétique. Chaque année de vie supplémentaire réduit l'impact environnemental.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* How to play */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-slate-700 mb-4">Comment jouer ?</h2>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">
                  1
                </div>
                <p>
                  <strong className="text-slate-800">Explorez la salle informatique :</strong> Cliquez sur les 
                  différents équipements pour accéder aux mini-jeux correspondants.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">
                  2
                </div>
                <p>
                  <strong className="text-slate-800">Complétez les mini-jeux :</strong> Chaque mini-jeu vous 
                  enseigne une compétence spécifique en réparation ou maintenance informatique.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">
                  3
                </div>
                <p>
                  <strong className="text-slate-800">Gagnez des ressources :</strong> Récupérez des points de 
                  durabilité, d'inclusion, du budget et des pièces détachées.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">
                  4
                </div>
                <p>
                  <strong className="text-slate-800">Progressez :</strong> Augmentez votre niveau de compétence 
                  et débloquez de nouvelles missions dans le panneau Missions.
                </p>
              </div>
            </div>
          </div>

          {/* Mini-games guide */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-slate-700 mb-4">Guide des mini-jeux</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="text-sm text-slate-800 mb-1">Installation Linux</h3>
                <p className="text-xs text-slate-600">
                  Glissez-déposez les étapes dans le bon ordre pour installer un système Linux. 
                  Apprenez le processus complet d'installation d'un OS libre.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-sm text-slate-800 mb-1">Réparer un PC</h3>
                <p className="text-xs text-slate-600">
                  Diagnostiquez les composants défectueux et sélectionnez les bonnes actions (réparer, 
                  remplacer, nettoyer). Gérez votre budget et vos pièces détachées.
                </p>
              </div>

              <div className="border-l-4 border-cyan-500 pl-4">
                <h3 className="text-sm text-slate-800 mb-1">Nettoyer et optimiser</h3>
                <p className="text-xs text-slate-600">
                  Cliquez sur tous les éléments qui nécessitent un nettoyage ou une optimisation. 
                  Du matériel aux logiciels, assurez-vous que tout fonctionne parfaitement.
                </p>
              </div>

              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="text-sm text-slate-800 mb-1">Reconditionner une tablette</h3>
                <p className="text-xs text-slate-600">
                  Choisissez les opérations rentables pour remettre une tablette en état. 
                  Effectuez les actions obligatoires et maximisez votre profit.
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="text-sm text-slate-800 mb-1">Diagnostic réseau</h3>
                <p className="text-xs text-slate-600">
                  Diagnostiquez les problèmes sur un réseau informatique, puis proposez les bonnes 
                  solutions pour rétablir la connectivité.
                </p>
              </div>

              <div className="border-l-4 border-teal-500 pl-4">
                <h3 className="text-sm text-slate-800 mb-1">Sobriété numérique</h3>
                <p className="text-xs text-slate-600">
                  Effectuez des actions pour réduire l'empreinte environnementale : suppression de 
                  fichiers, optimisation, passage aux logiciels libres.
                </p>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-6 h-6 text-blue-600 flex-shrink-0" />
              <div>
                <h3 className="text-blue-800 mb-2">Conseils pratiques</h3>
                <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
                  <li>Consultez régulièrement votre inventaire pour gérer vos ressources</li>
                  <li>Les points de durabilité reflètent votre impact environnemental positif</li>
                  <li>Les points d'inclusion montrent votre contribution à l'accès numérique pour tous</li>
                  <li>Gérez bien votre budget pour pouvoir acheter les pièces nécessaires</li>
                  <li>Chaque mission ne peut être complétée qu'une seule fois</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}