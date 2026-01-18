import { Header } from '@/components/layout';
import { StatsCard } from '@/components/shared';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, Bell, TrendingUp, Clock, Award } from 'lucide-react';
import { mockNotes, mockPlanning, mockNotifications, mockCours } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NoteBadge } from '@/components/shared';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';

dayjs.locale('fr');

export default function EtudiantDashboard() {
  const averageNote = mockNotes.slice(0, 3).reduce((acc, n) => acc + n.valeur, 0) / 3;
  const unreadNotifications = mockNotifications.filter((n) => !n.lu).length;
  const todayClasses = mockPlanning.filter((p) => p.jour === 'Lundi').length;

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
          value={`${averageNote.toFixed(1)}/20`}
          icon={Award}
          trend={{ value: 1.2, positive: true }}
          variant="primary"
          delay={0}
        />
        <StatsCard
          title="Cours inscrits"
          value={mockCours.length}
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
              <div className="space-y-4">
                {mockPlanning.filter((p) => p.jour === 'Lundi').map((slot, index) => (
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
                        <p className="font-semibold text-foreground">{slot.cours}</p>
                        <p className="text-sm text-muted-foreground">{slot.formateur}</p>
                      </div>
                    </div>
                    <Badge variant="outline">{slot.salle}</Badge>
                  </motion.div>
                ))}
              </div>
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
              <div className="space-y-4">
                {mockNotes.slice(0, 4).map((note, index) => (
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
                        <p className="font-semibold text-foreground">{note.coursNom}</p>
                        <p className="text-sm text-muted-foreground">
                          {dayjs(note.dateEvaluation).format('DD MMM YYYY')}
                        </p>
                      </div>
                    </div>
                    <NoteBadge value={note.valeur} />
                  </motion.div>
                ))}
              </div>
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
            <div className="space-y-3">
              {mockNotifications.slice(0, 3).map((notification, index) => (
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
                          notification.type === 'warning'
                            ? 'destructive'
                            : notification.type === 'success'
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
                    {dayjs(notification.dateCreation).format('DD MMM YYYY à HH:mm')}
                  </p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
