import { useState, useEffect } from 'react';
import { Header } from '@/components/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bell, Check, Info, AlertTriangle, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { etudiantApi } from '@/services/api';
import type { Notification } from '@/types/api';

dayjs.locale('fr');

const typeIcons: Record<string, React.ReactNode> = {
  info: <Info className="w-5 h-5 text-primary" />,
  warning: <AlertTriangle className="w-5 h-5 text-accent" />,
  success: <CheckCircle className="w-5 h-5 text-success" />,
  error: <XCircle className="w-5 h-5 text-destructive" />,
};

const typeStyles: Record<string, string> = {
  info: 'border-primary/30 bg-primary/5',
  warning: 'border-accent/30 bg-accent/5',
  success: 'border-success/30 bg-success/5',
  error: 'border-destructive/30 bg-destructive/5',
};

export default function EtudiantNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const response = await etudiantApi.getNotifications();
      setNotifications(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des notifications:', error);
      toast.error('Erreur lors du chargement des notifications');
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = (id: number) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, lu: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, lu: true })));
  };

  const unreadCount = notifications.filter((n) => !n.lu).length;

  if (loading) {
    return (
      <div className="animate-fade-in">
        <Header title="Notifications" subtitle="Restez informé des dernières actualités" />
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Header
        title="Notifications"
        subtitle="Restez informé des dernières actualités"
      />

      <div className="mt-6">
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-xl font-display">
              <Bell className="w-5 h-5 text-primary" />
              Toutes les notifications
              {unreadCount > 0 && (
                <Badge variant="destructive" className="ml-2">
                  {unreadCount} non lues
                </Badge>
              )}
            </CardTitle>
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" onClick={markAllAsRead}>
                <Check size={16} className="mr-2" />
                Tout marquer comme lu
              </Button>
            )}
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {notifications.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Bell className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Aucune notification</p>
                </div>
              ) : (
                notifications.map((notification, index) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      typeStyles[notification.type || 'info']
                    } ${
                      !notification.lu ? 'shadow-md' : 'opacity-75'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">
                        {typeIcons[notification.type || 'info']}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-semibold text-foreground flex items-center gap-2">
                              {notification.titre}
                              {!notification.lu && (
                                <span className="w-2 h-2 bg-primary rounded-full" />
                              )}
                            </p>
                            <p className="text-muted-foreground mt-1">
                              {notification.message}
                            </p>
                          </div>
                          {notification.type && (
                            <Badge variant="secondary" className="ml-4 flex-shrink-0">
                              {notification.type}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <p className="text-xs text-muted-foreground">
                            {dayjs(notification.dateEnvoi).format('DD MMMM YYYY à HH:mm')}
                          </p>
                          {!notification.lu && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => markAsRead(notification.id)}
                            >
                              <Check size={14} className="mr-1" />
                              Marquer comme lu
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
