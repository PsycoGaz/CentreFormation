import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { authApi } from '@/services/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GraduationCap, User, Mail, Lock, Loader2, AlertCircle, UserCheck, BookOpen } from 'lucide-react';
import { toast } from 'sonner';

interface RegisterFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  nom: string;
  prenom: string;
  matricule: string;
  specialiteId: string;
}

const initialFormData: RegisterFormData = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  nom: '',
  prenom: '',
  matricule: '',
  specialiteId: '',
};

export default function Register() {
  const navigate = useNavigate();
  
  const [userType, setUserType] = useState<'ETUDIANT' | 'FORMATEUR'>('ETUDIANT');
  const [formData, setFormData] = useState<RegisterFormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const validateForm = (): string | null => {
    if (!formData.username.trim()) return 'Le nom d\'utilisateur est requis';
    if (!formData.email.trim()) return 'L\'email est requis';
    if (!formData.password) return 'Le mot de passe est requis';
    if (formData.password.length < 6) return 'Le mot de passe doit contenir au moins 6 caractères';
    if (formData.password !== formData.confirmPassword) return 'Les mots de passe ne correspondent pas';
    if (userType === 'ETUDIANT' && !formData.matricule.trim()) return 'Le matricule est requis pour les étudiants';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    
    try {
      const registerData = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        nom: formData.nom,
        prenom: formData.prenom,
        userType,
        ...(userType === 'ETUDIANT' && { matricule: formData.matricule }),
        ...(userType === 'FORMATEUR' && formData.specialiteId && { specialiteId: parseInt(formData.specialiteId) }),
      };
      
      await authApi.register(registerData);
      toast.success('Compte créé avec succès !');
      navigate('/login');
    } catch (err: any) {
      const message = err.response?.data || 'Erreur lors de l\'inscription';
      setError(typeof message === 'string' ? message : 'Erreur lors de l\'inscription');
      toast.error('Échec de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg"
          >
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </motion.div>
          <h1 className="text-3xl font-display font-bold text-foreground">
            Inscription
          </h1>
          <p className="text-muted-foreground mt-2">
            Créez votre compte EduPortal
          </p>
        </div>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-xl">Créer un compte</CardTitle>
            <CardDescription>
              Choisissez votre profil et remplissez le formulaire
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={userType} onValueChange={(v) => setUserType(v as 'ETUDIANT' | 'FORMATEUR')}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="ETUDIANT" className="flex items-center gap-2">
                  <BookOpen size={16} />
                  Étudiant
                </TabsTrigger>
                <TabsTrigger value="FORMATEUR" className="flex items-center gap-2">
                  <UserCheck size={16} />
                  Formateur
                </TabsTrigger>
              </TabsList>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
                    <AlertCircle size={16} />
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="prenom">Prénom</Label>
                    <Input
                      id="prenom"
                      name="prenom"
                      placeholder="Jean"
                      value={formData.prenom}
                      onChange={handleChange}
                      disabled={loading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nom">Nom</Label>
                    <Input
                      id="nom"
                      name="nom"
                      placeholder="Dupont"
                      value={formData.nom}
                      onChange={handleChange}
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="username">Nom d'utilisateur *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input
                      id="username"
                      name="username"
                      placeholder="jean.dupont"
                      value={formData.username}
                      onChange={handleChange}
                      className="pl-10"
                      disabled={loading}
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="jean.dupont@ecole.fr"
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10"
                      disabled={loading}
                      required
                    />
                  </div>
                </div>

                <TabsContent value="ETUDIANT" className="mt-0 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="matricule">Matricule *</Label>
                    <Input
                      id="matricule"
                      name="matricule"
                      placeholder="ETU-2024-001"
                      value={formData.matricule}
                      onChange={handleChange}
                      disabled={loading}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="FORMATEUR" className="mt-0 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="specialiteId">Spécialité (optionnel)</Label>
                    <Input
                      id="specialiteId"
                      name="specialiteId"
                      type="number"
                      placeholder="ID de la spécialité"
                      value={formData.specialiteId}
                      onChange={handleChange}
                      disabled={loading}
                    />
                  </div>
                </TabsContent>

                <div className="space-y-2">
                  <Label htmlFor="password">Mot de passe *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      className="pl-10"
                      disabled={loading}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmer le mot de passe *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="pl-10"
                      disabled={loading}
                      required
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full gradient-primary" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Inscription...
                    </>
                  ) : (
                    `Créer mon compte ${userType === 'ETUDIANT' ? 'Étudiant' : 'Formateur'}`
                  )}
                </Button>
              </form>
            </Tabs>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Déjà un compte ?{' '}
                <Link to="/login" className="text-primary hover:underline font-medium">
                  Se connecter
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-6">
          <Link to="/" className="hover:text-foreground transition-colors">
            ← Retour à l'accueil
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
