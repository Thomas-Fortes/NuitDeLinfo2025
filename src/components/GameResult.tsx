import { Trophy, XCircle, RotateCcw, Home, Lightbulb } from 'lucide-react';

interface GameResultProps {
  isSuccess: boolean;
  title: string;
  message: string;
  rewards?: { label: string; value: string | number }[];
  hints?: string[];
  onClose: () => void;
  onRetry?: () => void;
  onBack: () => void;
}

export default function GameResult({ isSuccess, title, message, rewards = [], hints = [], onClose, onRetry, onBack }: GameResultProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 transform animate-in fade-in zoom-in duration-300">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          {isSuccess ? (
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <Trophy className="w-12 h-12 text-green-600" />
            </div>
          ) : (
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
              <XCircle className="w-12 h-12 text-red-600" />
            </div>
          )}
        </div>

        {/* Title */}
        <h2 className={`text-2xl text-center mb-4 ${isSuccess ? 'text-green-700' : 'text-red-700'}`}>
          {title}
        </h2>

        {/* Message */}
        <p className="text-slate-600 text-center mb-6">
          {message}
        </p>

        {/* Rewards */}
        {isSuccess && rewards.length > 0 && (
          <div className="bg-slate-50 rounded-lg p-4 mb-6">
            <h3 className="text-sm text-slate-700 mb-3 text-center">Récompenses</h3>
            <div className="space-y-2">
              {rewards.map((reward, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">{reward.label}</span>
                  <span className="text-sm text-green-600">{reward.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hints */}
        {!isSuccess && hints.length > 0 && (
          <div className="bg-slate-50 rounded-lg p-4 mb-6">
            <h3 className="text-sm text-slate-700 mb-3 text-center">Indices</h3>
            <div className="space-y-2">
              {hints.map((hint, index) => (
                <div key={index} className="flex items-center">
                  <Lightbulb className="w-5 h-5 text-slate-600 mr-2" />
                  <span className="text-sm text-slate-600">{hint}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          {onRetry && (
            <button
              onClick={onRetry}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              Réessayer
            </button>
          )}
          <button
            onClick={onBack}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
          >
            <Home className="w-5 h-5" />
            Menu principal
          </button>
        </div>

        {!isSuccess && (
          <button
            onClick={onClose}
            className="w-full mt-3 px-4 py-2 text-sm text-slate-600 hover:text-slate-800 transition-colors"
          >
            Fermer
          </button>
        )}
      </div>
    </div>
  );
}