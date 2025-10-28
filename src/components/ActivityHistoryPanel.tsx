import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";

interface ActivityItem {
  id: string;
  type: 'login' | 'logout' | 'profile_update' | 'subscription_change' | 'password_change' | 'session_start' | 'session_end';
  description: string;
  timestamp: string;
  details?: string;
  ipAddress?: string;
  device?: string;
}

interface ActivityHistoryPanelProps {
  userId: string;
}

// Mock activity data generator
const generateActivityHistory = (userId: string): ActivityItem[] => {
  const activities: ActivityItem[] = [];
  const now = new Date();
  
  const activityTypes = [
    { type: 'login', description: 'Connexion à la plateforme' },
    { type: 'logout', description: 'Déconnexion de la plateforme' },
    { type: 'profile_update', description: 'Mise à jour du profil' },
    { type: 'subscription_change', description: 'Changement d\'abonnement' },
    { type: 'password_change', description: 'Changement de mot de passe' },
    { type: 'session_start', description: 'Début de session de coaching' },
    { type: 'session_end', description: 'Fin de session de coaching' }
  ];

  // Generate 20 random activities over the last 30 days
  for (let i = 0; i < 20; i++) {
    const randomHours = Math.random() * 30 * 24; // 30 days in hours
    const activityTime = new Date(now.getTime() - randomHours * 60 * 60 * 1000);
    const randomActivity = activityTypes[Math.floor(Math.random() * activityTypes.length)];
    
    activities.push({
      id: `activity-${i}`,
      type: randomActivity.type as ActivityItem['type'],
      description: randomActivity.description,
      timestamp: activityTime.toISOString(),
      ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      device: ['Chrome sur Windows', 'Safari sur macOS', 'Chrome sur Android', 'Safari sur iOS'][Math.floor(Math.random() * 4)]
    });
  }

  return activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

export function ActivityHistoryPanel({ userId }: ActivityHistoryPanelProps) {
  const activities = generateActivityHistory(userId);

  const getActivityIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'login':
        return '🔓';
      case 'logout':
        return '🔒';
      case 'profile_update':
        return '👤';
      case 'subscription_change':
        return '💳';
      case 'password_change':
        return '🔑';
      case 'session_start':
        return '▶️';
      case 'session_end':
        return '⏹️';
      default:
        return '📝';
    }
  };

  const getActivityBadgeColor = (type: ActivityItem['type']) => {
    switch (type) {
      case 'login':
      case 'session_start':
        return 'bg-green-100 text-green-800';
      case 'logout':
      case 'session_end':
        return 'bg-gray-100 text-gray-800';
      case 'profile_update':
        return 'bg-blue-100 text-blue-800';
      case 'subscription_change':
        return 'bg-purple-100 text-purple-800';
      case 'password_change':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60);
      return `Il y a ${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''}`;
    } else if (diffInHours < 24) {
      const hours = Math.floor(diffInHours);
      return `Il y a ${hours} heure${hours > 1 ? 's' : ''}`;
    } else if (diffInHours < 48) {
      return 'Hier à ' + date.toLocaleDateString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  const groupActivitiesByDate = (activities: ActivityItem[]) => {
    const grouped: { [key: string]: ActivityItem[] } = {};
    
    activities.forEach(activity => {
      const date = new Date(activity.timestamp);
      const dateKey = date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
      
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(activity);
    });
    
    return grouped;
  };

  const groupedActivities = groupActivitiesByDate(activities);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Historique d'activité</CardTitle>
        <p className="text-sm text-gray-600">
          Toutes les actions effectuées par l'utilisateur sur la plateforme
        </p>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px] pr-4">
          <div className="space-y-6">
            {Object.entries(groupedActivities).map(([date, dayActivities]) => (
              <div key={date}>
                <h3 className="text-sm font-medium text-gray-700 mb-3 border-b pb-1">
                  {date}
                </h3>
                <div className="space-y-3">
                  {dayActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="text-lg">{getActivityIcon(activity.type)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-900">
                            {activity.description}
                          </span>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${getActivityBadgeColor(activity.type)}`}
                          >
                            {activity.type.replace('_', ' ')}
                          </Badge>
                        </div>
                        <div className="text-xs text-gray-500 space-y-1">
                          <div>{formatDateTime(activity.timestamp)}</div>
                          {activity.device && (
                            <div>📱 {activity.device}</div>
                          )}
                          {activity.ipAddress && (
                            <div>🌐 {activity.ipAddress}</div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {activities.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              Aucune activité enregistrée pour cet utilisateur.
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}