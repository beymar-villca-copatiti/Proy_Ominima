import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { ActivityHistoryPanel } from "./ActivityHistoryPanel";

interface User {
  id: string;
  name: string;
  email: string;
  role: 'Utilisateur' | 'Coach' | 'Admin';
  status: 'Actif' | 'Suspendu' | 'Inactif';
  registrationDate: string;
  lastActivity: string;
  subscription: 'Gratuit' | 'Premium' | 'Pro';
  avatar?: string;
}

interface UserDetailModalProps {
  user: User;
  onClose: () => void;
  onUserAction: (userId: string, action: string) => void;
  onRoleChange: (userId: string, newRole: 'Utilisateur' | 'Coach' | 'Admin') => void;
}

// Mock data for user statistics
const getUserStats = (userId: string) => ({
  sessionsThisMonth: Math.floor(Math.random() * 30) + 10,
  totalSessions: Math.floor(Math.random() * 200) + 50,
  averageSessionTime: `${Math.floor(Math.random() * 30) + 15}min`,
  lastLogin: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
  deviceInfo: {
    browser: ['Chrome', 'Firefox', 'Safari'][Math.floor(Math.random() * 3)],
    os: ['Windows', 'macOS', 'iOS', 'Android'][Math.floor(Math.random() * 4)],
    lastIp: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`
  }
});

export function UserDetailModal({ user, onClose, onUserAction, onRoleChange }: UserDetailModalProps) {
  const [isOpen, setIsOpen] = useState(true);
  const userStats = getUserStats(user.id);

  const handleClose = () => {
    setIsOpen(false);
    onClose();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadgeColor = (status: User['status']) => {
    switch (status) {
      case 'Actif':
        return 'bg-green-100 text-green-800';
      case 'Suspendu':
        return 'bg-red-100 text-red-800';
      case 'Inactif':
        return 'bg-gray-100 text-gray-800';
      default:
        return '';
    }
  };

  const getRoleBadgeColor = (role: User['role']) => {
    switch (role) {
      case 'Admin':
        return 'bg-orange-100 text-orange-800';
      case 'Coach':
        return 'bg-purple-100 text-purple-800';
      case 'Utilisateur':
        return 'bg-blue-100 text-blue-800';
      default:
        return '';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-lg font-medium text-gray-600">
                {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </DialogTitle>
          <DialogDescription>
            Détails complets du compte utilisateur avec options de gestion des rôles et paramètres de sécurité.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Profil</TabsTrigger>
            <TabsTrigger value="activity">Activité</TabsTrigger>
            <TabsTrigger value="settings">Paramètres</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle>Informations de base</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Nom complet</label>
                    <p className="text-sm text-gray-900 mt-1">{user.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Email</label>
                    <p className="text-sm text-gray-900 mt-1">{user.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Rôle</label>
                    <div className="mt-1">
                      <Badge className={getRoleBadgeColor(user.role)}>
                        {user.role}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Statut</label>
                    <div className="mt-1">
                      <Badge className={getStatusBadgeColor(user.status)}>
                        {user.status}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Date d'inscription</label>
                    <p className="text-sm text-gray-900 mt-1">{formatDate(user.registrationDate)}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Dernière activité</label>
                    <p className="text-sm text-gray-900 mt-1">{formatDate(user.lastActivity)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Statistiques d'utilisation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Sessions ce mois</span>
                      <span className="text-lg font-semibold text-blue-600">{userStats.sessionsThisMonth}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Total des sessions</span>
                      <span className="text-lg font-semibold text-green-600">{userStats.totalSessions}</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Temps moyen/session</span>
                      <span className="text-lg font-semibold text-purple-600">{userStats.averageSessionTime}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Abonnement</span>
                      <Badge variant="outline" className={
                        user.subscription === 'Pro' ? 'bg-yellow-100 text-yellow-800' :
                        user.subscription === 'Premium' ? 'bg-purple-100 text-purple-800' :
                        'bg-gray-100 text-gray-800'
                      }>
                        {user.subscription}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Device Info */}
            <Card>
              <CardHeader>
                <CardTitle>Informations de connexion</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Navigateur</label>
                    <p className="text-sm text-gray-900 mt-1">{userStats.deviceInfo.browser}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Système</label>
                    <p className="text-sm text-gray-900 mt-1">{userStats.deviceInfo.os}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Dernière IP</label>
                    <p className="text-sm text-gray-900 mt-1">{userStats.deviceInfo.lastIp}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity">
            <ActivityHistoryPanel userId={user.id} />
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            {/* Role Management */}
            <Card>
              <CardHeader>
                <CardTitle>Gestion du rôle</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Changer le rôle</label>
                  <Select 
                    value={user.role} 
                    onValueChange={(value: 'Utilisateur' | 'Coach' | 'Admin') => onRoleChange(user.id, value)}
                  >
                    <SelectTrigger className="w-48 mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Utilisateur">Utilisateur</SelectItem>
                      <SelectItem value="Coach">Coach</SelectItem>
                      <SelectItem value="Admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-500 mt-1">
                    Changez le rôle pour modifier les permissions de l'utilisateur
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Account Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions sur le compte</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3">
                  {user.status === 'Actif' ? (
                    <Button 
                      variant="destructive"
                      onClick={() => {
                        onUserAction(user.id, 'suspend');
                        handleClose();
                      }}
                    >
                      Suspendre le compte
                    </Button>
                  ) : (
                    <Button 
                      variant="default"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => {
                        onUserAction(user.id, 'activate');
                        handleClose();
                      }}
                    >
                      Réactiver le compte
                    </Button>
                  )}
                  
                  <Button variant="outline">
                    Envoyer un email
                  </Button>
                  
                  <Button variant="outline">
                    Réinitialiser mot de passe
                  </Button>
                </div>
                
                <Separator />
                
                <div>
                  <h4 className="text-sm font-medium text-red-600 mb-2">Zone de danger</h4>
                  <Button variant="outline" className="text-red-600 border-red-300 hover:bg-red-50">
                    Supprimer le compte
                  </Button>
                  <p className="text-xs text-gray-500 mt-1">
                    Cette action est irréversible et supprimera toutes les données de l'utilisateur.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-3 mt-6">
          <Button variant="outline" onClick={handleClose}>
            Fermer
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}