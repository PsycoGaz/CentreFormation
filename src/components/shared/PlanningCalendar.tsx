import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Planning } from '@/types';
import { cn } from '@/lib/utils';

interface PlanningCalendarProps {
  planning: Planning[];
  showFormateur?: boolean;
  showGroupe?: boolean;
}

const jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
const heures = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

const courseColors: Record<string, string> = {
  'Développement Web': 'bg-primary/10 border-primary text-primary',
  'Machine Learning': 'bg-accent/10 border-accent text-accent',
  'Deep Learning': 'bg-success/10 border-success text-success',
  'Base de données': 'bg-purple-100 border-purple-500 text-purple-700',
  'Algorithmes': 'bg-rose-100 border-rose-500 text-rose-700',
  'Projet Tutoré': 'bg-cyan-100 border-cyan-500 text-cyan-700',
};

export function PlanningCalendar({ planning, showFormateur = true, showGroupe = false }: PlanningCalendarProps) {
  const getSeanceForSlot = (jour: string, heure: string) => {
    return planning.find((p) => {
      const startHour = parseInt(p.heureDebut.split(':')[0]);
      const endHour = parseInt(p.heureFin.split(':')[0]);
      const slotHour = parseInt(heure.split(':')[0]);
      return p.jour === jour && slotHour >= startHour && slotHour < endHour;
    });
  };

  const getSeanceSpan = (seance: Planning, heure: string) => {
    const startHour = parseInt(seance.heureDebut.split(':')[0]);
    const slotHour = parseInt(heure.split(':')[0]);
    return slotHour === startHour;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="shadow-card overflow-hidden">
        <CardHeader>
          <CardTitle className="text-xl font-display">Emploi du temps</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Header */}
              <div className="grid grid-cols-6 gap-2 mb-4">
                <div className="text-muted-foreground font-medium text-sm"></div>
                {jours.map((jour) => (
                  <div
                    key={jour}
                    className="text-center font-semibold text-foreground py-2 bg-muted rounded-lg"
                  >
                    {jour}
                  </div>
                ))}
              </div>

              {/* Time slots */}
              <div className="space-y-2">
                {heures.map((heure) => (
                  <div key={heure} className="grid grid-cols-6 gap-2">
                    <div className="text-muted-foreground text-sm font-medium py-2 text-right pr-4">
                      {heure}
                    </div>
                    {jours.map((jour) => {
                      const seance = getSeanceForSlot(jour, heure);
                      const isStart = seance && getSeanceSpan(seance, heure);

                      if (seance && !isStart) {
                        return <div key={`${jour}-${heure}`} />;
                      }

                      if (seance && isStart) {
                        const startHour = parseInt(seance.heureDebut.split(':')[0]);
                        const endHour = parseInt(seance.heureFin.split(':')[0]);
                        const span = endHour - startHour;
                        const colorClass = courseColors[seance.cours] || 'bg-muted border-border text-foreground';

                        return (
                          <motion.div
                            key={`${jour}-${heure}`}
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className={cn(
                              'rounded-xl p-3 border-l-4 transition-shadow hover:shadow-md',
                              colorClass
                            )}
                            style={{ gridRow: `span ${span}` }}
                          >
                            <p className="font-semibold text-sm">{seance.cours}</p>
                            <p className="text-xs opacity-80 mt-1">{seance.salle}</p>
                            <p className="text-xs opacity-70 mt-1">
                              {seance.heureDebut} - {seance.heureFin}
                            </p>
                            {showFormateur && seance.formateur && (
                              <Badge variant="secondary" className="mt-2 text-xs">
                                {seance.formateur}
                              </Badge>
                            )}
                            {showGroupe && seance.groupe && (
                              <Badge variant="outline" className="mt-2 text-xs">
                                {seance.groupe}
                              </Badge>
                            )}
                          </motion.div>
                        );
                      }

                      return (
                        <div
                          key={`${jour}-${heure}`}
                          className="h-16 rounded-lg bg-muted/30 border border-dashed border-border"
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
