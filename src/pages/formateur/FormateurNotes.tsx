import { useState } from 'react';
import { Header } from '@/components/layout';
import { DataTable, NoteBadge } from '@/components/shared';
import { mockNotes, mockEtudiants, mockCours } from '@/data/mockData';
import { Note } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, BookOpen } from 'lucide-react';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

dayjs.locale('fr');

const typeLabels: Record<string, string> = {
  examen: 'Examen',
  controle: 'Contrôle',
  projet: 'Projet',
  participation: 'Participation',
};

export default function FormateurNotes() {
  const [notes, setNotes] = useState(mockNotes);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [formData, setFormData] = useState({
    valeur: '',
    coefficient: '',
    etudiantId: '',
    coursId: '',
    type: '',
    commentaire: '',
  });

  const handleOpenDialog = (note?: Note) => {
    if (note) {
      setEditingNote(note);
      setFormData({
        valeur: note.valeur.toString(),
        coefficient: note.coefficient.toString(),
        etudiantId: note.etudiantId.toString(),
        coursId: note.coursId?.toString() || '',
        type: note.type,
        commentaire: note.commentaire || '',
      });
    } else {
      setEditingNote(null);
      setFormData({
        valeur: '',
        coefficient: '1',
        etudiantId: '',
        coursId: '',
        type: 'controle',
        commentaire: '',
      });
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = () => {
    const etudiant = mockEtudiants.find((e) => e.id === parseInt(formData.etudiantId));
    const cours = mockCours.find((c) => c.id === parseInt(formData.coursId));

    if (editingNote) {
      setNotes(notes.map((n) =>
        n.id === editingNote.id
          ? {
              ...n,
              valeur: parseFloat(formData.valeur),
              coefficient: parseInt(formData.coefficient),
              type: formData.type as Note['type'],
              commentaire: formData.commentaire,
            }
          : n
      ));
      toast.success('Note mise à jour avec succès');
    } else {
      const newNote: Note = {
        id: Date.now(),
        valeur: parseFloat(formData.valeur),
        coefficient: parseInt(formData.coefficient),
        dateEvaluation: dayjs().format('YYYY-MM-DD'),
        etudiantId: parseInt(formData.etudiantId),
        etudiantNom: etudiant?.nom || '',
        etudiantPrenom: etudiant?.prenom || '',
        coursNom: cours?.nom || '',
        coursId: parseInt(formData.coursId),
        type: formData.type as Note['type'],
        commentaire: formData.commentaire,
      };
      setNotes([newNote, ...notes]);
      toast.success('Note ajoutée avec succès');
    }
    setIsDialogOpen(false);
  };

  const columns = [
    {
      key: 'etudiant' as string,
      label: 'Étudiant',
      render: (note: Note) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
            {note.etudiantPrenom?.[0]}{note.etudiantNom?.[0]}
          </div>
          <span className="font-medium">{note.etudiantPrenom} {note.etudiantNom}</span>
        </div>
      ),
    },
    {
      key: 'coursNom' as keyof Note,
      label: 'Cours',
      render: (note: Note) => (
        <div className="flex items-center gap-2">
          <BookOpen size={14} className="text-muted-foreground" />
          <span>{note.coursNom}</span>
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
      key: 'actions' as string,
      label: 'Actions',
      render: (note: Note) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            handleOpenDialog(note);
          }}
        >
          <Edit size={16} />
        </Button>
      ),
    },
  ];

  return (
    <div className="animate-fade-in">
      <Header
        title="Notes & Évaluations"
        subtitle="Gérez les notes de vos étudiants"
      />

      <div className="mt-6">
        <DataTable
          title="Toutes les notes"
          data={notes}
          columns={columns}
          emptyMessage="Aucune note enregistrée"
          actions={
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2" onClick={() => handleOpenDialog()}>
                  <Plus size={16} />
                  Ajouter une note
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>
                    {editingNote ? 'Modifier la note' : 'Ajouter une note'}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Étudiant</Label>
                    <Select
                      value={formData.etudiantId}
                      onValueChange={(value) =>
                        setFormData({ ...formData, etudiantId: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un étudiant" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockEtudiants.map((etudiant) => (
                          <SelectItem key={etudiant.id} value={etudiant.id.toString()}>
                            {etudiant.prenom} {etudiant.nom}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Cours</Label>
                    <Select
                      value={formData.coursId}
                      onValueChange={(value) =>
                        setFormData({ ...formData, coursId: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un cours" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockCours.map((cours) => (
                          <SelectItem key={cours.id} value={cours.id.toString()}>
                            {cours.nom}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Note (/20)</Label>
                      <Input
                        type="number"
                        min="0"
                        max="20"
                        step="0.5"
                        value={formData.valeur}
                        onChange={(e) =>
                          setFormData({ ...formData, valeur: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Coefficient</Label>
                      <Input
                        type="number"
                        min="1"
                        max="10"
                        value={formData.coefficient}
                        onChange={(e) =>
                          setFormData({ ...formData, coefficient: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Type d'évaluation</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(value) =>
                        setFormData({ ...formData, type: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="examen">Examen</SelectItem>
                        <SelectItem value="controle">Contrôle</SelectItem>
                        <SelectItem value="projet">Projet</SelectItem>
                        <SelectItem value="participation">Participation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Commentaire (optionnel)</Label>
                    <Textarea
                      value={formData.commentaire}
                      onChange={(e) =>
                        setFormData({ ...formData, commentaire: e.target.value })
                      }
                      placeholder="Ajouter un commentaire..."
                    />
                  </div>
                  <Button className="w-full" onClick={handleSubmit}>
                    {editingNote ? 'Mettre à jour' : 'Ajouter'}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          }
        />
      </div>
    </div>
  );
}
