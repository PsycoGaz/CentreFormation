import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { GraduationCap, Users, BookOpen, ArrowRight, LogIn, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect } from 'react';

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isFormateur } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(isFormateur ? '/formateur' : '/etudiant', { replace: true });
    }
  }, [isAuthenticated, isFormateur, navigate]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-4xl"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6 shadow-lg"
          >
            <GraduationCap className="w-10 h-10 text-primary-foreground" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Bienvenue sur <span className="text-gradient">EduPortal</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Votre plateforme de gestion pédagogique moderne et intuitive
          </p>
        </div>

        {/* Auth Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Button 
            size="lg" 
            className="gradient-primary text-lg px-8"
            onClick={() => navigate('/login')}
          >
            <LogIn className="mr-2 h-5 w-5" />
            Se connecter
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-8"
            onClick={() => navigate('/register')}
          >
            <UserPlus className="mr-2 h-5 w-5" />
            Créer un compte
          </Button>
        </motion.div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="shadow-card hover:shadow-card-hover transition-all duration-300 border-2 hover:border-primary">
              <CardHeader className="pb-4">
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <Users className="w-7 h-7 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl font-display">Formateur</CardTitle>
                <CardDescription className="text-base">
                  Gérez vos groupes, planifiez vos séances et notez vos étudiants
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    Gestion des groupes et étudiants
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    Planning et séances
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    Notes et évaluations
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="shadow-card hover:shadow-card-hover transition-all duration-300 border-2 hover:border-accent">
              <CardHeader className="pb-4">
                <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center mb-4">
                  <BookOpen className="w-7 h-7 text-accent-foreground" />
                </div>
                <CardTitle className="text-2xl font-display">Étudiant</CardTitle>
                <CardDescription className="text-base">
                  Consultez votre emploi du temps, notes et inscrivez-vous aux cours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    Emploi du temps personnalisé
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    Suivi des notes
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    Inscription aux cours
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center text-sm text-muted-foreground mt-12"
        >
          Spring Boot Backend • JWT Authentication • EduPortal v1.0
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Index;
