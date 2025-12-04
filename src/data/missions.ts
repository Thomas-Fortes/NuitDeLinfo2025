import { MissionId } from '../App';

export interface MissionData {
  id: MissionId;
  title: string;
  description: string;
  rewards: { durability: number; inclusion: number; budget: number };
  hints: string[];
  objective: string;
}

export const MISSIONS_DATA: Record<MissionId, MissionData> = {
  'linux-install': {
    id: 'linux-install',
    title: 'Installation Linux',
    description: 'Ordonnez correctement les étapes d\'installation de Linux',
    rewards: { durability: 50, inclusion: 30, budget: 0 },
    hints: [
      'Commencez par choisir la distribution avant de la télécharger',
      'La clé USB doit être créée avant de démarrer dessus',
      'Le partitionnement se fait pendant l\'installation',
      'La configuration se fait après l\'installation de base',
    ],
    objective: 'Glissez-déposez les 8 étapes dans le bon ordre chronologique pour installer un système Linux fonctionnel. Récompense : +3 pièces détachées !',
  },
  'repair-pc': {
    id: 'repair-pc',
    title: 'Réparer un PC',
    description: 'Diagnostiquez et remplacez les composants défaillants',
    rewards: { durability: 100, inclusion: 0, budget: -85 },
    hints: [
      'Vérifiez tous les composants marqués comme défectueux',
      'Choisissez l\'action appropriée selon l\'état (réparer, remplacer, nettoyer)',
      'Gérez votre budget : vous avez 1000€ et l\'opération coûte 85€',
      'Nécessite 4 pièces détachées - assurez-vous d\'en avoir assez avant de commencer',
    ],
    objective: 'Identifiez les composants problématiques et effectuez les bonnes actions de réparation. Coût : 4 pièces détachées.',
  },
  'clean-optimize': {
    id: 'clean-optimize',
    title: 'Nettoyer et optimiser',
    description: 'Nettoyez et optimisez tous les éléments d\'un PC',
    rewards: { durability: 80, inclusion: 0, budget: 20 },
    hints: [
      'Cliquez sur tous les éléments marqués en rouge',
      'Les ventilateurs et radiateurs doivent être nettoyés',
      'N\'oubliez pas les fichiers temporaires et logiciels inutiles',
      'Vérifiez bien tous les 7 éléments à nettoyer',
    ],
    objective: 'Cliquez sur chaque élément nécessitant un nettoyage ou une optimisation jusqu\'à ce que tous soient traités. Récompense : +2 pièces détachées !',
  },
  'refurbish': {
    id: 'refurbish',
    title: 'Reconditionner une tablette',
    description: 'Effectuez les opérations nécessaires pour remettre la tablette en état',
    rewards: { durability: 120, inclusion: 80, budget: 50 },
    hints: [
      'Les opérations marquées "Obligatoire" doivent absolument être effectuées',
      'Vérifiez que vous avez assez de budget et de pièces détachées',
      'Le coût total des opérations obligatoires est de 60€ et 2 pièces',
      'Faites d\'autres missions avant pour accumuler des pièces détachées',
    ],
    objective: 'Sélectionnez au minimum toutes les opérations obligatoires tout en gérant votre budget. Nécessite au moins 2 pièces détachées.',
  },
  'network-diagnostic': {
    id: 'network-diagnostic',
    title: 'Diagnostic réseau',
    description: 'Diagnostiquez et corrigez les problèmes de connectivité',
    rewards: { durability: 90, inclusion: 60, budget: 0 },
    hints: [
      'Phase 1 : Diagnostiquez tous les éléments marqués en rouge',
      'Phase 2 : Sélectionnez uniquement les solutions correctes',
      'Ne choisissez pas les solutions pour les équipements qui fonctionnent bien',
      'Il y a 4 problèmes à résoudre au total',
    ],
    objective: 'Diagnostiquez d\'abord tous les problèmes, puis proposez les bonnes solutions pour chacun.',
  },
  'digital-sobriety': {
    id: 'digital-sobriety',
    title: 'Sobriété numérique',
    description: 'Réduisez l\'empreinte environnementale du système',
    rewards: { durability: 150, inclusion: 50, budget: 30 },
    hints: [
      'Effectuez chaque action une par une dans l\'ordre proposé',
      'Chaque action économise du stockage et/ou de l\'énergie',
      'Complétez les 6 actions pour valider la mission',
      'Suivez les indications pour maximiser l\'impact environnemental',
    ],
    objective: 'Réalisez toutes les 6 actions de sobriété numérique pour optimiser la consommation.',
  },
};