import { useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Trophy } from 'lucide-react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import GameResult from './GameResult';
import { PlayerResources } from '../App';

interface LinuxInstallGameProps {
  onBack: () => void;
  onComplete: (reward: Partial<PlayerResources>) => void;
  isCompleted: boolean;
}

interface Step {
  id: string;
  text: string;
  correctOrder: number;
}

const STEPS: Step[] = [
  { id: '1', text: 'Choisir la distribution Linux', correctOrder: 1 },
  { id: '2', text: 'Télécharger l\'image ISO', correctOrder: 2 },
  { id: '3', text: 'Créer la clé bootable USB', correctOrder: 3 },
  { id: '4', text: 'Démarrer l\'ordinateur en USB', correctOrder: 4 },
  { id: '5', text: 'Partitionner le disque dur', correctOrder: 5 },
  { id: '6', text: 'Créer l\'utilisateur principal', correctOrder: 6 },
  { id: '7', text: 'Installer les logiciels libres', correctOrder: 7 },
  { id: '8', text: 'Configurer les mises à jour', correctOrder: 8 },
];

function DraggableStep({ step, index }: { step: Step; index: number }) {
  const [{ isDragging }, drag] = useDrag({
    type: 'STEP',
    item: { step, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag}
      className={`bg-white border-2 border-slate-300 rounded-lg p-4 cursor-move hover:border-blue-400 transition-colors ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-sm text-slate-600">
          {index + 1}
        </div>
        <p className="text-sm text-slate-700">{step.text}</p>
      </div>
    </div>
  );
}

function DropZone({ 
  index, 
  step, 
  onDrop 
}: { 
  index: number; 
  step: Step | null; 
  onDrop: (item: { step: Step; index: number }, targetIndex: number) => void;
}) {
  const [{ isOver }, drop] = useDrop({
    accept: 'STEP',
    drop: (item: { step: Step; index: number }) => onDrop(item, index),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={drop}
      className={`border-2 border-dashed rounded-lg p-4 min-h-[72px] transition-all ${
        isOver ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-slate-50'
      }`}
    >
      {step ? (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm">
            {index + 1}
          </div>
          <p className="text-sm text-slate-700">{step.text}</p>
        </div>
      ) : (
        <p className="text-sm text-slate-400 text-center">Déposez l'étape {index + 1} ici</p>
      )}
    </div>
  );
}

function LinuxInstallGameContent({ onBack, onComplete, isCompleted }: LinuxInstallGameProps) {
  const [availableSteps, setAvailableSteps] = useState<Step[]>([...STEPS].sort(() => Math.random() - 0.5));
  const [orderedSteps, setOrderedSteps] = useState<(Step | null)[]>(Array(STEPS.length).fill(null));
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // If mission is already completed, show completion screen
  if (isCompleted) {
    return (
      <div className="h-screen flex flex-col bg-gradient-to-br from-purple-50 to-blue-50">
        <header className="bg-purple-700 text-white p-4 shadow-lg">
          <div className="container mx-auto flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-purple-600 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-xl">Installation Linux</h1>
              <p className="text-purple-200 text-sm">Mission déjà complétée</p>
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
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Retour au menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleDrop = (item: { step: Step; index: number }, targetIndex: number) => {
    const newAvailable = availableSteps.filter((_, i) => i !== item.index);
    const newOrdered = [...orderedSteps];
    
    if (newOrdered[targetIndex]) {
      newAvailable.push(newOrdered[targetIndex]!);
    }
    
    newOrdered[targetIndex] = item.step;
    
    setAvailableSteps(newAvailable);
    setOrderedSteps(newOrdered);
  };

  const handleValidate = () => {
    const isCorrect = orderedSteps.every((step, index) => step?.id === STEPS[index].id);
    setIsCorrect(isCorrect);
    setShowResult(true);
    
    if (isCorrect) {
      onComplete({
        durabilityPoints: 50,
        inclusionPoints: 30,
        spareParts: 3, // Récompense de 3 pièces détachées
        competenceLevel: 2,
      });
    }
  };

  const handleReset = () => {
    setAvailableSteps([...STEPS].sort(() => Math.random() - 0.5));
    setOrderedSteps(Array(STEPS.length).fill(null));
    setShowResult(false);
  };

  const allPlaced = orderedSteps.every(step => step !== null);

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-purple-700 text-white p-4 shadow-lg">
        <div className="container mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-purple-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl">Installation Linux</h1>
            <p className="text-purple-200 text-sm">Ordonnez les étapes dans le bon ordre</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Available steps */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-slate-700 mb-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                Étapes disponibles
              </h2>
              <div className="space-y-3">
                {availableSteps.map((step, index) => (
                  <DraggableStep key={step.id} step={step} index={index} />
                ))}
                {availableSteps.length === 0 && (
                  <p className="text-center text-slate-400 py-8">Toutes les étapes sont placées</p>
                )}
              </div>
            </div>

            {/* Drop zones */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-slate-700 mb-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                Ordre d'installation
              </h2>
              <div className="space-y-3">
                {orderedSteps.map((step, index) => (
                  <DropZone
                    key={index}
                    index={index}
                    step={step}
                    onDrop={handleDrop}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
            >
              Réinitialiser
            </button>
            <button
              onClick={handleValidate}
              disabled={!allPlaced}
              className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Valider
            </button>
          </div>
        </div>
      </div>

      {showResult && (
        <GameResult
          isSuccess={isCorrect}
          title={isCorrect ? 'Installation réussie !' : 'Ordre incorrect'}
          message={
            isCorrect
              ? 'Vous avez correctement ordonné toutes les étapes de l\'installation Linux. Le système est prêt à l\'emploi !'
              : 'L\'ordre des étapes n\'est pas correct. Réessayez en suivant la logique d\'installation.'
          }
          rewards={
            isCorrect
              ? [
                  { label: 'Durabilité', value: '+50' },
                  { label: 'Inclusion', value: '+30' },
                  { label: 'Pièces détachées', value: '+3' },
                  { label: 'Niveau', value: '2' },
                ]
              : []
          }
          hints={
            !isCorrect
              ? [
                  'Commencez par choisir la distribution avant de la télécharger',
                  'La clé USB doit être créée avant de démarrer dessus',
                  'Le partitionnement se fait pendant l\'installation',
                  'La configuration se fait après l\'installation de base',
                ]
              : []
          }
          onClose={() => setShowResult(false)}
          onRetry={handleReset}
          onBack={onBack}
        />
      )}
    </div>
  );
}

export default function LinuxInstallGame(props: LinuxInstallGameProps) {
  return (
    <DndProvider backend={HTML5Backend}>
      <LinuxInstallGameContent {...props} />
    </DndProvider>
  );
}