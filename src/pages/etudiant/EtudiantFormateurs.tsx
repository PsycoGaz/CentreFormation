import { Header } from '@/components/layout';
import { DataTable } from '@/components/shared';
import { mockFormateurs } from '@/data/mockData';
import { Formateur } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, Award } from 'lucide-react';

export default function EtudiantFormateurs() {
  const columns = [
    {
      key: 'nom' as keyof Formateur,
      label: 'Formateur',
      render: (formateur: Formateur) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-medium">
            {formateur.prenom[0]}{formateur.nom[0]}
          </div>
          <div>
            <p className="font-semibold text-foreground">
              {formateur.prenom} {formateur.nom}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'email' as keyof Formateur,
      label: 'Email',
      render: (formateur: Formateur) => (
        <a
          href={`mailto:${formateur.email}`}
          className="flex items-center gap-2 text-primary hover:underline"
        >
          <Mail size={14} />
          {formateur.email}
        </a>
      ),
    },
    {
      key: 'telephone' as keyof Formateur,
      label: 'Téléphone',
      render: (formateur: Formateur) => (
        <div className="flex items-center gap-2">
          <Phone size={14} className="text-muted-foreground" />
          {formateur.telephone || '-'}
        </div>
      ),
    },
    {
      key: 'specialite' as keyof Formateur,
      label: 'Spécialité',
      render: (formateur: Formateur) => (
        <div className="flex items-center gap-2">
          <Award size={14} className="text-muted-foreground" />
          <Badge variant="secondary">{formateur.specialite}</Badge>
        </div>
      ),
    },
  ];

  return (
    <div className="animate-fade-in">
      <Header
        title="Mes Formateurs"
        subtitle="Liste des formateurs de vos cours"
      />

      <div className="mt-6">
        <DataTable
          title="Tous vos formateurs"
          data={mockFormateurs}
          columns={columns}
          emptyMessage="Aucun formateur disponible"
        />
      </div>
    </div>
  );
}
