import { useState } from 'react';
import { Header } from '@/components/layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DataTable } from '@/components/shared';
import { mockCours } from '@/data/mockData';
import { Cours } from '@/types';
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
import { BookOpen, Clock, BarChart, Search, UserPlus, CheckCircle, Loader2, GraduationCap } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const levelColors: Record<string, string> = {
  'Débutant': 'bg-success/10 text-success border-success/30',
  'Intermédiaire': 'bg-primary/10 text-primary border-primary/30',
  'Avancé': 'bg-accent/10 text-accent border-accent/30',
  'Expert': 'bg-destructive/10 text-destructive border-destructive/30',
};

export default function EtudiantCours() {
  const [activeTab, setActiveTab] = useState('mes-cours');
  const [searchTerm, setSearchTerm] = useState('');
  const [enrolledCourses, setEnrolledCourses] = useState<number[]>([1, 2]); // Mock already enrolled
  const [selectedCourse, setSelectedCourse] = useState<Cours | null>(null);
  const [enrolling, setEnrolling] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const mesCours = mockCours.filter(c => enrolledCourses.includes(c.id));
  const coursDisponibles = mockCours.filter(c => !enrolledCourses.includes(c.id));

  const filteredCours = coursDisponibles.filter(cours =>
    cours.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cours.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cours.formateurNom?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEnrollClick = (cours: Cours) => {
    setSelectedCourse(cours);
    setDialogOpen(true);
  };

  const handleEnroll = async () => {
    if (!selectedCourse) return;
    
    setEnrolling(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setEnrolledCourses(prev => [...prev, selectedCourse.id]);
      toast.success(`Inscription au cours "${selectedCourse.nom}" réussie !`);
      setDialogOpen(false);
    } catch (error) {
      toast.error('Erreur lors de l\'inscription');
    } finally {
      setEnrolling(false);
    }
  };

  const mesCoursColumns = [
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
            S'inscrire
          </TabsTrigger>
        </TabsList>

        <TabsContent value="mes-cours" className="mt-6">
          <DataTable
            title="Cours auxquels vous êtes inscrit"
            data={mesCours}
            columns={mesCoursColumns}
            emptyMessage="Vous n'êtes inscrit à aucun cours"
          />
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
                      <Badge
                        variant="outline"
                        className={levelColors[cours.niveau] || 'bg-muted text-muted-foreground'}
                      >
                        <BarChart size={12} className="mr-1" />
                        {cours.niveau}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg mt-4">{cours.nom}</CardTitle>
                    <CardDescription>{cours.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-between">
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <UserPlus size={16} />
                        <span>Formateur: <strong className="text-foreground">{cours.formateurNom}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock size={16} />
                        <span>Durée: <strong className="text-foreground">{cours.duree}h</strong></span>
                      </div>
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

          {filteredCours.length === 0 && (
            <div className="text-center py-12">
              <CheckCircle className="mx-auto text-success mb-4" size={48} />
              <p className="text-lg text-muted-foreground">
                Vous êtes inscrit à tous les cours disponibles !
              </p>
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
                <h4 className="font-semibold text-lg">{selectedCourse.nom}</h4>
                <p className="text-sm text-muted-foreground">{selectedCourse.description}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span>Formateur: {selectedCourse.formateurNom}</span>
                  <span>Durée: {selectedCourse.duree}h</span>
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
