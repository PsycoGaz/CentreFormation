import { Header } from '@/components/layout';
import { DataTable, NoteBadge } from '@/components/shared';
import { mockNotes } from '@/data/mockData';
import { Note } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, TrendingUp, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';

dayjs.locale('fr');

const typeLabels: Record<string, string> = {
  examen: 'Examen',
  controle: 'Contrôle',
  projet: 'Projet',
  participation: 'Participation',
};

export default function EtudiantNotes() {
  const studentNotes = mockNotes.slice(0, 3); // Simulating student's notes
  const averageNote = studentNotes.reduce((acc, n) => acc + n.valeur * n.coefficient, 0) /
    studentNotes.reduce((acc, n) => acc + n.coefficient, 0);
  const highestNote = Math.max(...studentNotes.map((n) => n.valeur));
  const lowestNote = Math.min(...studentNotes.map((n) => n.valeur));

  const columns = [
    {
      key: 'coursNom' as keyof Note,
      label: 'Cours',
      render: (note: Note) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <BookOpen className="text-primary-foreground" size={18} />
          </div>
          <span className="font-medium">{note.coursNom}</span>
        </div>
      ),
    },
    {
      key: 'valeur' as keyof Note,
      label: 'Note',
      render: (note: Note) => <NoteBadge value={note.valeur} />,
    },
    {
      key: 'coefficient' as keyof Note,
      label: 'Coefficient',
      render: (note: Note) => (
        <Badge variant="outline">Coef. {note.coefficient}</Badge>
      ),
    },
    {
      key: 'type' as keyof Note,
      label: 'Type',
      render: (note: Note) => (
        <Badge variant="secondary">{typeLabels[note.type]}</Badge>
      ),
    },
    {
      key: 'dateEvaluation' as keyof Note,
      label: 'Date',
      render: (note: Note) => dayjs(note.dateEvaluation).format('DD MMM YYYY'),
    },
    {
      key: 'commentaire' as keyof Note,
      label: 'Commentaire',
      render: (note: Note) => (
        <span className="text-muted-foreground text-sm">
          {note.commentaire || '-'}
        </span>
      ),
    },
  ];

  return (
    <div className="animate-fade-in">
      <Header
        title="Notes & Évaluations"
        subtitle="Consultez vos résultats"
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="shadow-card gradient-primary text-primary-foreground">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Moyenne générale</p>
                  <p className="text-3xl font-bold mt-1">{averageNote.toFixed(2)}/20</p>
                </div>
                <div className="p-3 rounded-xl bg-white/20">
                  <TrendingUp size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Meilleure note</p>
                  <p className="text-3xl font-bold text-success mt-1">{highestNote}/20</p>
                </div>
                <div className="p-3 rounded-xl bg-success/10">
                  <Award className="text-success" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Note la plus basse</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{lowestNote}/20</p>
                </div>
                <div className="p-3 rounded-xl bg-muted">
                  <BookOpen className="text-muted-foreground" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="mt-8">
        <DataTable
          title="Toutes vos notes"
          data={studentNotes}
          columns={columns}
          emptyMessage="Aucune note disponible"
        />
      </div>
    </div>
  );
}
