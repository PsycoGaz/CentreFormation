import axios from 'axios';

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
  login: (credentials: { email: string; password: string }) => 
    api.post('/auth/login', credentials),
  register: (data: {
    username: string;
    email: string;
    password: string;
    nom?: string;
    prenom?: string;
    userType: 'ETUDIANT' | 'FORMATEUR';
    matricule?: string;
    specialiteId?: number;
  }) => api.post('/auth/register', data),
};

// Formateur API
export const formateurApi = {
  getGroupes: () => api.get('/formateur/groupes'),
  getEtudiantsByGroupe: (groupeId: number) => api.get(`/formateur/groupes/${groupeId}/etudiants`),
  getSeances: () => api.get('/formateur/seances'),
  getPlanning: () => api.get('/formateur/planning'),
  getNotes: () => api.get('/formateur/notes'),
  createNote: (note: any) => api.post('/formateur/notes', note),
  updateNote: (noteId: number, note: any) => api.put(`/formateur/notes/${noteId}`, note),
};

// Etudiant API
export const etudiantApi = {
  getPlanning: () => api.get('/etudiant/planning'),
  getNotes: () => api.get('/etudiant/notes'),
  getNotifications: () => api.get('/etudiant/notifications'),
  getCours: () => api.get('/etudiant/cours'),
  getCoursDisponibles: () => api.get('/etudiant/cours/disponibles'),
  inscrireCours: (coursId: number) => api.post(`/etudiant/cours/${coursId}/inscription`),
  getFormateurs: () => api.get('/etudiant/formateurs'),
};

export default api;
