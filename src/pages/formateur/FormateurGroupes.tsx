import { useState, useEffect } from 'react';
import { Header } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, ArrowLeft, Mail, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { formateurApi } from '@/services/api';
import type { Groupe, Etudiant } from '@/types/api';

export default function FormateurGroupes() {
  const [groupes, setGroupes] = useState<Groupe[]>([]);
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [selectedGroupe, setSelectedGroupe] = useState<Groupe | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingEtudiants, setLoadingEtudiants] = useState(false);

  useEffect(() => {
    loadGroupes();
  }, []);

  const loadGroupes = async () => {
    setLoading(true);
    try {
      const response = await formateurApi.getGroupes();
      setGroupes(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des groupes:', error);
      toast.error('Erreur lors du chargement des groupes');
    } finally {
      setLoading(false);
    }
  };

  const loadEtudiants = async (groupeId: number) => {
    setLoadingEtudiants(true);
    try {
      const response = await formateurApi.getEtudiantsByGroupe(groupeId);
      setEtudiants(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des étudiants:', error);
      toast.error('Erreur lors du chargement des étudiants');
    } finally {
      setLoadingEtudiants(false);
    }
  };

  const handleGroupeClick = (groupe: Groupe) => {
    setSelectedGroupe(groupe);
    loadEtudiants(groupe.id);
  };

  if (loading) {
    return (
      <div className="animate-fade-in">
        <Header title="Groupes" subtitle="Gérez vos groupes et consultez les étudiants" />
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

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
            {groupes.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Users className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Aucun groupe disponible</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groupes.map((groupe, index) => (
                  <motion.div
                    key={groupe.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card 
                      className="hover:shadow-card-hover transition-shadow cursor-pointer"
                      onClick={() => handleGroupeClick(groupe)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                            <Users className="text-primary-foreground" size={24} />
                          </div>
                        </div>
                        <h3 className="font-semibold text-lg mb-2">{groupe.nom}</h3>
                        <p className="text-sm text-muted-foreground">{groupe.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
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
                      {etudiants.length} étudiants
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {loadingEtudiants ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : etudiants.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Users className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Aucun étudiant dans ce groupe</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {etudiants.map((etudiant, index) => (
                  <motion.div
                    key={etudiant.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex flex-col items-center text-center">
                          <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-xl mb-4">
                            {etudiant.prenom?.[0]}{etudiant.nom?.[0]}
                          </div>
                          <h3 className="font-semibold text-lg mb-1">
                            {etudiant.prenom} {etudiant.nom}
                          </h3>
                          {etudiant.matricule && (
                            <p className="text-sm text-muted-foreground mb-3">
                              {etudiant.matricule}
                            </p>
                          )}
                          {etudiant.email && (
                            <a
                              href={`mailto:${etudiant.email}`}
                              className="flex items-center gap-2 text-sm text-primary hover:underline"
                            >
                              <Mail size={16} />
                              <span className="truncate">{etudiant.email}</span>
                            </a>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
