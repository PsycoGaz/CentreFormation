import { Header } from '@/components/layout';
import { StatsCard } from '@/components/shared';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, Bell, TrendingUp, Clock, Award, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NoteBadge } from '@/components/shared';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { useState, useEffect } from 'react';
import { etudiantApi } from '@/services/api';
import type { Note, Seance, Notification, Inscription } from '@/types/api';
import { toast } from 'sonner';

dayjs.locale('fr');

export default function EtudiantDashboard() {
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState<Note[]>([]);
  const [planning, setPlanning] = useState<Seance[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [inscriptions, setInscriptions] = useState<Inscription[]>([]);
  const [coursMap, setCoursMap] = useState<Map<number, string>>(new Map());

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [notesData, planningData, notificationsData, inscriptionsData] = await Promise.all([
        etudiantApi.getNotes(),
        etudiantApi.getPlanning(),
        etudiantApi.getNotifications(),
        etudiantApi.getInscriptions(),
      ]);
      
      const notesArray = Array.isArray(notesData.data) ? notesData.data : [];
      const inscriptionsArray = Array.isArray(inscriptionsData.data) ? inscriptionsData.data : [];
      
      // Créer un mapping coursId -> coursNom depuis les inscriptions
      const coursMapping = new Map<number, string>();
      inscriptionsArray.forEach((inscription: Inscription) => {
        if (inscription.coursId && inscription.coursTitre) {
          coursMapping.set(inscription.coursId, inscription.coursTitre);
        }
      });
      
      console.log('Mapping cours créé:', coursMapping);
      setCoursMap(coursMapping);
      
      setNotes(notesArray);
      setPlanning(Array.isArray(planningData.data) ? planningData.data : []);
      setNotifications(Array.isArray(notificationsData.data) ? notificationsData.data : []);
      setInscriptions(inscriptionsArray);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      toast.error('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  const averageNote = notes.length > 0 
    ? notes.reduce((acc, n) => acc + n.valeur, 0) / notes.length 
    : 0;
  const unreadNotifications = notifications.filter((n) => !n.lu).length;
  const todayDate = dayjs().format('YYYY-MM-DD');
  const todayClasses = planning.filter((p) => p.date === todayDate).length;

  // Fonction pour obtenir le nom du cours
  const getCoursName = (note: Note): string => {
    // Le backend retourne maintenant coursNom directement
    return note.coursNom || note.cours?.titre || 'Cours inconnu';
  };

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
        subtitle="Bienvenue, voici un aperçu de votre parcours"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        <StatsCard
          title="Moyenne générale"
          value={averageNote > 0 ? `${averageNote.toFixed(1)}/20` : 'N/A'}
          icon={Award}
          trend={averageNote >= 10 ? { value: 1.2, positive: true } : undefined}
          variant="primary"
          delay={0}
        />
        <StatsCard
          title="Cours inscrits"
          value={inscriptions.length}
          icon={BookOpen}
          description="Semestre en cours"
          delay={1}
        />
        <StatsCard
          title="Cours aujourd'hui"
          value={todayClasses}
          icon={Calendar}
          variant="accent"
          delay={2}
        />
        <StatsCard
          title="Notifications"
          value={unreadNotifications}
          icon={Bell}
          description="Non lues"
          delay={3}
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Today's Schedule */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="shadow-card h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-display">
                <Clock className="w-5 h-5 text-primary" />
                Emploi du temps aujourd'hui
              </CardTitle>
            </CardHeader>
            <CardContent>
              {planning.filter((p) => p.date === todayDate).length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  Aucun cours aujourd'hui
                </p>
              ) : (
                <div className="space-y-4">
                  {planning
                    .filter((p) => p.date === todayDate)
                    .map((slot, index) => (
                      <motion.div
                        key={slot.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <p className="text-lg font-bold text-primary">{slot.heureDebut}</p>
                            <p className="text-xs text-muted-foreground">{slot.heureFin}</p>
                          </div>
                          <div className="w-px h-12 bg-border" />
                          <div>
                            <p className="font-semibold text-foreground">{slot.coursNom || slot.cours?.titre || 'Cours'}</p>
                            <p className="text-sm text-muted-foreground">{slot.formateurNom || (slot.formateur ? `${slot.formateur.prenom} ${slot.formateur.nom}` : '-')}</p>
                          </div>
                        </div>
                        <Badge variant="outline">{slot.salle}</Badge>
                      </motion.div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Grades */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="shadow-card h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-display">
                <TrendingUp className="w-5 h-5 text-primary" />
                Dernières notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              {notes.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  Aucune note disponible
                </p>
              ) : (
                <div className="space-y-4">
                  {notes.slice(0, 4).map((note, index) => (
                    <motion.div
                      key={note.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                          <BookOpen className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{getCoursName(note)}</p>
                          <p className="text-sm text-muted-foreground">
                            Session {note.session || '-'}
                          </p>
                        </div>
                      </div>
                      <NoteBadge value={note.valeur} />
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Notifications Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-8"
      >
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl font-display">
              <Bell className="w-5 h-5 text-primary" />
              Notifications récentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {notifications.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                Aucune notification
              </p>
            ) : (
              <div className="space-y-3">
                {notifications.slice(0, 3).map((notification, index) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className={`p-4 rounded-xl border transition-colors ${
                      notification.lu
                        ? 'bg-card border-border'
                        : 'bg-primary/5 border-primary/20'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-foreground">{notification.titre}</p>
                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={
                            notification.type === 'ALERTE'
                              ? 'destructive'
                              : notification.type === 'SUCCESS'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {notification.type}
                        </Badge>
                        {!notification.lu && (
                          <span className="w-2 h-2 bg-primary rounded-full" />
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {dayjs(notification.dateEnvoi).format('DD MMM YYYY à HH:mm')}
                    </p>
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
