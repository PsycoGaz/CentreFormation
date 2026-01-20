import { useState, useEffect } from 'react';
import { Header } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, TrendingUp, Award, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { etudiantApi } from '@/services/api';
import type { Note } from '@/types/api';
import { NoteBadge } from '@/components/shared';

dayjs.locale('fr');

const typeLabels: Record<string, string> = {
  CONTROLE: 'Contrôle',
  EXAMEN: 'Examen',
  TP: 'TP',
  PROJET: 'Projet',
};

export default function EtudiantNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    setLoading(true);
    try {
      const response = await etudiantApi.getNotes();
      setNotes(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des notes:', error);
      toast.error('Erreur lors du chargement des notes');
    } finally {
      setLoading(false);
    }
  };

  const averageNote = notes.length > 0
    ? notes.reduce((acc, n) => acc + n.valeur, 0) / notes.length
    : 0;
  const highestNote = notes.length > 0 ? Math.max(...notes.map((n) => n.valeur)) : 0;
  const lowestNote = notes.length > 0 ? Math.min(...notes.map((n) => n.valeur)) : 0;

  if (loading) {
    return (
      <div className="animate-fade-in">
        <Header title="Notes & Évaluations" subtitle="Consultez vos résultats" />
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  const columns = [
    {
      key: 'coursNom',
      label: 'Cours',
      render: (note: Note) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <BookOpen className="text-primary-foreground" size={18} />
          </div>
          <span className="font-medium">{note.coursNom || note.cours?.titre || '-'}</span>
        </div>
      ),
    },
    {
      key: 'valeur',
      label: 'Note',
      render: (note: Note) => <NoteBadge value={note.valeur} />,
    },
    {
      key: 'coefficient',
      label: 'Coefficient',
      render: (note: Note) => (
        <Badge variant="outline">Coef. {note.coefficient || 1}</Badge>
      ),
    },
    {
      key: 'type',
      label: 'Type',
      render: (note: Note) => (
        <Badge variant="secondary">{note.type ? typeLabels[note.type] || note.type : 'N/A'}</Badge>
      ),
    },
    {
      key: 'dateEvaluation',
      label: 'Date',
      render: (note: Note) => note.dateEvaluation ? dayjs(note.dateEvaluation).format('DD MMM YYYY') : '-',
    },
    {
      key: 'commentaire',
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
        {notes.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Aucune note disponible</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {notes.map((note, index) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center">
                          <span className="text-2xl font-bold text-primary-foreground">{note.valeur}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{note.coursNom || note.cours?.titre || 'Cours'}</h3>
                          <p className="text-sm text-muted-foreground">
                            {note.session && <Badge variant="outline" className="mr-2">{note.session}</Badge>}
                            {note.dateEvaluation && dayjs(note.dateEvaluation).format('DD MMM YYYY')}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge
                          variant="outline"
                          className={
                            note.valeur >= 16
                              ? 'bg-success/10 text-success border-success/30'
                              : note.valeur >= 12
                              ? 'bg-primary/10 text-primary border-primary/30'
                              : note.valeur >= 10
                              ? 'bg-accent/10 text-accent border-accent/30'
                              : 'bg-destructive/10 text-destructive border-destructive/30'
                          }
                        >
                          {note.valeur >= 10 ? 'Réussi' : 'À améliorer'}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
