import axios from 'axios';
import type {
  LoginRequest,
  AuthResponse,
  RegisterRequest,
  RegisterResponse,
  InscriptionRequest,
  InscriptionResponse,
  Inscription,
  Cours,
  Formateur,
  FormateurProfile,
  UpdateFormateurProfile,
  Groupe,
  Seance,
  Note,
  Notification,
  Etudiant,
  EtudiantProfile,
  UpdateEtudiantProfile,
  Specialite,
} from '@/types/api';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authApi = {
  login: (credentials: LoginRequest) => 
    api.post<AuthResponse>('/auth/login', credentials),
  register: (data: RegisterRequest) => 
    api.post<RegisterResponse>('/auth/register', data),
  getSpecialites: () => api.get<Specialite[]>('/specialites'),
};

// Formateur API
export const formateurApi = {
  getGroupes: () => api.get<Groupe[]>('/formateur/groupes'),
  getEtudiantsByGroupe: (groupeId: number) => 
    api.get<Etudiant[]>(`/formateur/groupes/${groupeId}/etudiants`),
  getSeances: () => api.get<Seance[]>('/formateur/seances'),
  getPlanning: () => api.get<Seance[]>('/formateur/planning'),
  getCours: () => api.get<Cours[]>('/formateur/cours'),
  getNotes: () => api.get<Note[]>('/formateur/notes'),
  createNote: (note: Partial<Note>) => api.post<Note>('/formateur/notes', note),
  updateNote: (noteId: number, noteData: { valeur?: number; session?: string }) => 
    api.put<Note>(`/formateur/notes/${noteId}`, noteData),
  getProfile: () => api.get<FormateurProfile>('/formateur/profile'),
  updateProfile: (data: UpdateFormateurProfile) => api.put<FormateurProfile>('/formateur/profile', data),
};

// Etudiant API
export const etudiantApi = {
  getPlanning: () => api.get<Seance[]>('/etudiant/planning'),
  getNotes: () => api.get<Note[]>('/etudiant/notes'),
  getNotifications: () => api.get<Notification[]>('/etudiant/notifications'),
  getCours: () => api.get<Cours[]>('/etudiant/cours'),
  getCoursDisponibles: () => api.get<Cours[]>('/etudiant/cours/disponibles'),
  getInscriptions: () => api.get<Inscription[]>('/etudiant/inscriptions'),
  inscrireCours: (request: InscriptionRequest) => 
    api.post<InscriptionResponse>('/etudiant/inscriptions', request),
  annulerInscription: (inscriptionId: number) => 
    api.delete<string>(`/etudiant/inscriptions/${inscriptionId}`),
  getFormateurs: () => api.get<Formateur[]>('/etudiant/formateurs'),
  getProfile: () => api.get<EtudiantProfile>('/etudiant/profile'),
  updateProfile: (data: UpdateEtudiantProfile) => api.put<EtudiantProfile>('/etudiant/profile', data),
};

export default api;
