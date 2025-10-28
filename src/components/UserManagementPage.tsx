import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { UserTable } from "./UserTable";
import { UserDetailModal } from "./UserDetailModal";
import { Users, UserCheck, Shield, UserPlus, Plus } from "lucide-react";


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

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Marie Dubois',
    email: 'marie.dubois@email.com',
    role: 'Coach',
    status: 'Actif',
    registrationDate: '2024-01-15',
    lastActivity: '2024-08-07 09:30',
    subscription: 'Premium'
  },
  {
    id: '2',
    name: 'Jean Martin',
    email: 'jean.martin@email.com',
    role: 'Utilisateur',
    status: 'Actif',
    registrationDate: '2024-02-20',
    lastActivity: '2024-08-07 08:15',
    subscription: 'Gratuit'
  },
  {
    id: '3',
    name: 'Sophie Laurent',
    email: 'sophie.laurent@email.com',
    role: 'Admin',
    status: 'Actif',
    registrationDate: '2023-11-10',
    lastActivity: '2024-08-07 10:45',
    subscription: 'Pro'
  },
  {
    id: '4',
    name: 'Pierre Durand',
    email: 'pierre.durand@email.com',
    role: 'Utilisateur',
    status: 'Suspendu',
    registrationDate: '2024-03-05',
    lastActivity: '2024-08-05 14:20',
    subscription: 'Premium'
  },
  {
    id: '5',
    name: 'Claire Moreau',
    email: 'claire.moreau@email.com',
    role: 'Coach',
    status: 'Actif',
    registrationDate: '2024-01-30',
    lastActivity: '2024-08-07 07:45',
    subscription: 'Premium'
  },
  {
    id: '6',
    name: 'Thomas Bernard',
    email: 'thomas.bernard@email.com',
    role: 'Utilisateur',
    status: 'Inactif',
    registrationDate: '2023-12-12',
    lastActivity: '2024-07-20 16:30',
    subscription: 'Gratuit'
  }
];

export function UserManagementPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleUserAction = (userId: string, action: string) => {
    setUsers(prevUsers => 
      prevUsers.map(user => {
        if (user.id === userId) {
          switch (action) {
            case 'suspend':
              return { ...user, status: 'Suspendu' as const };
            case 'activate':
              return { ...user, status: 'Actif' as const };
            default:
              return user;
          }
        }
        return user;
      })
    );
  };

  const handleRoleChange = (userId: string, newRole: 'Utilisateur' | 'Coach' | 'Admin') => {
    setUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      )
    );
  };

  const getUserStats = () => {
    const total = users.length;
    const active = users.filter(u => u.status === 'Actif').length;
    const coaches = users.filter(u => u.role === 'Coach').length;
    const admins = users.filter(u => u.role === 'Admin').length;
    
    return { total, active, coaches, admins };
  };

  const stats = getUserStats();

  return (
    <div className="flex-1 bg-white">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="box-border content-stretch flex flex-row gap-6 items-start justify-between p-0 pt-8 px-8 relative shrink-0 w-full">
          <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
            <div className="font-['Inter',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[30px] text-[#101828] text-left w-full">
              <p className="block leading-[36px] whitespace-pre">Gestion des Utilisateurs</p>
            </div>
            <div className="font-['Inter',_sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[16px] text-[#475467] text-left w-full">
              <p className="block leading-[24px] whitespace-pre">Gérez les comptes utilisateurs, coachs et administrateurs</p>
            </div>
          </div>

        </div>

        {/* Stats Cards */}
        <div className="px-8 pt-6">
          <div className="grid grid-cols-4 gap-6">
            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Utilisateurs</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-full">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Utilisateurs Actifs</p>
                    <p className="text-2xl font-bold text-green-600 mt-1">{stats.active}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-full">
                    <UserCheck className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Coachs</p>
                    <p className="text-2xl font-bold text-purple-600 mt-1">{stats.coaches}</p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-full">
                    <UserPlus className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Administrateurs</p>
                    <p className="text-2xl font-bold text-orange-600 mt-1">{stats.admins}</p>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-full">
                    <Shield className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 px-8 py-6 overflow-y-auto">
          <div className="w-full space-y-6">
            {/* Filters */}
            <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle>Filtres et Recherche</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="text-sm font-medium text-gray-700">Rechercher</label>
                  <Input
                    placeholder="Nom ou email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Rôle</label>
                  <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger className="w-40 mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les rôles</SelectItem>
                      <SelectItem value="Utilisateur">Utilisateur</SelectItem>
                      <SelectItem value="Coach">Coach</SelectItem>
                      <SelectItem value="Admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Statut</label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-40 mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les statuts</SelectItem>
                      <SelectItem value="Actif">Actif</SelectItem>
                      <SelectItem value="Suspendu">Suspendu</SelectItem>
                      <SelectItem value="Inactif">Inactif</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

            {/* Users Table */}
            <UserTable 
              users={filteredUsers}
              onUserSelect={setSelectedUser}
              onUserAction={handleUserAction}
              onRoleChange={handleRoleChange}
            />
          </div>
        </div>

        {/* User Detail Modal */}
        {selectedUser && (
          <UserDetailModal 
            user={selectedUser} 
            onClose={() => setSelectedUser(null)}
            onUserAction={handleUserAction}
            onRoleChange={handleRoleChange}
          />
        )}
      </div>
    </div>
  );
}