import { Header } from '@/components/layout';
import { StatsCard } from '@/components/shared';
import { motion } from 'framer-motion';
import { Users, Calendar, BookOpen, TrendingUp, Clock, Award, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { useState, useEffect } from 'react';
import { formateurApi } from '@/services/api';
import type { Groupe, Seance, Note } from '@/types/api';
import { toast } from 'sonner';

dayjs.locale('fr');

export default function FormateurDashboard() {
  const [loading, setLoading] = useState(true);
  const [groupes, setGroupes] = useState<Groupe[]>([]);
  const [seances, setSeances] = useState<Seance[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [totalEtudiants, setTotalEtudiants] = useState(0);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [groupesData, seancesData, notesData] = await Promise.all([
        formateurApi.getGroupes(),
        formateurApi.getSeances(),
        formateurApi.getNotes(),
      ]);
      setGroupes(groupesData.data);
      setSeances(seancesData.data);
      setNotes(notesData.data);

      // Calculer le nombre total d'étudiants en chargeant les étudiants de chaque groupe
      let total = 0;
      for (const groupe of groupesData.data) {
        try {
          const etudiantsResponse = await formateurApi.getEtudiantsByGroupe(groupe.id);
          const nombreEtudiants = etudiantsResponse.data.length;
          total += nombreEtudiants;
          // Mettre à jour le groupe avec le nombre réel
          groupe.nombreEtudiants = nombreEtudiants;
        } catch (error) {
          console.error(`Erreur lors du chargement des étudiants du groupe ${groupe.id}:`, error);
        }
      }
      setTotalEtudiants(total);
      setGroupes([...groupesData.data]); // Re-render avec les nombres mis à jour
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      toast.error('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  const todayDate = dayjs().format('YYYY-MM-DD');
  const todaySeances = seances.filter((s) => s.date === todayDate);
  const averageNote = notes.length > 0 
    ? notes.reduce((acc, n) => acc + n.valeur, 0) / notes.length 
    : 0;
  const upcomingSeances = seances
    .filter((s) => dayjs(s.date).isAfter(dayjs()))
    .sort((a, b) => dayjs(a.date).diff(dayjs(b.date)))
    .slice(0, 3);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Header
        title="Tableau de bord"
        subtitle="Bienvenue, voici un aperçu de votre activité"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        <StatsCard
          title="Total Étudiants"
          value={totalEtudiants}
          icon={Users}
          description="Tous groupes confondus"
          variant="primary"
          delay={0}
        />
        <StatsCard
          title="Groupes"
          value={groupes.length}
          icon={TrendingUp}
          description="Groupes actifs"
          delay={1}
        />
        <StatsCard
          title="Séances aujourd'hui"
          value={todaySeances.length}
          icon={Calendar}
          description={todaySeances.length > 0 ? `${todaySeances.length} séance(s)` : 'Aucune séance'}
          variant="accent"
          delay={2}
        />
        <StatsCard
          title="Moyenne générale"
          value={averageNote > 0 ? `${averageNote.toFixed(1)}/20` : 'N/A'}
          icon={Award}
          trend={averageNote >= 10 ? { value: 2.5, positive: true } : undefined}
          delay={3}
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Upcoming Sessions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="shadow-card h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-display">
                <Clock className="w-5 h-5 text-primary" />
                Prochaines séances
              </CardTitle>
            </CardHeader>
            <CardContent>
              {upcomingSeances.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  Aucune séance à venir
                </p>
              ) : (
                <div className="space-y-4">
                  {upcomingSeances.map((seance, index) => (
                    <motion.div
                      key={seance.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                          <BookOpen className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{seance.coursNom || seance.cours?.titre || 'Séance'}</p>
                          <p className="text-sm text-muted-foreground">
                            {seance.groupeNom || seance.groupe?.nom || '-'} • {seance.salle || '-'}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary">
                          {dayjs(seance.date).format('DD MMM')}
                        </Badge>
                        <p className="text-sm text-muted-foreground mt-1">
                          {seance.heureDebut}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="shadow-card h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-display">
                <TrendingUp className="w-5 h-5 text-primary" />
                Aperçu des groupes
              </CardTitle>
            </CardHeader>
            <CardContent>
              {groupes.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  Aucun groupe disponible
                </p>
              ) : (
                <div className="space-y-4">
                  {groupes.map((groupe, index) => (
                    <motion.div
                      key={groupe.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="p-4 rounded-xl border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-foreground">{groupe.nom}</p>
                          <p className="text-sm text-muted-foreground">{groupe.niveau || '-'}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">{groupe.nombreEtudiants || 0}</p>
                          <p className="text-xs text-muted-foreground">étudiants</p>
                        </div>
                      </div>
                      <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(((groupe.nombreEtudiants || 0) / 30) * 100, 100)}%` }}
                          transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                          className="h-full gradient-primary rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Today's Schedule Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-8"
      >
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl font-display">
              <Calendar className="w-5 h-5 text-primary" />
              Emploi du temps - Aujourd'hui
            </CardTitle>
          </CardHeader>
          <CardContent>
            {todaySeances.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                Aucune séance aujourd'hui
              </p>
            ) : (
              <div className="space-y-4">
                {todaySeances.map((slot, index) => (
                  <motion.div
                    key={slot.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-center min-w-[60px]">
                        <p className="text-lg font-bold text-primary">{slot.heureDebut}</p>
                        <p className="text-xs text-muted-foreground">{slot.heureFin}</p>
                      </div>
                      <div className="w-px h-12 bg-border" />
                      <div>
                        <p className="font-semibold text-foreground">{slot.coursNom || slot.cours?.titre || 'Cours'}</p>
                        <p className="text-sm text-muted-foreground">
                          {slot.groupeNom || slot.groupe?.nom || 'Groupe'} • {slot.salle || 'Salle'}
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline">{slot.salle || 'N/A'}</Badge>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
