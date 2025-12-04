import { useState } from "react";
import {
  ArrowLeft,
  Files,
  Copy,
  ImageIcon,
  Save,
  Power,
  Package,
  Check,
  Trophy,
} from "lucide-react";
import GameResult from "./GameResult";
import { PlayerResources } from "../App";

interface DigitalSobrietyGameProps {
  onBack: () => void;
  onComplete: (reward: Partial<PlayerResources>) => void;
  isCompleted: boolean;
}

interface SobrietyAction {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  savingsGB: number;
  savingsWh: number;
  completed: boolean;
}

const SOBRIETY_ACTIONS: SobrietyAction[] = [
  {
    id: "1",
    name: "Trier les fichiers",
    icon: Files,
    description: "Supprimer les fichiers obsolètes",
    savingsGB: 15,
    savingsWh: 5,
    completed: false,
  },
  {
    id: "2",
    name: "Supprimer les doublons",
    icon: Copy,
    description: "Éliminer les fichiers en double",
    savingsGB: 8,
    savingsWh: 3,
    completed: false,
  },
  {
    id: "3",
    name: "Compresser les images",
    icon: ImageIcon,
    description: "Réduire la taille des images",
    savingsGB: 12,
    savingsWh: 4,
    completed: false,
  },
  {
    id: "4",
    name: "Sauvegarde locale",
    icon: Save,
    description: "Utiliser stockage local au lieu du cloud",
    savingsGB: 0,
    savingsWh: 20,
    completed: false,
  },
  {
    id: "5",
    name: "Arrêter services inutiles",
    icon: Power,
    description: "Désactiver processus en arrière-plan",
    savingsGB: 0,
    savingsWh: 15,
    completed: false,
  },
  {
    id: "6",
    name: "Logiciels libres",
    icon: Package,
    description: "Remplacer par des alternatives libres",
    savingsGB: 5,
    savingsWh: 8,
    completed: false,
  },
];

