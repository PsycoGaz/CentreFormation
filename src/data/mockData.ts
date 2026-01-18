import { Groupe, Etudiant, Seance, Note, Planning, Notification, Cours, Formateur } from '@/types';

// Mock data for development and demo

export const mockGroupes: Groupe[] = [
  { id: 1, nom: 'L3 Informatique', description: 'Licence 3 Informatique', nombreEtudiants: 25, annee: '2024-2025' },
  { id: 2, nom: 'M1 Data Science', description: 'Master 1 Data Science', nombreEtudiants: 18, annee: '2024-2025' },
  { id: 3, nom: 'M2 IA', description: 'Master 2 Intelligence Artificielle', nombreEtudiants: 15, annee: '2024-2025' },
];

export const mockEtudiants: Etudiant[] = [
  { id: 1, nom: 'Martin', prenom: 'Lucas', email: 'lucas.martin@ecole.fr', groupeId: 1, groupeNom: 'L3 Informatique', dateNaissance: '2002-03-15' },
  { id: 2, nom: 'Bernard', prenom: 'Emma', email: 'emma.bernard@ecole.fr', groupeId: 1, groupeNom: 'L3 Informatique', dateNaissance: '2001-07-22' },
  { id: 3, nom: 'Petit', prenom: 'Hugo', email: 'hugo.petit@ecole.fr', groupeId: 1, groupeNom: 'L3 Informatique', dateNaissance: '2002-01-10' },
  { id: 4, nom: 'Dubois', prenom: 'Léa', email: 'lea.dubois@ecole.fr', groupeId: 2, groupeNom: 'M1 Data Science', dateNaissance: '2000-11-05' },
  { id: 5, nom: 'Moreau', prenom: 'Nathan', email: 'nathan.moreau@ecole.fr', groupeId: 2, groupeNom: 'M1 Data Science', dateNaissance: '2001-04-18' },
];

export const mockSeances: Seance[] = [
  { id: 1, titre: 'Introduction à React', dateDebut: '2025-01-20T09:00:00', dateFin: '2025-01-20T12:00:00', salle: 'A101', groupeId: 1, groupeNom: 'L3 Informatique', coursNom: 'Développement Web' },
  { id: 2, titre: 'Machine Learning Basics', dateDebut: '2025-01-20T14:00:00', dateFin: '2025-01-20T17:00:00', salle: 'B205', groupeId: 2, groupeNom: 'M1 Data Science', coursNom: 'Machine Learning' },
  { id: 3, titre: 'Deep Learning Avancé', dateDebut: '2025-01-21T09:00:00', dateFin: '2025-01-21T12:00:00', salle: 'C301', groupeId: 3, groupeNom: 'M2 IA', coursNom: 'Deep Learning' },
  { id: 4, titre: 'API REST avec Spring Boot', dateDebut: '2025-01-22T09:00:00', dateFin: '2025-01-22T12:00:00', salle: 'A101', groupeId: 1, groupeNom: 'L3 Informatique', coursNom: 'Développement Web' },
];

export const mockNotes: Note[] = [
  { id: 1, valeur: 16.5, coefficient: 2, dateEvaluation: '2025-01-10', etudiantId: 1, etudiantNom: 'Martin', etudiantPrenom: 'Lucas', coursNom: 'Développement Web', type: 'examen', commentaire: 'Excellent travail' },
  { id: 2, valeur: 14, coefficient: 1, dateEvaluation: '2025-01-08', etudiantId: 1, etudiantNom: 'Martin', etudiantPrenom: 'Lucas', coursNom: 'Algorithmes', type: 'controle' },
  { id: 3, valeur: 18, coefficient: 3, dateEvaluation: '2025-01-15', etudiantId: 2, etudiantNom: 'Bernard', etudiantPrenom: 'Emma', coursNom: 'Développement Web', type: 'projet', commentaire: 'Projet très bien réalisé' },
  { id: 4, valeur: 12.5, coefficient: 1, dateEvaluation: '2025-01-05', etudiantId: 3, etudiantNom: 'Petit', etudiantPrenom: 'Hugo', coursNom: 'Base de données', type: 'controle' },
  { id: 5, valeur: 15, coefficient: 2, dateEvaluation: '2025-01-12', etudiantId: 4, etudiantNom: 'Dubois', etudiantPrenom: 'Léa', coursNom: 'Machine Learning', type: 'examen' },
];

