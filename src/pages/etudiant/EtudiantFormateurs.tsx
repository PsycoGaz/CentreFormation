import { useState, useEffect } from 'react';
import { Header } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Award, Loader2, Users } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { etudiantApi } from '@/services/api';
import type { Formateur } from '@/types/api';

export default function EtudiantFormateurs() {
  const [formateurs, setFormateurs] = useState<Formateur[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFormateurs();
  }, []);

  const loadFormateurs = async () => {
    setLoading(true);
    try {
      const response = await etudiantApi.getFormateurs();
      setFormateurs(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des formateurs:', error);
      toast.error('Erreur lors du chargement des formateurs');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="animate-fade-in">
        <Header title="Mes Formateurs" subtitle="Liste des formateurs de vos cours" />
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Header
        title="Mes Formateurs"
        subtitle="Liste des formateurs de vos cours"
      />

      <div className="mt-6">
        {formateurs.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Aucun formateur disponible</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {formateurs.map((formateur, index) => (
              <motion.div
                key={formateur.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-card-hover transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-2xl mb-4">
                        {formateur.prenom?.[0]}{formateur.nom?.[0]}
                      </div>
                      <h3 className="font-semibold text-lg mb-1">
                        {formateur.prenom} {formateur.nom}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        @{formateur.username}
                      </p>
                      
                      <div className="w-full space-y-3">
                        {formateur.email && (
                          <a
                            href={`mailto:${formateur.email}`}
                            className="flex items-center gap-2 text-sm text-primary hover:underline"
                          >
                            <Mail size={16} />
                            <span className="truncate">{formateur.email}</span>
                          </a>
                        )}
                        
                        {formateur.specialite && (
                          <div className="flex items-center justify-center gap-2">
                            <Award size={16} className="text-muted-foreground" />
                            <Badge variant="secondary">{formateur.specialite.nom}</Badge>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
