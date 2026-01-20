import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Users,
  Calendar,
  ClipboardList,
  BookOpen,
  Bell,
  GraduationCap,
  UserCog,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

const formateurNavItems: NavItem[] = [
  { label: 'Tableau de bord', path: '/formateur', icon: <LayoutDashboard size={20} /> },
  { label: 'Groupes', path: '/formateur/groupes', icon: <Users size={20} /> },
  { label: 'Emploi du temps', path: '/formateur/planning', icon: <ClipboardList size={20} /> },
  { label: 'Notes', path: '/formateur/notes', icon: <BookOpen size={20} /> },
  { label: 'Mon Profil', path: '/formateur/profile', icon: <User size={20} /> },
];

const etudiantNavItems: NavItem[] = [
  { label: 'Tableau de bord', path: '/etudiant', icon: <LayoutDashboard size={20} /> },
  { label: 'Emploi du temps', path: '/etudiant/planning', icon: <ClipboardList size={20} /> },
  { label: 'Notes', path: '/etudiant/notes', icon: <BookOpen size={20} /> },
  { label: 'Cours', path: '/etudiant/cours', icon: <GraduationCap size={20} /> },
  { label: 'Notifications', path: '/etudiant/notifications', icon: <Bell size={20} /> },
  { label: 'Mon Profil', path: '/etudiant/profile', icon: <User size={20} /> },
];

export function Sidebar() {
  const { user, isFormateur, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = isFormateur ? formateurNavItems : etudiantNavItems;
  const role = isFormateur ? 'formateur' : 'etudiant';

  const handleLogout = () => {
    logout();
    toast.success('Déconnexion réussie');
    navigate('/login');
  };

  // Get initials from user
  const getInitials = () => {
    if (user?.prenom && user?.nom) {
      return `${user.prenom[0]}${user.nom[0]}`;
    }
    if (user?.username) {
      return user.username.slice(0, 2).toUpperCase();
    }
    return 'U';
  };

  const getDisplayName = () => {
    if (user?.prenom && user?.nom) {
      return `${user.prenom} ${user.nom}`;
    }
    return user?.username || 'Utilisateur';
  };

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-sidebar transition-all duration-300 flex flex-col',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <GraduationCap className="text-sidebar-primary-foreground" size={24} />
            </div>
            <span className="font-display font-bold text-xl text-sidebar-foreground">EduPortal</span>
          </motion.div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </Button>
      </div>

      {/* User Info */}
      <div className={cn('p-4 border-b border-sidebar-border', collapsed && 'px-2')}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sidebar-accent flex items-center justify-center flex-shrink-0">
            <span className="text-sidebar-foreground font-medium">
              {getInitials()}
            </span>
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="text-sidebar-foreground font-medium truncate">
                {getDisplayName()}
              </p>
              <p className="text-sidebar-muted text-sm capitalize">{role}</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                'hover:bg-sidebar-accent group',
                isActive && 'bg-sidebar-primary text-sidebar-primary-foreground',
                !isActive && 'text-sidebar-foreground',
                collapsed && 'justify-center'
              )}
            >
              <span className={cn(isActive && 'text-sidebar-primary-foreground')}>
                {item.icon}
              </span>
              {!collapsed && (
                <span className="font-medium">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className={cn('p-4 border-t border-sidebar-border', collapsed && 'px-2')}>
        <Button
          variant="ghost"
          onClick={handleLogout}
          className={cn(
            'w-full text-sidebar-foreground hover:bg-destructive/20 hover:text-destructive',
            collapsed ? 'px-2' : 'justify-start'
          )}
        >
          <LogOut size={20} className={cn(!collapsed && 'mr-2')} />
          {!collapsed && <span>Déconnexion</span>}
        </Button>
      </div>

      {/* Role Badge */}
      <div className={cn('p-4 pt-0', collapsed && 'px-2')}>
        <div className={cn(
          'px-3 py-2 rounded-lg text-center',
          isFormateur ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'
        )}>
          {collapsed ? (
            isFormateur ? 'F' : 'E'
          ) : (
            <span className="text-sm font-medium capitalize">{role}</span>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
