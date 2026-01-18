import { Header } from '@/components/layout';
import { StatsCard } from '@/components/shared';
import { motion } from 'framer-motion';
import { Users, Calendar, BookOpen, TrendingUp, Clock, Award } from 'lucide-react';
import { mockGroupes, mockSeances, mockNotes, mockPlanning } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';

dayjs.locale('fr');

export default function FormateurDashboard() {
  const totalEtudiants = mockGroupes.reduce((acc, g) => acc + g.nombreEtudiants, 0);
  const todaySeances = mockSeances.filter((s) =>
    dayjs(s.dateDebut).isSame(dayjs(), 'day')
  );
  const averageNote = mockNotes.reduce((acc, n) => acc + n.valeur, 0) / mockNotes.length;
  const upcomingSeances = mockSeances.slice(0, 3);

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
          value={mockGroupes.length}
          icon={TrendingUp}
          description="Groupes actifs"
          delay={1}
        />
        <StatsCard
          title="Séances aujourd'hui"
          value={todaySeances.length}
          icon={Calendar}
          description={todaySeances.length > 0 ? 'Prochaine à 9h00' : 'Aucune séance'}
          variant="accent"
          delay={2}
        />
        <StatsCard
          title="Moyenne générale"
          value={`${averageNote.toFixed(1)}/20`}
          icon={Award}
          trend={{ value: 2.5, positive: true }}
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
                        <p className="font-semibold text-foreground">{seance.titre}</p>
                        <p className="text-sm text-muted-foreground">
                          {seance.groupeNom} • {seance.salle}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary">
                        {dayjs(seance.dateDebut).format('DD MMM')}
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">
                        {dayjs(seance.dateDebut).format('HH:mm')}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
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
              <div className="space-y-4">
                {mockGroupes.map((groupe, index) => (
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
                        <p className="text-sm text-muted-foreground">{groupe.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{groupe.nombreEtudiants}</p>
                        <p className="text-xs text-muted-foreground">étudiants</p>
                      </div>
                    </div>
                    <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(groupe.nombreEtudiants / 30) * 100}%` }}
                        transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                        className="h-full gradient-primary rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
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
            <div className="flex gap-4 overflow-x-auto pb-2">
              {mockPlanning.slice(0, 5).map((slot, index) => (
                <motion.div
                  key={slot.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex-shrink-0 w-48 p-4 rounded-xl bg-card border border-border hover:shadow-card-hover transition-all"
                >
                  <p className="text-sm font-medium text-primary">{slot.heureDebut} - {slot.heureFin}</p>
                  <p className="font-semibold text-foreground mt-1">{slot.cours}</p>
                  <p className="text-sm text-muted-foreground mt-1">{slot.salle}</p>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {slot.groupe}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
