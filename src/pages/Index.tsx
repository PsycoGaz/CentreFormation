import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRole } from '@/contexts/RoleContext';
import { motion } from 'framer-motion';
import { GraduationCap, Users, BookOpen, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Index = () => {
  const navigate = useNavigate();
  const { role, setRole } = useRole();

  const handleRoleSelect = (selectedRole: 'formateur' | 'etudiant') => {
    setRole(selectedRole);
    navigate(`/${selectedRole}`);
  };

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

        {/* Role Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card
              className="group cursor-pointer shadow-card hover:shadow-card-hover transition-all duration-300 border-2 hover:border-primary"
              onClick={() => handleRoleSelect('formateur')}
            >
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
                <ul className="space-y-2 text-muted-foreground mb-6">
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
                <Button className="w-full group-hover:gradient-primary group-hover:text-primary-foreground transition-all">
                  Accéder à l'espace Formateur
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card
              className="group cursor-pointer shadow-card hover:shadow-card-hover transition-all duration-300 border-2 hover:border-accent"
              onClick={() => handleRoleSelect('etudiant')}
            >
              <CardHeader className="pb-4">
                <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center mb-4">
                  <BookOpen className="w-7 h-7 text-accent-foreground" />
                </div>
                <CardTitle className="text-2xl font-display">Étudiant</CardTitle>
                <CardDescription className="text-base">
                  Consultez votre emploi du temps, notes et restez informé
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground mb-6">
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
                    Notifications et cours
                  </li>
                </ul>
                <Button variant="outline" className="w-full group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all">
                  Accéder à l'espace Étudiant
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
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
          Mode démo • Données simulées • Spring Boot Backend Ready
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Index;