export default function DigitalSobrietyGame({
  onBack,
  onComplete,
  isCompleted,
}: DigitalSobrietyGameProps) {
  const [actions, setActions] =
    useState<SobrietyAction[]>(SOBRIETY_ACTIONS);
  const [currentActionIndex, setCurrentActionIndex] =
    useState(0);
  const [showResult, setShowResult] = useState(false);

  // If mission is already completed, show completion screen
  if (isCompleted) {
    return (
      <div className="h-screen flex flex-col bg-gradient-to-br from-teal-50 to-green-50">
        <header className="bg-teal-700 text-white p-4 shadow-lg">
          <div className="container mx-auto flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-teal-600 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-xl">
                Atelier sobriété numérique
              </h1>
              <p className="text-teal-200 text-sm">
                Mission déjà complétée
              </p>
            </div>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center p-8">
          <div className="bg-white rounded-xl shadow-lg p-12 max-w-md text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl text-green-700 mb-4">
              Mission complétée !
            </h2>
            <p className="text-slate-600 mb-6">
              Vous avez déjà réussi cette mission. Les
              récompenses ont été attribuées.
            </p>
            <button
              onClick={onBack}
              className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
            >
              Retour au menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentAction = actions[currentActionIndex];

  const handleComplete = () => {
    setActions((prev) =>
      prev.map((action, idx) =>
        idx === currentActionIndex
          ? { ...action, completed: true }
          : action,
      ),
    );

    if (currentActionIndex < actions.length - 1) {
      setCurrentActionIndex((prev) => prev + 1);
    }
  };

  const handleValidate = () => {
    const completedCount = actions.filter(
      (a) => a.completed,
    ).length;
    const allComplete = completedCount === actions.length;

    setShowResult(true);

    if (allComplete) {
      const totalGB = actions.reduce(
        (sum, a) => sum + a.savingsGB,
        0,
      );
      const totalWh = actions.reduce(
        (sum, a) => sum + a.savingsWh,
        0,
      );

      onComplete({
        durabilityPoints: 150,
        inclusionPoints: 50,
        budget: 30,
        competenceLevel: 3,
      });
    }
  };

  const completedCount = actions.filter(
    (a) => a.completed,
  ).length;
  const totalSavingsGB = actions
    .filter((a) => a.completed)
    .reduce((sum, a) => sum + a.savingsGB, 0);
  const totalSavingsWh = actions
    .filter((a) => a.completed)
    .reduce((sum, a) => sum + a.savingsWh, 0);
  const isComplete = completedCount === actions.length;

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-teal-50 to-green-50">
      {/* Header */}
      <header className="bg-teal-700 text-white p-4 shadow-lg">
        <div className="container mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-teal-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl">
              Atelier sobriété numérique
            </h1>
            <p className="text-teal-200 text-sm">
              Réduisez l'empreinte environnementale
            </p>
          </div>
          <div className="flex gap-4 text-sm">
            <div className="bg-teal-600 px-4 py-2 rounded-lg">
              <p className="text-teal-200">
                Stockage économisé
              </p>
              <p>{totalSavingsGB} GB</p>
            </div>
            <div className="bg-teal-600 px-4 py-2 rounded-lg">
              <p className="text-teal-200">
                Énergie économisée
              </p>
              <p>{totalSavingsWh} Wh</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Current action */}
            <div className="lg:col-span-2 space-y-6">
              {currentAction && !currentAction.completed && (
                <div className="bg-white rounded-xl shadow-lg p-8">
                  <div className="flex items-start gap-6">
                    {(() => {
                      const Icon = currentAction.icon;
                      return (
                        <div className="p-6 bg-teal-100 rounded-2xl">
                          <Icon className="w-12 h-12 text-teal-700" />
                        </div>
                      );
                    })()}

                    <div className="flex-1">
                      <h2 className="text-slate-800 text-xl mb-2">
                        {currentAction.name}
                      </h2>
                      <p className="text-slate-600 mb-6">
                        {currentAction.description}
                      </p>

                      <div className="flex gap-6 mb-6">
                        {currentAction.savingsGB > 0 && (
                          <div className="flex items-center gap-2 text-sm">
                            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            <span className="text-slate-600">
                              Économie :{" "}
                            </span>
                            <span className="text-blue-600">
                              {currentAction.savingsGB} GB
                            </span>
                          </div>
                        )}
                        {currentAction.savingsWh > 0 && (
                          <div className="flex items-center gap-2 text-sm">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-slate-600">
                              Énergie :{" "}
                            </span>
                            <span className="text-green-600">
                              {currentAction.savingsWh} Wh
                            </span>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={handleComplete}
                        className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                      >
                        Effectuer l'action
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Progress visualization */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-slate-700 mb-6">
                  Impact environnemental
                </h3>

                <div className="space-y-6">
                  {/* Storage savings */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-600">
                        Stockage libéré
                      </span>
                      <span className="text-sm text-blue-700">
                        {totalSavingsGB} GB /{" "}
                        {actions.reduce(
                          (sum, a) => sum + a.savingsGB,
                          0,
                        )}{" "}
                        GB
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div
                        className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                        style={{
                          width: `${(totalSavingsGB / actions.reduce((sum, a) => sum + a.savingsGB, 0)) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Energy savings */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-600">
                        Énergie économisée
                      </span>
                      <span className="text-sm text-green-700">
                        {totalSavingsWh} Wh /{" "}
                        {actions.reduce(
                          (sum, a) => sum + a.savingsWh,
                          0,
                        )}{" "}
                        Wh
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div
                        className="bg-green-600 h-3 rounded-full transition-all duration-500"
                        style={{
                          width: `${(totalSavingsWh / actions.reduce((sum, a) => sum + a.savingsWh, 0)) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* CO2 equivalent */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-sm text-green-800">
                      🌱 Équivalent CO₂ économisé :{" "}
                      <span className="font-medium">
                        ~{Math.round(totalSavingsWh * 0.05)} g
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions checklist */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-slate-700 mb-4">Actions</h2>

              <div className="space-y-3">
                {actions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <div
                      key={action.id}
                      className={`border-2 rounded-lg p-3 transition-all ${
                        action.completed
                          ? "border-green-500 bg-green-50"
                          : index === currentActionIndex
                            ? "border-teal-500 bg-teal-50"
                            : "border-slate-200 bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-lg ${
                            action.completed
                              ? "bg-green-200"
                              : index === currentActionIndex
                                ? "bg-teal-200"
                                : "bg-slate-200"
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 ${
                              action.completed
                                ? "text-green-700"
                                : index === currentActionIndex
                                  ? "text-teal-700"
                                  : "text-slate-500"
                            }`}
                          />
                        </div>

                        <div className="flex-1">
                          <p className="text-xs text-slate-700">
                            {action.name}
                          </p>
                        </div>

                        {action.completed && (
                          <Check className="w-5 h-5 text-green-600" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <div className="text-center mb-4">
                  <p className="text-sm text-slate-600 mb-1">
                    Progression
                  </p>
                  <p className="text-2xl text-teal-700">
                    {completedCount}/{actions.length}
                  </p>
                </div>

                <button
                  onClick={handleValidate}
                  disabled={!isComplete}
                  className="w-full px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Valider les actions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showResult && (
        <GameResult
          isSuccess={isComplete}
          title={
            isComplete
              ? "Sobriété numérique réussie !"
              : "Actions incomplètes"
          }
          message={
            isComplete
              ? `Vous avez libéré ${totalSavingsGB} GB de stockage et économisé ${totalSavingsWh} Wh d'énergie. Excellent travail pour l'environnement !`
              : "Certaines actions de sobriété numérique n'ont pas été effectuées. Complétez-les toutes pour valider."
          }
          rewards={
            isComplete
              ? [
                  { label: "Durabilité", value: "+150" },
                  { label: "Inclusion", value: "+50" },
                  { label: "Budget", value: "+30€" },
                  { label: "Niveau", value: "3" },
                ]
              : []
          }
          onClose={() => setShowResult(false)}
          onRetry={() => {
            setActions(SOBRIETY_ACTIONS);
            setCurrentActionIndex(0);
            setShowResult(false);
          }}
          onBack={onBack}
        />
      )}
    </div>
  );
}