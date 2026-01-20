// ==================== AUTH DTOs ====================

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  username: string;
  role: string;
  type?: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  nom?: string;
  prenom?: string;
  userType: 'ETUDIANT' | 'FORMATEUR';
  matricule?: string;
  specialiteId?: number;
}

export interface RegisterResponse {
  message: string;
  username: string;
  userType: string;
  userId: number;
}

// ==================== INSCRIPTION DTOs ====================

export interface InscriptionRequest {
  coursId: number;
}

export interface InscriptionResponse {
  inscriptionId: number;
  coursId: number;
  coursCode: string;
  coursTitre: string;
  dateInscription: string;
  statut: string;
  message: string;
}

export interface Inscription {
  inscriptionId: number;
  dateInscription: string;
  statut: 'INSCRIT' | 'EN_ATTENTE' | 'ANNULE' | 'TERMINE';
  coursId: number;
  coursCode: string;
  coursTitre: string;
  coursDescription?: string;
  coursVolumeHoraire?: number;
  formateurNom?: string;
  formateurPrenom?: string;
  // Pour compatibilité avec l'ancien format
  id?: number;
  cours?: {
    id: number;
    code: string;
    titre: string;
    description?: string;
    volumeHoraire?: number;
  };
  etudiant?: {
    id: number;
    nom?: string;
    prenom?: string;
    email?: string;
  };
}

// ==================== COURS ====================

export interface Cours {
  id?: number;
  coursId?: number;
  code: string;
  titre: string;
  description?: string;
  volumeHoraire?: number;
  formateurNom?: string;
  formateurPrenom?: string;
  formateurEmail?: string;
  formateur?: Formateur;
}

// ==================== SPECIALITE ====================

export interface Specialite {
  id: number;
  nom: string;
  description?: string;
}

// ==================== FORMATEUR ====================

export interface Formateur {
  id: number;
  username: string;
  nom?: string;
  prenom?: string;
  email?: string;
  telephone?: string;
  adresse?: string;
  specialite?: {
    id: number;
    nom: string;
  };
}

export interface FormateurProfile {
  id: number;
  username: string;
  nom?: string;
  prenom?: string;
  email?: string;
  telephone?: string;
  adresse?: string;
  specialite?: {
    id: number;
    nom: string;
  };
}

export interface UpdateFormateurProfile {
  nom?: string;
  prenom?: string;
  password?: string;
  confirmPassword?: string;
}

// ==================== ETUDIANT ====================

export interface Etudiant {
  id: number;
  username: string;
  matricule?: string;
  cin?: string;
  nom?: string;
  prenom?: string;
  email?: string;
  telephone?: string;
  adresse?: string;
  dateInscription?: string;
}

export interface EtudiantProfile {
  id: number;
  username: string;
  cin?: string;
  nom?: string;
  prenom?: string;
  email?: string;
  telephone?: string;
  adresse?: string;
  dateInscription?: string;
}

export interface UpdateEtudiantProfile {
  nom?: string;
  prenom?: string;
  password?: string;
  confirmPassword?: string;
}

// ==================== GROUPE ====================

export interface Groupe {
  id: number;
  nom: string;
  description?: string;
  niveau?: string;
  nombreEtudiants?: number;
}

// ==================== SEANCE ====================

export interface Seance {
  id: number;
  titre?: string;
  description?: string;
  date: string;
  heureDebut: string;
  heureFin: string;
  salle?: string;
  salleNom?: string;
  cours?: Cours;
  coursNom?: string;
  coursTitre?: string;
  formateur?: Formateur;
  formateurNom?: string;
  groupe?: Groupe;
  groupeNom?: string;
}

// ==================== NOTE ====================

export interface Note {
  id: number;
  valeur: number;
  session?: string;
  dateEvaluation?: string;
  coefficient?: number;
  type?: string;
  commentaire?: string;
  etudiant?: Etudiant;
  etudiantNom?: string;
  etudiantPrenom?: string;
  cours?: Cours;
  coursNom?: string;
  coursTitre?: string;
  groupe?: Groupe;
  groupeNom?: string;
  formateur?: Formateur;
}

// ==================== NOTIFICATION ====================

export interface Notification {
  id: number;
  titre: string;
  message: string;
  dateEnvoi: string;
  lu: boolean;
  type?: string;
}
