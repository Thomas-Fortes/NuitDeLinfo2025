import { Monitor, Server, Printer, Projector, Wifi, Tablet, HardDrive, Package, Info } from 'lucide-react';
import { PlayerResources, GameScreen, MissionId } from '../App';
import ResourcePanel from './ResourcePanel';

interface MainRoomProps {
  resources: PlayerResources;
  onNavigate: (screen: GameScreen) => void;
  completedMissions: Set<MissionId>;
}

interface Equipment {
  id: string;
  name: string;
  icon: React.ElementType;
  game: GameScreen;
  missionId: MissionId;
  position: { x: string; y: string };
  color: string;
}

export default function MainRoom({ resources, onNavigate, completedMissions }: MainRoomProps) {
  const equipment: Equipment[] = [
    { id: 'pc1', name: 'PC à réparer', icon: Monitor, game: 'repair-pc', missionId: 'repair-pc', position: { x: '15%', y: '35%' }, color: 'bg-blue-500' },
    { id: 'pc2', name: 'PC à nettoyer', icon: Monitor, game: 'clean-optimize', missionId: 'clean-optimize', position: { x: '45%', y: '35%' }, color: 'bg-cyan-500' },
    { id: 'server', name: 'Installation Linux', icon: Server, game: 'linux-install', missionId: 'linux-install', position: { x: '75%', y: '25%' }, color: 'bg-purple-500' },
    { id: 'network', name: 'Diagnostic réseau', icon: Wifi, game: 'network-diagnostic', missionId: 'network-diagnostic', position: { x: '80%', y: '55%' }, color: 'bg-green-500' },
    { id: 'tablet', name: 'Reconditionner tablette', icon: Tablet, game: 'refurbish', missionId: 'refurbish', position: { x: '25%', y: '65%' }, color: 'bg-orange-500' },
    { id: 'storage', name: 'Sobriété numérique', icon: HardDrive, game: 'digital-sobriety', missionId: 'digital-sobriety', position: { x: '55%', y: '70%' }, color: 'bg-teal-500' },
  ];

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="bg-slate-800 text-white p-4 shadow-lg">
        <div className="container mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl">NIRD - Salle Informatique</h1>
            <p className="text-slate-300 text-sm">Numérique Inclusif, Responsable et Durable</p>
          </div>
          <button
            onClick={() => onNavigate('help')}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
          >
            <Info className="w-5 h-5" />
            Aide
          </button>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Main area */}
        <div className="flex-1 relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'repeating-linear-gradient(0deg, #334155 0px, #334155 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #334155 0px, #334155 1px, transparent 1px, transparent 40px)',
            }} />
          </div>

          {/* Room title */}
          <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-lg shadow-lg">
            <p className="text-slate-600 text-sm">Cliquez sur un équipement pour commencer</p>
          </div>

          {/* Equipment items */}
          {equipment.map((item) => {
            const Icon = item.icon;
            const isCompleted = completedMissions.has(item.missionId);
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.game)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: item.position.x, top: item.position.y }}
              >
                <div className="relative">
                  {/* Completion badge */}
                  {isCompleted && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center z-10 shadow-lg">
                      <span className="text-lg">✓</span>
                    </div>
                  )}
                  
                  {/* Glow effect */}
                  <div className={`absolute inset-0 ${isCompleted ? 'bg-green-500' : item.color} opacity-20 blur-xl rounded-full scale-150 group-hover:scale-175 transition-transform`} />
                  
                  {/* Equipment icon */}
                  <div className={`relative ${isCompleted ? 'bg-green-500' : item.color} text-white p-6 rounded-2xl shadow-lg transform group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300 ${isCompleted ? 'opacity-75' : ''}`}>
                    <Icon className="w-12 h-12" />
                  </div>
                  
                  {/* Label */}
                  <div className="absolute top-full mt-3 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                    <div className="bg-white px-4 py-2 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-sm text-slate-700">{item.name}</p>
                      {isCompleted && (
                        <p className="text-xs text-green-600 mt-1">✓ Complétée</p>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}

          {/* Floor decoration */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-300/50 to-transparent pointer-events-none" />
        </div>

        {/* Right sidebar */}
        <div className="w-80 bg-white shadow-xl p-6 flex flex-col gap-6 overflow-y-auto">
          <ResourcePanel resources={resources} />

          {/* Navigation buttons */}
          <div className="space-y-3">
            <button
              onClick={() => onNavigate('inventory')}
              className="w-full flex items-center gap-3 px-4 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
            >
              <Package className="w-5 h-5" />
              Inventaire
            </button>
            <button
              onClick={() => onNavigate('missions')}
              className="w-full flex items-center gap-3 px-4 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
            >
              <Monitor className="w-5 h-5" />
              Missions
            </button>
          </div>

          {/* Tips */}
          <div className="mt-auto pt-6 border-t border-slate-200">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                💡 <span className="font-medium">Astuce :</span> Réparez et reconditionnez le matériel pour gagner des points de durabilité !
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}