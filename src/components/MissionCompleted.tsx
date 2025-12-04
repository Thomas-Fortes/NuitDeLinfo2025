import { ArrowLeft, Trophy } from 'lucide-react';

interface MissionCompletedProps {
  onBack: () => void;
  title: string;
  color: string;
}

export default function MissionCompleted({ onBack, title, color }: MissionCompletedProps) {
  return (
    <div className={`h-screen flex flex-col bg-gradient-to-br ${color}`}>
      <header className={`bg-${color.split('-')[1]}-700 text-white p-4 shadow-lg`}>
        <div className="container mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className={`p-2 hover:bg-${color.split('-')[1]}-600 rounded-lg transition-colors`}
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl">{title}</h1>
            <p className={`text-${color.split('-')[1]}-200 text-sm`}>Mission déjà complétée</p>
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
            className={`px-6 py-3 bg-${color.split('-')[1]}-600 text-white rounded-lg hover:bg-${color.split('-')[1]}-700 transition-colors`}
          >
            Retour au menu
          </button>
        </div>
      </div>
    </div>
  );
}
