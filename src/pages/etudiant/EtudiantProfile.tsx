import { useState, useEffect } from 'react';
import { Header } from '@/components/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Mail, Loader2, Save, Calendar, CreditCard, Lock } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { etudiantApi } from '@/services/api';
import type { EtudiantProfile, UpdateEtudiantProfile } from '@/types/api';

dayjs.locale('fr');

export default function EtudiantProfilePage() {
  const [profile, setProfile] = useState<EtudiantProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  const [formData, setFormData] = useState<UpdateEtudiantProfile>({
    nom: '',
    prenom: '',
    password: '',
    confirmPassword: '',
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setLoading(true);
    try {
      const response = await etudiantApi.getProfile();
      setProfile(response.data);
      setFormData({
        nom: response.data.nom || '',
        prenom: response.data.prenom || '',
        password: '',
        confirmPassword: '',
      });
    } catch (error) {
      console.error('Erreur lors du chargement du profil:', error);
      toast.error('Erreur lors du chargement du profil');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation du mot de passe si modifié
    if (formData.password && formData.password !== formData.confirmPassword) {
      toast.error('Les mots de passe ne correspondent pas');
      return;
    }

    if (formData.password && formData.password.length < 6) {
      toast.error('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    setSaving(true);
    try {
      // Ne pas envoyer les champs password vides
      const updateData: UpdateEtudiantProfile = {
        nom: formData.nom,
        prenom: formData.prenom,
      };
      
      if (formData.password) {
        updateData.password = formData.password;
      }

      const response = await etudiantApi.updateProfile(updateData);
      setProfile(response.data);
      setIsEditing(false);
      setFormData({
        ...formData,
        password: '',
        confirmPassword: '',
      });
      toast.success('Profil mis à jour avec succès');
    } catch (error) {
      console.error('Erreur lors de la mise à jour du profil:', error);
      toast.error('Erreur lors de la mise à jour du profil');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="animate-fade-in">
        <Header title="Mon Profil" subtitle="Gérez vos informations personnelles" />
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="animate-fade-in">
        <Header title="Mon Profil" subtitle="Gérez vos informations personnelles" />
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <User className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Profil non trouvé</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Header
        title="Mon Profil"
        subtitle="Gérez vos informations personnelles"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Profile Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center mb-4">
                  <User className="text-primary-foreground" size={40} />
                </div>
                <h3 className="text-xl font-bold mb-1">
                  {profile.prenom} {profile.nom}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  @{profile.username}
                </p>
                
                {profile.cin && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <CreditCard size={16} />
                    <span>CIN: {profile.cin}</span>
                  </div>
                )}
                
                {profile.dateInscription && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={16} />
                    <span>Inscrit le {dayjs(profile.dateInscription).format('DD MMM YYYY')}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Profile Edit Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Informations personnelles</CardTitle>
              {!isEditing && (
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(true)}
                >
                  Modifier
                </Button>
              )}
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Nom */}
                  <div className="space-y-2">
                    <Label htmlFor="nom" className="flex items-center gap-2">
                      <User size={16} />
                      Nom
                    </Label>
                    {isEditing ? (
                      <Input
                        id="nom"
                        value={formData.nom}
                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                        placeholder="Votre nom"
                      />
                    ) : (
                      <p className="text-sm font-medium px-3 py-2 border rounded-md bg-muted/30">
                        {profile.nom || '-'}
                      </p>
                    )}
                  </div>

                  {/* Prénom */}
                  <div className="space-y-2">
                    <Label htmlFor="prenom" className="flex items-center gap-2">
                      <User size={16} />
                      Prénom
                    </Label>
                    {isEditing ? (
                      <Input
                        id="prenom"
                        value={formData.prenom}
                        onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                        placeholder="Votre prénom"
                      />
                    ) : (
                      <p className="text-sm font-medium px-3 py-2 border rounded-md bg-muted/30">
                        {profile.prenom || '-'}
                      </p>
                    )}
                  </div>

                  {/* Email (read-only) */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail size={16} />
                      Email
                    </Label>
                    <p className="text-sm font-medium px-3 py-2 border rounded-md bg-muted/50">
                      {profile.email || '-'}
                    </p>
                  </div>

                  {/* Username (read-only) */}
                  <div className="space-y-2">
                    <Label htmlFor="username" className="flex items-center gap-2">
                      <User size={16} />
                      Nom d'utilisateur
                    </Label>
                    <p className="text-sm font-medium px-3 py-2 border rounded-md bg-muted/50">
                      {profile.username}
                    </p>
                  </div>
                </div>

                {/* Modification du mot de passe */}
                {isEditing && (
                  <div className="space-y-4 pt-4 border-t">
                    <h4 className="font-semibold text-sm text-muted-foreground">
                      Changer le mot de passe (optionnel)
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="password" className="flex items-center gap-2">
                          <Lock size={16} />
                          Nouveau mot de passe
                        </Label>
                        <Input
                          id="password"
                          type="password"
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          placeholder="Minimum 6 caractères"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword" className="flex items-center gap-2">
                          <Lock size={16} />
                          Confirmer le mot de passe
                        </Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          value={formData.confirmPassword}
                          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                          placeholder="Confirmer le mot de passe"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {isEditing && (
                  <div className="flex gap-3 justify-end">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsEditing(false);
                        setFormData({
                          nom: profile.nom || '',
                          prenom: profile.prenom || '',
                          password: '',
                          confirmPassword: '',
                        });
                      }}
                      disabled={saving}
                    >
                      Annuler
                    </Button>
                    <Button type="submit" disabled={saving}>
                      {saving ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Enregistrement...
                        </>
                      ) : (
                        <>
                          <Save className="mr-2 h-4 w-4" />
                          Enregistrer
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