export const mockPlanning: Planning[] = [
  { id: 1, jour: 'Lundi', heureDebut: '09:00', heureFin: '12:00', cours: 'Développement Web', salle: 'A101', formateur: 'Marie Dupont', groupe: 'L3 Informatique' },
  { id: 2, jour: 'Lundi', heureDebut: '14:00', heureFin: '17:00', cours: 'Machine Learning', salle: 'B205', formateur: 'Jean Leclerc', groupe: 'M1 Data Science' },
  { id: 3, jour: 'Mardi', heureDebut: '09:00', heureFin: '12:00', cours: 'Deep Learning', salle: 'C301', formateur: 'Marie Dupont', groupe: 'M2 IA' },
  { id: 4, jour: 'Mardi', heureDebut: '14:00', heureFin: '17:00', cours: 'Algorithmes', salle: 'A102', formateur: 'Pierre Martin', groupe: 'L3 Informatique' },
  { id: 5, jour: 'Mercredi', heureDebut: '09:00', heureFin: '12:00', cours: 'Base de données', salle: 'B201', formateur: 'Sophie Blanc', groupe: 'L3 Informatique' },
  { id: 6, jour: 'Jeudi', heureDebut: '09:00', heureFin: '12:00', cours: 'Développement Web', salle: 'A101', formateur: 'Marie Dupont', groupe: 'L3 Informatique' },
  { id: 7, jour: 'Vendredi', heureDebut: '09:00', heureFin: '12:00', cours: 'Projet Tutoré', salle: 'Lab1', formateur: 'Marie Dupont', groupe: 'L3 Informatique' },
];

export const mockNotifications: Notification[] = [
  { id: 1, titre: 'Nouvelle note disponible', message: 'Votre note de Développement Web a été publiée.', dateCreation: '2025-01-18T10:30:00', lu: false, type: 'info' },
  { id: 2, titre: 'Séance annulée', message: 'La séance de Machine Learning du 20/01 est annulée.', dateCreation: '2025-01-17T14:00:00', lu: false, type: 'warning' },
  { id: 3, titre: 'Inscription validée', message: 'Votre inscription au cours de Deep Learning est confirmée.', dateCreation: '2025-01-15T09:00:00', lu: true, type: 'success' },
  { id: 4, titre: 'Rappel', message: 'N\'oubliez pas de rendre votre projet avant le 25/01.', dateCreation: '2025-01-14T16:00:00', lu: true, type: 'info' },
];

export const mockCours: Cours[] = [
  { id: 1, nom: 'Développement Web', description: 'Frontend et Backend avec React et Spring Boot', formateurId: 1, formateurNom: 'Marie Dupont', duree: 48, niveau: 'Intermédiaire' },
  { id: 2, nom: 'Machine Learning', description: 'Introduction aux algorithmes de ML', formateurId: 2, formateurNom: 'Jean Leclerc', duree: 36, niveau: 'Avancé' },
  { id: 3, nom: 'Deep Learning', description: 'Réseaux de neurones et architectures profondes', formateurId: 1, formateurNom: 'Marie Dupont', duree: 40, niveau: 'Expert' },
  { id: 4, nom: 'Base de données', description: 'SQL, NoSQL et modélisation', formateurId: 3, formateurNom: 'Sophie Blanc', duree: 32, niveau: 'Intermédiaire' },
  { id: 5, nom: 'Algorithmes', description: 'Structures de données et complexité', formateurId: 4, formateurNom: 'Pierre Martin', duree: 40, niveau: 'Intermédiaire' },
];

export const mockFormateurs: Formateur[] = [
  { id: 1, nom: 'Dupont', prenom: 'Marie', email: 'marie.dupont@ecole.fr', specialite: 'Développement Web, IA', telephone: '01 23 45 67 89' },
  { id: 2, nom: 'Leclerc', prenom: 'Jean', email: 'jean.leclerc@ecole.fr', specialite: 'Machine Learning', telephone: '01 23 45 67 90' },
  { id: 3, nom: 'Blanc', prenom: 'Sophie', email: 'sophie.blanc@ecole.fr', specialite: 'Base de données', telephone: '01 23 45 67 91' },
  { id: 4, nom: 'Martin', prenom: 'Pierre', email: 'pierre.martin@ecole.fr', specialite: 'Algorithmique', telephone: '01 23 45 67 92' },
];
