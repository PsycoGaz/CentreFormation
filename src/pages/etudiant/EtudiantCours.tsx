import { useState, useEffect } from 'react';
import { Header } from '@/components/layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { BookOpen, Clock, Search, UserPlus, CheckCircle, Loader2, GraduationCap, X } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { etudiantApi } from '@/services/api';
import type { Cours, Inscription } from '@/types/api';

export default function EtudiantCours() {
  const [activeTab, setActiveTab] = useState('mes-cours');
  const [searchTerm, setSearchTerm] = useState('');
  const [mesCours, setMesCours] = useState<Cours[]>([]);
  const [inscriptions, setInscriptions] = useState<Inscription[]>([]);
  const [coursDisponibles, setCoursDisponibles] = useState<Cours[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Cours | null>(null);
  const [enrolling, setEnrolling] = useState(false);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [coursRes, disponiblesRes, inscriptionsRes] = await Promise.all([
        etudiantApi.getCours(),
        etudiantApi.getCoursDisponibles(),
        etudiantApi.getInscriptions(),
      ]);
      
      const coursData = coursRes.data;
      const disponiblesData = disponiblesRes.data;
      const inscriptionsData = inscriptionsRes.data;
      
      console.log('coursData:', coursData);
      console.log('disponiblesData:', disponiblesData);
      console.log('inscriptionsData:', inscriptionsData);
      
      // Extraire les cours depuis les inscriptions avec la nouvelle structure aplatie
      const coursFromInscriptions = Array.isArray(inscriptionsData) 
        ? inscriptionsData
            .filter(i => {
              console.log('Inscription:', i, 'Statut:', i.statut);
              return i.statut === 'INSCRIT' || i.statut === 'EN_ATTENTE';
            })
            .map(i => ({
              id: i.coursId,
              code: i.coursCode,
              titre: i.coursTitre,
              description: i.coursDescription,
              volumeHoraire: i.coursVolumeHoraire,
            }))
        : [];
      
      console.log('Inscriptions filtrées:', inscriptionsData?.filter(i => i.statut === 'INSCRIT' || i.statut === 'EN_ATTENTE'));
      console.log('coursFromInscriptions:', coursFromInscriptions);
      console.log('Nombre de cours extraits:', coursFromInscriptions.length);
      const normalizedDisponibles = Array.isArray(disponiblesData)
        ? disponiblesData.map(cours => ({
            ...cours,
            id: cours.coursId || cours.id,
          }))
        : [];
      
      console.log('normalizedDisponibles:', normalizedDisponibles);
      
      // Toujours utiliser coursFromInscriptions car coursData est souvent vide
      const finalMesCours = coursFromInscriptions.length > 0 ? coursFromInscriptions : (Array.isArray(coursData) ? coursData : []);
      console.log('finalMesCours qui sera affiché:', finalMesCours);
      
      setMesCours(finalMesCours);
      setCoursDisponibles(normalizedDisponibles);
      setInscriptions(Array.isArray(inscriptionsData) ? inscriptionsData : []);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      toast.error('Erreur lors du chargement des cours');
    } finally {
      setLoading(false);
    }
  };

  const filteredCours = coursDisponibles.filter(cours =>
    cours.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cours.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cours.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEnrollClick = (cours: Cours) => {
    setSelectedCourse(cours);
    setDialogOpen(true);
  };

  const handleEnroll = async () => {
    if (!selectedCourse) return;
    
    setEnrolling(true);
    
    try {
      const response = await etudiantApi.inscrireCours({ coursId: selectedCourse.id });
      toast.success(response.data.message || `Inscription au cours "${selectedCourse.titre}" réussie !`);
      setDialogOpen(false);
      // Reload data
      await loadData();
    } catch (error: any) {
      const message = error.response?.data || 'Erreur lors de l\'inscription';
      toast.error(typeof message === 'string' ? message : 'Erreur lors de l\'inscription');
    } finally {
      setEnrolling(false);
    }
  };

  const handleCancelInscription = async (inscriptionId: number, coursTitle: string) => {
    if (!confirm(`Êtes-vous sûr de vouloir annuler votre inscription au cours "${coursTitle}" ?`)) {
      return;
    }

    try {
      await etudiantApi.annulerInscription(inscriptionId);
      toast.success('Inscription annulée avec succès');
      await loadData();
    } catch (error: any) {
      const message = error.response?.data || 'Erreur lors de l\'annulation';
      toast.error(typeof message === 'string' ? message : 'Erreur lors de l\'annulation');
    }
  };

  if (loading) {
    return (
      <div className="animate-fade-in">
        <Header
          title="Mes Cours"
          subtitle="Gérez vos cours et inscrivez-vous à de nouveaux cours"
        />
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Header
        title="Mes Cours"
        subtitle="Gérez vos cours et inscrivez-vous à de nouveaux cours"
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="mes-cours" className="flex items-center gap-2">
            <GraduationCap size={16} />
            Mes cours ({mesCours.length})
          </TabsTrigger>
          <TabsTrigger value="inscription" className="flex items-center gap-2">
            <UserPlus size={16} />
            S'inscrire ({coursDisponibles.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="mes-cours" className="mt-6">
          {mesCours.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Vous n'êtes inscrit à aucun cours</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => setActiveTab('inscription')}
                >
                  Découvrir les cours disponibles
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mesCours.map((cours, index) => {
                const inscription = inscriptions.find(i => i.coursId === cours.id);
                return (
                  <motion.div
                    key={cours.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="h-full flex flex-col">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                            <BookOpen className="text-primary-foreground" size={24} />
                          </div>
                          {inscription && (
                            <Badge 
                              variant="outline"
                              className={
                                inscription.statut === 'INSCRIT'
                                  ? 'bg-success/10 text-success border-success/30'
                                  : inscription.statut === 'EN_ATTENTE'
                                  ? 'bg-warning/10 text-warning border-warning/30'
                                  : inscription.statut === 'ANNULE'
                                  ? 'bg-destructive/10 text-destructive border-destructive/30'
                                  : 'bg-muted text-muted-foreground'
                              }
                            >
                              {inscription.statut}
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-lg mt-4">{cours.titre}</CardTitle>
                        <CardDescription className="text-sm text-muted-foreground">
                          {cours.code}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col justify-between">
                        <div className="space-y-3 mb-4">
                          <p className="text-sm text-muted-foreground">{cours.description}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock size={16} />
                            <span>Volume: <strong className="text-foreground">{cours.volumeHoraire}h</strong></span>
                          </div>
                          {inscription && (inscription.formateurNom || inscription.formateurPrenom) && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <GraduationCap size={16} />
                              <span>Formateur: <strong className="text-foreground">{inscription.formateurPrenom} {inscription.formateurNom}</strong></span>
                            </div>
                          )}
                        </div>
                        
                        {inscription && inscription.statut === 'INSCRIT' && (
                          <Button 
                            variant="destructive"
                            size="sm"
                            onClick={() => handleCancelInscription(inscription.inscriptionId, cours.titre)}
                            className="w-full"
                          >
                            <X size={16} className="mr-2" />
                            Annuler l'inscription
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="inscription" className="mt-6">
          {/* Search */}
          <div className="mb-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                placeholder="Rechercher un cours..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Course Grid */}
          {filteredCours.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <CheckCircle className="h-12 w-12 text-success mb-4" />
                <p className="text-lg text-muted-foreground">
                  {searchTerm 
                    ? 'Aucun cours ne correspond à votre recherche'
                    : 'Aucun cours disponible pour le moment'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCours.map((cours, index) => (
                <motion.div
                  key={cours.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full flex flex-col transition-all duration-300 hover:shadow-card-hover">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center">
                          <BookOpen className="text-accent-foreground" size={24} />
                        </div>
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                          {cours.code}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg mt-4">{cours.titre}</CardTitle>
                      <CardDescription>{cours.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-between">
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock size={16} />
                          <span>Volume horaire: <strong className="text-foreground">{cours.volumeHoraire}h</strong></span>
                        </div>
                        {(cours.formateurNom || cours.formateurPrenom) && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <GraduationCap size={16} />
                            <span>Formateur: <strong className="text-foreground">{cours.formateurPrenom} {cours.formateurNom}</strong></span>
                          </div>
                        )}
                      </div>
                      
                      <Button 
                        onClick={() => handleEnrollClick(cours)} 
                        className="w-full gradient-primary"
                      >
                        <UserPlus size={16} className="mr-2" />
                        S'inscrire
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Enrollment Confirmation Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer l'inscription</DialogTitle>
            <DialogDescription>
              Vous êtes sur le point de vous inscrire au cours suivant :
            </DialogDescription>
          </DialogHeader>
          
          {selectedCourse && (
            <div className="py-4">
              <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                <h4 className="font-semibold text-lg">{selectedCourse.titre}</h4>
                <p className="text-sm text-muted-foreground">{selectedCourse.description}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span>Code: {selectedCourse.code}</span>
                  <span>Volume: {selectedCourse.volumeHoraire}h</span>
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={enrolling}>
              Annuler
            </Button>
            <Button onClick={handleEnroll} disabled={enrolling} className="gradient-primary">
              {enrolling ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Inscription...
                </>
              ) : (
                <>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Confirmer l'inscription
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
