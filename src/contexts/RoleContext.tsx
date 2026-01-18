import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'formateur' | 'etudiant';

interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: UserRole;
}

interface RoleContextType {
  role: UserRole;
  user: User;
  setRole: (role: UserRole) => void;
  isFormateur: boolean;
  isEtudiant: boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

const mockUsers: Record<UserRole, User> = {
  formateur: {
    id: 1,
    nom: 'Dupont',
    prenom: 'Marie',
    email: 'marie.dupont@ecole.fr',
    role: 'formateur',
  },
  etudiant: {
    id: 2,
    nom: 'Martin',
    prenom: 'Lucas',
    email: 'lucas.martin@ecole.fr',
    role: 'etudiant',
  },
};

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>('formateur');

  const value: RoleContextType = {
    role,
    user: mockUsers[role],
    setRole,
    isFormateur: role === 'formateur',
    isEtudiant: role === 'etudiant',
  };

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}
