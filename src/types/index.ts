export interface Groupe {
  id: number;
  nom: string;
  description?: string;
  nombreEtudiants: number;
  annee: string;
}

export interface Etudiant {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  dateNaissance?: string;
  groupeId: number;
  groupeNom?: string;
}

export interface Formateur {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  specialite?: string;
  telephone?: string;
}

export interface Seance {
  id: number;
  titre: string;
  description?: string;
  dateDebut: string;
  dateFin: string;
  salle?: string;
  groupeId: number;
  groupeNom?: string;
  coursId?: number;
  coursNom?: string;
}

export interface Note {
  id: number;
  valeur: number;
  coefficient: number;
  dateEvaluation: string;
  commentaire?: string;
  etudiantId: number;
  etudiantNom?: string;
  etudiantPrenom?: string;
  coursId?: number;
  coursNom?: string;
  type: 'examen' | 'controle' | 'projet' | 'participation';
}

export interface Notification {
  id: number;
  titre: string;
  message: string;
  dateCreation: string;
  lu: boolean;
  type: 'info' | 'warning' | 'success' | 'error';
}

export interface Cours {
  id: number;
  nom: string;
  description?: string;
  formateurId: number;
  formateurNom?: string;
  duree: number;
  niveau: string;
}

export interface Planning {
  id: number;
  jour: string;
  heureDebut: string;
  heureFin: string;
  cours: string;
  salle: string;
  formateur?: string;
  groupe?: string;
}
