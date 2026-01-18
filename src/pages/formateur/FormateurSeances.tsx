import { Header } from '@/components/layout';
import { DataTable } from '@/components/shared';
import { mockSeances } from '@/data/mockData';
import { Seance } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, MapPin } from 'lucide-react';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';

dayjs.locale('fr');

export default function FormateurSeances() {
  const columns = [
    {
      key: 'titre' as keyof Seance,
      label: 'Séance',
      render: (seance: Seance) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <Calendar className="text-primary-foreground" size={18} />
          </div>
          <div>
            <p className="font-semibold text-foreground">{seance.titre}</p>
            <p className="text-sm text-muted-foreground">{seance.coursNom}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'dateDebut' as keyof Seance,
      label: 'Date',
      render: (seance: Seance) => (
        <div className="flex items-center gap-2">
          <Calendar size={14} className="text-muted-foreground" />
          <span>{dayjs(seance.dateDebut).format('DD MMMM YYYY')}</span>
        </div>
      ),
    },
    {
      key: 'horaire' as string,
      label: 'Horaire',
      render: (seance: Seance) => (
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-muted-foreground" />
          <span>
            {dayjs(seance.dateDebut).format('HH:mm')} - {dayjs(seance.dateFin).format('HH:mm')}
          </span>
        </div>
      ),
    },
    {
      key: 'salle' as keyof Seance,
      label: 'Salle',
      render: (seance: Seance) => (
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-muted-foreground" />
          <Badge variant="outline">{seance.salle}</Badge>
        </div>
      ),
    },
    {
      key: 'groupeNom' as keyof Seance,
      label: 'Groupe',
      render: (seance: Seance) => (
        <Badge variant="secondary">{seance.groupeNom}</Badge>
      ),
    },
  ];

  return (
    <div className="animate-fade-in">
      <Header
        title="Séances"
        subtitle="Consultez et gérez vos séances de cours"
      />

      <div className="mt-6">
        <DataTable
          title="Toutes les séances"
          data={mockSeances}
          columns={columns}
          emptyMessage="Aucune séance programmée"
        />
      </div>
    </div>
  );
}
