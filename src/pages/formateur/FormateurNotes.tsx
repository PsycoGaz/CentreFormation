import { useState, useEffect } from 'react';
import { Header } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Edit, BookOpen, Loader2, GraduationCap } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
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
import { formateurApi } from '@/services/api';
import type { Note, Groupe, Etudiant, Cours } from '@/types/api';

dayjs.locale('fr');

export default function FormateurNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [groupes, setGroupes] = useState<Groupe[]>([]);
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [cours, setCours] = useState<Cours[]>([]);
  const [seances, setSeances] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingEtudiants, setLoadingEtudiants] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    valeur: '',
    session: '',
    etudiantId: '',
    coursId: '',
    groupeId: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [notesRes, groupesRes, seancesRes, coursRes] = await Promise.all([
        formateurApi.getNotes(),
        formateurApi.getGroupes(),
        formateurApi.getSeances(),
        formateurApi.getCours().catch(() => ({ data: [] })), // Fallback si l'endpoint n'existe pas
      ]);
      setNotes(Array.isArray(notesRes.data) ? notesRes.data : []);
      setGroupes(Array.isArray(groupesRes.data) ? groupesRes.data : []);
      setSeances(Array.isArray(seancesRes.data) ? seancesRes.data : []);
      setCours(Array.isArray(coursRes.data) ? coursRes.data : []);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      toast.error('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  const loadNotes = async () => {
    try {
      const response = await formateurApi.getNotes();
      setNotes(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Erreur lors du chargement des notes:', error);
      toast.error('Erreur lors du chargement des notes');
    }
  };

  const loadEtudiantsByGroupe = async (groupeId: string) => {
    if (!groupeId) {
      setEtudiants([]);
      return;
    }
    
    setLoadingEtudiants(true);
    try {
      const response = await formateurApi.getEtudiantsByGroupe(parseInt(groupeId));
      setEtudiants(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Erreur lors du chargement des étudiants:', error);
      toast.error('Erreur lors du chargement des étudiants');
    } finally {
      setLoadingEtudiants(false);
    }
  };

  const handleOpenDialog = (note?: Note) => {
    if (note) {
      setEditingNote(note);
      setFormData({
        valeur: note.valeur.toString(),
        session: note.session || '',
        etudiantId: note.etudiant?.id?.toString() || '',
        coursId: note.cours?.id?.toString() || '',
        groupeId: '',
      });
    } else {
      setEditingNote(null);
      setFormData({
        valeur: '',
        session: 'Principale',
        etudiantId: '',
        coursId: '',
        groupeId: '',
      });
      setEtudiants([]);
    }
    setIsDialogOpen(true);
  };

  const handleGroupeChange = (groupeId: string) => {
    console.log('=== Sélection du groupe ===');
    console.log('Groupe ID:', groupeId);
    console.log('Toutes les séances:', seances);
    
    // Chercher toutes les séances qui ont ce groupe
    const seancesAvecGroupe = seances.filter(s => {
      console.log('Séance:', s);
      console.log('Groupe de la séance:', s.groupe);
      return s.groupe?.id === parseInt(groupeId);
    });
    
    console.log('Séances trouvées pour ce groupe:', seancesAvecGroupe);
    
    // Prendre le cours de la première séance trouvée
    let coursId = '';
    if (seancesAvecGroupe.length > 0) {
      const seance = seancesAvecGroupe[0];
      console.log('Première séance:', seance);
      console.log('Objet cours de la séance:', seance.cours);
      
      // Essayer différentes propriétés possibles
      coursId = seance.cours?.id?.toString() || 
                seance.coursId?.toString() || 
                seance.cours_id?.toString() || '';
      
      console.log('Cours ID extrait:', coursId);
    }
    
    if (!coursId) {
      console.warn('Aucun cours trouvé pour ce groupe');
      toast.warning('Aucun cours associé à ce groupe. Veuillez sélectionner le cours manuellement.');
    } else {
      toast.success(`Cours automatiquement sélectionné`);
    }
    
    setFormData({ 
      ...formData, 
      groupeId, 
      etudiantId: '',
      coursId 
    });
    loadEtudiantsByGroupe(groupeId);
  };

  const handleSubmit = async () => {
    if (!formData.valeur) {
      toast.error('Veuillez saisir une note');
      return;
    }

    const valeur = parseFloat(formData.valeur);
    if (valeur < 0 || valeur > 20) {
      toast.error('La note doit être entre 0 et 20');
      return;
    }

    if (!editingNote && !formData.etudiantId) {
      toast.error('Veuillez sélectionner un étudiant');
      return;
    }

    if (!editingNote && !formData.coursId) {
      toast.error('Veuillez sélectionner un groupe (le cours sera automatiquement déterminé)');
      return;
    }

    setSubmitting(true);
    try {
      if (editingNote) {
        await formateurApi.updateNote(editingNote.id, {
          valeur,
          session: formData.session || undefined,
        });
        toast.success('Note mise à jour avec succès');
      } else {
        // Structure exacte attendue par le backend (NoteRequest)
        const noteRequest = {
          etudiantId: parseInt(formData.etudiantId),
          coursId: parseInt(formData.coursId),
          valeur,
          session: formData.session,
        };
        
        console.log('Envoi de la note:', noteRequest);
        await formateurApi.createNote(noteRequest);
        toast.success('Note ajoutée avec succès');
      }
      setIsDialogOpen(false);
      await loadNotes();
    } catch (error: any) {
      console.error('Erreur lors de la sauvegarde:', error);
      const message = error.response?.data || 'Erreur lors de la sauvegarde';
      toast.error(typeof message === 'string' ? message : 'Erreur lors de la sauvegarde');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="animate-fade-in">
        <Header title="Notes & Évaluations" subtitle="Gérez les notes de vos étudiants" />
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Header
        title="Notes & Évaluations"
        subtitle="Gérez les notes de vos étudiants"
      />

      <div className="flex justify-end mb-6 mt-6">
        <Button onClick={() => handleOpenDialog()} className="gradient-primary">
          <Plus size={16} className="mr-2" />
          Ajouter une note
        </Button>
      </div>

      <div className="mt-6">
        {notes.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <GraduationCap className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Aucune note enregistrée</p>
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
                <Card className="hover:shadow-card-hover transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center">
                          <span className="text-2xl font-bold text-primary-foreground">
                            {note.valeur}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg">
                              {note.etudiantPrenom && note.etudiantNom
                                ? `${note.etudiantPrenom} ${note.etudiantNom}`
                                : note.etudiant
                                ? `${note.etudiant.prenom} ${note.etudiant.nom}`
                                : 'Étudiant inconnu'}
                            </h3>
                            {note.session && (
                              <Badge variant="outline">{note.session}</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
                            {(note.coursTitre || note.coursNom || note.cours?.titre) && (
                              <div className="flex items-center gap-1.5">
                                <BookOpen size={14} />
                                <span>{note.coursTitre || note.coursNom || note.cours?.titre}</span>
                              </div>
                            )}
                            {(note.groupeNom || note.groupe?.nom) && (
                              <div className="flex items-center gap-1.5">
                                <GraduationCap size={14} />
                                <span>{note.groupeNom || note.groupe?.nom}</span>
                              </div>
                            )}
                          </div>
                          {note.dateEvaluation && (
                            <p className="text-xs text-muted-foreground mt-1">
                              {dayjs(note.dateEvaluation).format('DD MMMM YYYY')}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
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
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenDialog(note)}
                        >
                          <Edit size={16} />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Dialog pour ajouter/modifier une note */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingNote ? 'Modifier la note' : 'Ajouter une note'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {!editingNote && (
                <>
                  <div className="space-y-2">
                    <Label>Groupe *</Label>
                    <Select
                      value={formData.groupeId}
                      onValueChange={handleGroupeChange}
                      disabled={submitting}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un groupe" />
                      </SelectTrigger>
                      <SelectContent>
                        {groupes.map((groupe) => (
                          <SelectItem key={groupe.id} value={groupe.id.toString()}>
                            {groupe.nom}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Cours *</Label>
                    <Select
                      value={formData.coursId}
                      onValueChange={(value) =>
                        setFormData({ ...formData, coursId: value })
                      }
                      disabled={submitting}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un cours" />
                      </SelectTrigger>
                      <SelectContent>
                        {cours.map((c) => (
                          <SelectItem key={c.id || c.coursId} value={(c.id || c.coursId)?.toString() || ''}>
                            {c.code} - {c.titre}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Étudiant *</Label>
                    <Select
                      value={formData.etudiantId}
                      onValueChange={(value) =>
                        setFormData({ ...formData, etudiantId: value })
                      }
                      disabled={submitting || loadingEtudiants || !formData.groupeId}
                    >
                      <SelectTrigger>
                        <SelectValue 
                          placeholder={
                            loadingEtudiants 
                              ? "Chargement..." 
                              : !formData.groupeId 
                              ? "Sélectionnez d'abord un groupe"
                              : "Sélectionner un étudiant"
                          } 
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {etudiants.map((etudiant) => (
                          <SelectItem key={etudiant.id} value={etudiant.id.toString()}>
                            {etudiant.prenom} {etudiant.nom}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label>Note (/20) *</Label>
                <Input
                  type="number"
                  min="0"
                  max="20"
                  step="0.5"
                  value={formData.valeur}
                  onChange={(e) =>
                    setFormData({ ...formData, valeur: e.target.value })
                  }
                  disabled={submitting}
                />
              </div>

              <div className="space-y-2">
                <Label>Session</Label>
                <Select
                  value={formData.session}
                  onValueChange={(value) =>
                    setFormData({ ...formData, session: value })
                  }
                  disabled={submitting}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une session" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Principale">Principale</SelectItem>
                    <SelectItem value="Rattrapage">Rattrapage</SelectItem>
                    <SelectItem value="Contrôle continu">Contrôle continu</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                className="w-full" 
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {editingNote ? 'Mise à jour...' : 'Ajout...'}
                  </>
                ) : (
                  editingNote ? 'Mettre à jour' : 'Ajouter la note'
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
