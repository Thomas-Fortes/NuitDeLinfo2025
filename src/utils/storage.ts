import { PlayerResources, MissionId } from '../App';

const STORAGE_KEY = 'gamified-repair-game-save';

export interface GameSaveData {
  resources: PlayerResources;
  completedMissions: MissionId[];
  lastSaved: string;
}

/**
 * Sauvegarde l'état du jeu dans le localStorage
 */
export const saveGame = (resources: PlayerResources, completedMissions: Set<MissionId>): void => {
  try {
    const saveData: GameSaveData = {
      resources,
      completedMissions: Array.from(completedMissions),
      lastSaved: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
    console.log('✅ Partie sauvegardée automatiquement');
  } catch (error) {
    console.error('❌ Erreur lors de la sauvegarde:', error);
  }
};

/**
 * Charge l'état du jeu depuis le localStorage
 */
export const loadGame = (): GameSaveData | null => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (!savedData) {
      return null;
    }
    const parsed = JSON.parse(savedData) as GameSaveData;
    console.log('✅ Partie chargée depuis la sauvegarde');
    return parsed;
  } catch (error) {
    console.error('❌ Erreur lors du chargement:', error);
    return null;
  }
};

/**
 * Supprime la sauvegarde du localStorage
 */
export const deleteSave = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log('✅ Sauvegarde supprimée');
  } catch (error) {
    console.error('❌ Erreur lors de la suppression:', error);
  }
};

/**
 * Vérifie si une sauvegarde existe
 */
export const hasSavedGame = (): boolean => {
  return localStorage.getItem(STORAGE_KEY) !== null;
};
