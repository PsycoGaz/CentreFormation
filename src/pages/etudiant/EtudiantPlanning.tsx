import { useState, useEffect } from 'react';
import { Header } from '@/components/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, MapPin, BookOpen, Loader2, User, GraduationCap } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import isoWeek from 'dayjs/plugin/isoWeek';
import { etudiantApi } from '@/services/api';
import type { Seance } from '@/types/api';

dayjs.extend(isoWeek);
dayjs.locale('fr');

export default function EtudiantPlanning() {
  const [seances, setSeances] = useState<Seance[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedWeek, setSelectedWeek] = useState(0); // 0 = current week, 1 = next week, etc.

  useEffect(() => {
    loadPlanning();
  }, []);

  const loadPlanning = async () => {
    setLoading(true);
    try {
      const response = await etudiantApi.getPlanning();
      setSeances(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement du planning:', error);
      toast.error('Erreur lors du chargement du planning');
    } finally {
      setLoading(false);
    }
  };

  // Group seances by date
  const groupedSeances = seances.reduce((acc, seance) => {
    const date = seance.date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(seance);
    return acc;
  }, {} as Record<string, Seance[]>);

  // Sort dates and get them for current week
  const currentWeekStart = dayjs().add(selectedWeek, 'week').startOf('isoWeek');
  const currentWeekEnd = dayjs().add(selectedWeek, 'week').endOf('isoWeek');
  
  const weekDates = Array.from({ length: 7 }, (_, i) => 
    currentWeekStart.add(i, 'day').format('YYYY-MM-DD')
  );

  const weekSeances = weekDates.map(date => ({
    date,
    seances: (groupedSeances[date] || []).sort((a, b) => 
      a.heureDebut.localeCompare(b.heureDebut)
    )
  }));

  if (loading) {
    return (
      <div className="animate-fade-in">
        <Header title="Emploi du temps" subtitle="Votre planning hebdomadaire" />
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Header
        title="Emploi du temps"
        subtitle="Votre planning hebdomadaire"
      />

      {/* Week Navigation */}
      <div className="flex items-center justify-between mt-6 mb-4">
        <button
          onClick={() => setSelectedWeek(selectedWeek - 1)}
          className="px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors"
        >
          ← Semaine précédente
        </button>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Semaine du</p>
          <p className="font-semibold">
            {currentWeekStart.format('DD MMM')} - {currentWeekEnd.format('DD MMM YYYY')}
          </p>
        </div>
        <button
          onClick={() => setSelectedWeek(selectedWeek + 1)}
          className="px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors"
        >
          Semaine suivante →
        </button>
      </div>

      <div className="mt-6">
        {seances.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Aucune séance prévue</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {weekSeances.map((dayData, dayIndex) => {
              const dayDate = dayjs(dayData.date);
              const isToday = dayDate.isSame(dayjs(), 'day');
              
              return (
                <motion.div
                  key={dayData.date}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: dayIndex * 0.05 }}
                >
                  <Card className={isToday ? 'border-primary shadow-lg' : ''}>
                    <CardHeader className={`pb-3 ${isToday ? 'bg-primary/5' : 'bg-muted/30'}`}>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Calendar size={18} />
                          <span className="capitalize">{dayDate.format('dddd DD MMMM')}</span>
                          {isToday && (
                            <Badge variant="default" className="ml-2">Aujourd'hui</Badge>
                          )}
                        </CardTitle>
                        <Badge variant="outline">
                          {dayData.seances.length} séance{dayData.seances.length > 1 ? 's' : ''}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-4">
                      {dayData.seances.length === 0 ? (
                        <p className="text-center text-muted-foreground py-4">Aucune séance ce jour</p>
                      ) : (
                        <div className="space-y-3">
                          {dayData.seances.map((seance, index) => (
                            <motion.div
                              key={seance.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="relative"
                            >
                              <div className="flex gap-4 p-4 rounded-lg border bg-card hover:shadow-md transition-shadow">
                                {/* Time indicator */}
                                <div className="flex flex-col items-center justify-center min-w-[80px] p-3 rounded-lg bg-primary/10 text-primary">
                                  <Clock size={18} className="mb-1" />
                                  <span className="text-sm font-semibold">{seance.heureDebut}</span>
                                  <span className="text-xs">-</span>
                                  <span className="text-sm font-semibold">{seance.heureFin}</span>
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                  <div className="flex items-start justify-between gap-3 mb-2">
                                    <div>
                                      <h4 className="font-semibold text-base flex items-center gap-2">
                                        <BookOpen size={16} className="text-primary" />
                                        {seance.titre}
                                      </h4>
                                      {(seance.coursTitre || seance.cours?.titre) && (
                                        <p className="text-sm text-muted-foreground mt-1">
                                          {seance.coursTitre || seance.cours?.titre}
                                        </p>
                                      )}
                                    </div>
                                    {seance.groupe && (
                                      <Badge variant="secondary" className="shrink-0">
                                        {seance.groupe.nom}
                                      </Badge>
                                    )}
                                  </div>

                                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                    {(seance.salleNom || seance.salle) && (
                                      <div className="flex items-center gap-1.5">
                                        <MapPin size={14} />
                                        <span>{seance.salleNom || seance.salle}</span>
                                      </div>
                                    )}
                                    {seance.formateur && (
                                      <div className="flex items-center gap-1.5">
                                        <GraduationCap size={14} />
                                        <span>
                                          {seance.formateur.prenom} {seance.formateur.nom}
                                        </span>
                                      </div>
                                    )}
                                  </div>

                                  {seance.description && (
                                    <p className="mt-2 text-sm text-muted-foreground italic border-l-2 border-primary/30 pl-3">
                                      {seance.description}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
