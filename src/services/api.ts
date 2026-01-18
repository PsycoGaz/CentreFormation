import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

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
  getFormateurs: () => api.get('/etudiant/formateurs'),
};

export default api;
