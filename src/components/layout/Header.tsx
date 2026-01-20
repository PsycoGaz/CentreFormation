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

     
    </header>
  );
}
