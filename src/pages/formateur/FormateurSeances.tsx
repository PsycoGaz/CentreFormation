import { useState, useEffect } from 'react';
import { Header } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Clock, MapPin, BookOpen, Loader2, Users } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { formateurApi } from '@/services/api';
import type { Seance } from '@/types/api';

dayjs.locale('fr');

export default function FormateurSeances() {
  const [seances, setSeances] = useState<Seance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSeances();
  }, []);

  const loadSeances = async () => {
    setLoading(true);
    try {
      const response = await formateurApi.getSeances();
      setSeances(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des séances:', error);
      toast.error('Erreur lors du chargement des séances');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="animate-fade-in">
        <Header title="Séances" subtitle="Consultez et gérez vos séances de cours" />
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Header
        title="Séances"
        subtitle="Consultez et gérez vos séances de cours"
      />

      <div className="mt-6">
        {seances.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Aucune séance programmée</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {seances.map((seance, index) => (
              <motion.div
                key={seance.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-card-hover transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                            <BookOpen className="text-primary-foreground" size={20} />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{seance.titre}</h3>
                            {seance.cours && (
                              <p className="text-sm text-muted-foreground">{seance.cours.titre}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className="space-y-2 ml-15">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar size={16} />
                            <span>{dayjs(seance.dateDebut).format('dddd DD MMMM YYYY')}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock size={16} />
                            <span>
                              {dayjs(seance.dateDebut).format('HH:mm')} - {dayjs(seance.dateFin).format('HH:mm')}
                            </span>
                          </div>
                          {seance.salle && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin size={16} />
                              <Badge variant="outline">{seance.salle}</Badge>
                            </div>
                          )}
                          {seance.groupe && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Users size={16} />
                              <Badge variant="secondary">{seance.groupe.nom}</Badge>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {seance.description && (
                      <p className="mt-4 text-sm text-muted-foreground ml-15">
                        {seance.description}
                      </p>
                    )}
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
