import { useState, useEffect } from 'react';
import MainRoom from './components/MainRoom';
import LinuxInstallGame from './components/LinuxInstallGame';
import RepairPCGame from './components/RepairPCGame';
import CleanOptimizeGame from './components/CleanOptimizeGame';
import RefurbishGame from './components/RefurbishGame';
import NetworkDiagnosticGame from './components/NetworkDiagnosticGame';
import DigitalSobrietyGame from './components/DigitalSobrietyGame';
import InventoryPanel from './components/InventoryPanel';
import MissionsPanel from './components/MissionsPanel';
import HelpPanel from './components/HelpPanel';
import VictoryScreen from './components/VictoryScreen';
import { saveGame, loadGame, deleteSave } from './utils/storage';

export interface PlayerResources {
  budget: number;
  durabilityPoints: number;
  inclusionPoints: number;
  spareParts: number;
  competenceLevel: number;
}

export type MissionId = 
  | 'linux-install'
  | 'repair-pc'
  | 'clean-optimize'
  | 'refurbish'
  | 'network-diagnostic'
  | 'digital-sobriety';

export type GameScreen = 
  | 'main'
  | 'linux-install'
  | 'repair-pc'
  | 'clean-optimize'
  | 'refurbish'
  | 'network-diagnostic'
  | 'digital-sobriety'
  | 'inventory'
  | 'missions'
  | 'help'
  | 'victory';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('main');
  const [resources, setResources] = useState<PlayerResources>({
    budget: 1000,
    durabilityPoints: 0,
    inclusionPoints: 0,
    spareParts: 10, // Augmenté de 5 à 10 pour permettre de faire plus de missions
    competenceLevel: 1,
  });
  const [completedMissions, setCompletedMissions] = useState<Set<MissionId>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  // Charger la sauvegarde au démarrage
  useEffect(() => {
    const savedGame = loadGame();
    if (savedGame) {
      setResources(savedGame.resources);
      setCompletedMissions(new Set(savedGame.completedMissions));
      console.log('🎮 Partie précédente restaurée');
    }
    setIsLoaded(true);
  }, []);

  // Sauvegarder automatiquement à chaque changement d'état
  useEffect(() => {
    if (isLoaded) {
      saveGame(resources, completedMissions);
    }
  }, [resources, completedMissions, isLoaded]);

  // Nombre total de missions
  const TOTAL_MISSIONS = 6;

  // Vérifier si toutes les missions sont complétées
  const allMissionsCompleted = completedMissions.size === TOTAL_MISSIONS;

  const addReward = (reward: Partial<PlayerResources>) => {
    setResources(prev => ({
      budget: prev.budget + (reward.budget || 0),
      durabilityPoints: prev.durabilityPoints + (reward.durabilityPoints || 0),
      inclusionPoints: prev.inclusionPoints + (reward.inclusionPoints || 0),
      spareParts: prev.spareParts + (reward.spareParts || 0),
      competenceLevel: Math.max(prev.competenceLevel, reward.competenceLevel || prev.competenceLevel),
    }));
  };

  const completeMission = (missionId: MissionId, reward: Partial<PlayerResources>) => {
    const newCompletedMissions = new Set(completedMissions).add(missionId);
    setCompletedMissions(newCompletedMissions);
    addReward(reward);
    
    // Si toutes les missions sont complétées, afficher l'écran de victoire après un court délai
    if (newCompletedMissions.size === TOTAL_MISSIONS) {
      setTimeout(() => {
        setCurrentScreen('victory');
      }, 1500);
    }
  };

  const restartGame = () => {
    // Supprimer la sauvegarde
    deleteSave();

    // Réinitialiser l'état du jeu
    setResources({
      budget: 1000,
      durabilityPoints: 0,
      inclusionPoints: 0,
      spareParts: 10,
      competenceLevel: 1,
    });
    setCompletedMissions(new Set());
    setCurrentScreen('main');

    console.log('🔄 Nouvelle partie démarrée');
  };

  const isMissionCompleted = (missionId: MissionId) => {
    return completedMissions.has(missionId);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'main':
        return <MainRoom resources={resources} onNavigate={setCurrentScreen} completedMissions={completedMissions} />;
      case 'linux-install':
        return <LinuxInstallGame onBack={() => setCurrentScreen('main')} onComplete={(reward) => completeMission('linux-install', reward)} isCompleted={isMissionCompleted('linux-install')} />;
      case 'repair-pc':
        return <RepairPCGame onBack={() => setCurrentScreen('main')} onComplete={(reward) => completeMission('repair-pc', reward)} resources={resources} isCompleted={isMissionCompleted('repair-pc')} />;
      case 'clean-optimize':
        return <CleanOptimizeGame onBack={() => setCurrentScreen('main')} onComplete={(reward) => completeMission('clean-optimize', reward)} isCompleted={isMissionCompleted('clean-optimize')} />;
      case 'refurbish':
        return <RefurbishGame onBack={() => setCurrentScreen('main')} onComplete={(reward) => completeMission('refurbish', reward)} resources={resources} isCompleted={isMissionCompleted('refurbish')} />;
      case 'network-diagnostic':
        return <NetworkDiagnosticGame onBack={() => setCurrentScreen('main')} onComplete={(reward) => completeMission('network-diagnostic', reward)} isCompleted={isMissionCompleted('network-diagnostic')} />;
      case 'digital-sobriety':
        return <DigitalSobrietyGame onBack={() => setCurrentScreen('main')} onComplete={(reward) => completeMission('digital-sobriety', reward)} isCompleted={isMissionCompleted('digital-sobriety')} />;
      case 'inventory':
        return <InventoryPanel resources={resources} onBack={() => setCurrentScreen('main')} />;
      case 'missions':
        return <MissionsPanel onBack={() => setCurrentScreen('main')} onNavigate={setCurrentScreen} completedMissions={completedMissions} />;
      case 'help':
        return <HelpPanel onBack={() => setCurrentScreen('main')} onNavigate={setCurrentScreen} />;
      case 'victory':
        return <VictoryScreen resources={resources} onRestart={restartGame} />;
      default:
        return <MainRoom resources={resources} onNavigate={setCurrentScreen} completedMissions={completedMissions} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
      {renderScreen()}
    </div>
  );
}