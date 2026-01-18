import { useState } from 'react';
import { Header } from '@/components/layout';
import { DataTable } from '@/components/shared';
import { mockGroupes, mockEtudiants } from '@/data/mockData';
import { Groupe, Etudiant } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, ArrowLeft, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function FormateurGroupes() {
  const [selectedGroupe, setSelectedGroupe] = useState<Groupe | null>(null);

  const groupeColumns = [
    { key: 'nom' as keyof Groupe, label: 'Nom du groupe' },
    { key: 'description' as keyof Groupe, label: 'Description' },
    { key: 'annee' as keyof Groupe, label: 'Année' },
    {
      key: 'nombreEtudiants' as keyof Groupe,
      label: 'Étudiants',
      render: (groupe: Groupe) => (
        <Badge variant="secondary" className="gap-1">
          <Users size={14} />
          {groupe.nombreEtudiants}
        </Badge>
      ),
    },
  ];

  const etudiantColumns = [
    {
      key: 'nom' as keyof Etudiant,
      label: 'Nom complet',
      render: (etudiant: Etudiant) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
            {etudiant.prenom[0]}{etudiant.nom[0]}
          </div>
          <span className="font-medium">{etudiant.prenom} {etudiant.nom}</span>
        </div>
      ),
    },
    {
      key: 'email' as keyof Etudiant,
      label: 'Email',
      render: (etudiant: Etudiant) => (
        <a href={`mailto:${etudiant.email}`} className="text-primary hover:underline flex items-center gap-1">
          <Mail size={14} />
          {etudiant.email}
        </a>
      ),
    },
    { key: 'dateNaissance' as keyof Etudiant, label: 'Date de naissance' },
  ];

  const filteredEtudiants = selectedGroupe
    ? mockEtudiants.filter((e) => e.groupeId === selectedGroupe.id)
    : [];

  return (
    <div className="animate-fade-in">
      <Header
        title={selectedGroupe ? `Groupe: ${selectedGroupe.nom}` : 'Groupes'}
        subtitle={selectedGroupe ? `Liste des étudiants du groupe` : 'Gérez vos groupes et consultez les étudiants'}
      />

      <AnimatePresence mode="wait">
        {!selectedGroupe ? (
          <motion.div
            key="groupes"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-6"
          >
            <DataTable
              title="Tous les groupes"
              data={mockGroupes}
              columns={groupeColumns}
              onRowClick={(groupe) => setSelectedGroupe(groupe)}
            />
          </motion.div>
        ) : (
          <motion.div
            key="etudiants"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-6"
          >
            <div className="mb-6 flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setSelectedGroupe(null)}
                className="gap-2"
              >
                <ArrowLeft size={16} />
                Retour aux groupes
              </Button>
              <Card className="flex-1 shadow-card">
                <CardContent className="py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                        <Users className="text-primary-foreground" size={24} />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{selectedGroupe.nom}</p>
                        <p className="text-sm text-muted-foreground">{selectedGroupe.description}</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      {filteredEtudiants.length} étudiants
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            <DataTable
              title="Étudiants du groupe"
              data={filteredEtudiants}
              columns={etudiantColumns}
              emptyMessage="Aucun étudiant dans ce groupe"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
