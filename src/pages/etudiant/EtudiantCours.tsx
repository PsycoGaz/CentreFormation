import { Header } from '@/components/layout';
import { DataTable } from '@/components/shared';
import { mockCours } from '@/data/mockData';
import { Cours } from '@/types';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Clock, BarChart } from 'lucide-react';

const levelColors: Record<string, string> = {
  'Débutant': 'bg-success/10 text-success border-success/30',
  'Intermédiaire': 'bg-primary/10 text-primary border-primary/30',
  'Avancé': 'bg-accent/10 text-accent border-accent/30',
  'Expert': 'bg-destructive/10 text-destructive border-destructive/30',
};

export default function EtudiantCours() {
  const columns = [
    {
      key: 'nom' as keyof Cours,
      label: 'Cours',
      render: (cours: Cours) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <BookOpen className="text-primary-foreground" size={18} />
          </div>
          <div>
            <p className="font-semibold text-foreground">{cours.nom}</p>
            <p className="text-sm text-muted-foreground">{cours.description}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'formateurNom' as keyof Cours,
      label: 'Formateur',
      render: (cours: Cours) => (
        <span className="font-medium">{cours.formateurNom}</span>
      ),
    },
    {
      key: 'duree' as keyof Cours,
      label: 'Durée',
      render: (cours: Cours) => (
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-muted-foreground" />
          <span>{cours.duree}h</span>
        </div>
      ),
    },
    {
      key: 'niveau' as keyof Cours,
      label: 'Niveau',
      render: (cours: Cours) => (
        <Badge
          variant="outline"
          className={levelColors[cours.niveau] || 'bg-muted text-muted-foreground'}
        >
          <BarChart size={12} className="mr-1" />
          {cours.niveau}
        </Badge>
      ),
    },
  ];

  return (
    <div className="animate-fade-in">
      <Header
        title="Mes Cours"
        subtitle="Liste des cours auxquels vous êtes inscrit"
      />

      <div className="mt-6">
        <DataTable
          title="Tous vos cours"
          data={mockCours}
          columns={columns}
          emptyMessage="Aucun cours disponible"
        />
      </div>
    </div>
  );
}
