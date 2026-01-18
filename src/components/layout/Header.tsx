import { useRole } from '@/contexts/RoleContext';
import { Button } from '@/components/ui/button';
import { Bell, Search, Settings, RefreshCw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const { role, setRole, user } = useRole();

  return (
    <header className="flex items-center justify-between py-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">{title}</h1>
        {subtitle && <p className="text-muted-foreground mt-1">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="hidden md:flex items-center relative">
          <Search className="absolute left-3 text-muted-foreground" size={18} />
          <Input
            placeholder="Rechercher..."
            className="pl-10 w-64 bg-card border-border"
          />
        </div>

        {/* Role Switcher (Demo) */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <RefreshCw size={16} />
              <span className="hidden sm:inline">Changer de rôle</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Mode démo</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={() => setRole('formateur')}
              className={role === 'formateur' ? 'bg-primary/10' : ''}
            >
              👨‍🏫 Formateur
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => setRole('etudiant')}
              className={role === 'etudiant' ? 'bg-primary/10' : ''}
            >
              👨‍🎓 Étudiant
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
        </Button>

        {/* Settings */}
        <Button variant="ghost" size="icon">
          <Settings size={20} />
        </Button>
      </div>
    </header>
  );
}
