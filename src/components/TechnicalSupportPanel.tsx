import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";

interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  subject: string;
  category: 'Technique' | 'Compte' | 'Facturation' | 'Fonctionnalité' | 'Autre';
  priority: 'Faible' | 'Normale' | 'Élevée' | 'Critique';
  status: 'Ouvert' | 'En cours' | 'Résolu' | 'Fermé';
  description: string;
  createdDate: string;
  lastUpdate: string;
  assignedTo?: string;
  responses: TicketResponse[];
}

interface TicketResponse {
  id: string;
  author: string;
  authorType: 'user' | 'support';
  message: string;
  timestamp: string;
  attachments?: string[];
}

// Mock support tickets
const mockTickets: SupportTicket[] = [
  {
    id: 'TICK-001',
    userId: '1',
    userName: 'Marie Dubois',
    userEmail: 'marie.dubois@email.com',
    subject: 'Problème de connexion récurrent',
    category: 'Technique',
    priority: 'Élevée',
    status: 'En cours',
    description: 'Je n\'arrive pas à me connecter depuis hier. Le site affiche une erreur 500.',
    createdDate: '2024-08-06T14:30:00Z',
    lastUpdate: '2024-08-07T09:15:00Z',
    assignedTo: 'Support Technique',
    responses: [
      {
        id: 'resp-1',
        author: 'Marie Dubois',
        authorType: 'user',
        message: 'Je n\'arrive pas à me connecter depuis hier. Le site affiche une erreur 500.',
        timestamp: '2024-08-06T14:30:00Z'
      },
      {
        id: 'resp-2',
        author: 'Support Technique',
        authorType: 'support',
        message: 'Bonjour Marie, nous avons identifié le problème. Notre équipe travaille sur une solution. Nous vous tiendrons informée.',
        timestamp: '2024-08-07T09:15:00Z'
      }
    ]
  },
  {
    id: 'TICK-002',
    userId: '2',
    userName: 'Jean Martin',
    userEmail: 'jean.martin@email.com',
    subject: 'Question sur l\'abonnement Premium',
    category: 'Facturation',
    priority: 'Normale',
    status: 'Ouvert',
    description: 'Je souhaite comprendre les différences entre les plans Premium et Pro.',
    createdDate: '2024-08-07T10:00:00Z',
    lastUpdate: '2024-08-07T10:00:00Z',
    responses: [
      {
        id: 'resp-3',
        author: 'Jean Martin',
        authorType: 'user',
        message: 'Je souhaite comprendre les différences entre les plans Premium et Pro.',
        timestamp: '2024-08-07T10:00:00Z'
      }
    ]
  },
  {
    id: 'TICK-003',
    userId: '4',
    userName: 'Pierre Durand',
    userEmail: 'pierre.durand@email.com',
    subject: 'Contestation de suspension',
    category: 'Compte',
    priority: 'Critique',
    status: 'Ouvert',
    description: 'Mon compte a été suspendu sans raison apparente. Je demande une révision.',
    createdDate: '2024-08-07T08:45:00Z',
    lastUpdate: '2024-08-07T08:45:00Z',
    responses: [
      {
        id: 'resp-4',
        author: 'Pierre Durand',
        authorType: 'user',
        message: 'Mon compte a été suspendu sans raison apparente. Je demande une révision.',
        timestamp: '2024-08-07T08:45:00Z'
      }
    ]
  }
];

export function TechnicalSupportPanel() {
  const [tickets, setTickets] = useState<SupportTicket[]>(mockTickets);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [newResponse, setNewResponse] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');

  const filteredTickets = tickets.filter(ticket => {
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || ticket.priority === filterPriority;
    return matchesStatus && matchesPriority;
  });

  const handleStatusChange = (ticketId: string, newStatus: SupportTicket['status']) => {
    setTickets(prev => 
      prev.map(ticket => 
        ticket.id === ticketId 
          ? { ...ticket, status: newStatus, lastUpdate: new Date().toISOString() }
          : ticket
      )
    );
    
    if (selectedTicket && selectedTicket.id === ticketId) {
      setSelectedTicket(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const handleAddResponse = () => {
    if (!selectedTicket || !newResponse.trim()) return;

    const response: TicketResponse = {
      id: `resp-${Date.now()}`,
      author: 'Support Admin',
      authorType: 'support',
      message: newResponse.trim(),
      timestamp: new Date().toISOString()
    };

    setTickets(prev => 
      prev.map(ticket => 
        ticket.id === selectedTicket.id
          ? {
              ...ticket,
              responses: [...ticket.responses, response],
              lastUpdate: new Date().toISOString()
            }
          : ticket
      )
    );

    setSelectedTicket(prev => 
      prev ? {
        ...prev,
        responses: [...prev.responses, response],
        lastUpdate: new Date().toISOString()
      } : null
    );

    setNewResponse('');
  };

  const getPriorityBadgeColor = (priority: SupportTicket['priority']) => {
    switch (priority) {
      case 'Critique':
        return 'bg-red-100 text-red-800';
      case 'Élevée':
        return 'bg-orange-100 text-orange-800';
      case 'Normale':
        return 'bg-blue-100 text-blue-800';
      case 'Faible':
        return 'bg-gray-100 text-gray-800';
      default:
        return '';
    }
  };

  const getStatusBadgeColor = (status: SupportTicket['status']) => {
    switch (status) {
      case 'Ouvert':
        return 'bg-blue-100 text-blue-800';
      case 'En cours':
        return 'bg-yellow-100 text-yellow-800';
      case 'Résolu':
        return 'bg-green-100 text-green-800';
      case 'Fermé':
        return 'bg-gray-100 text-gray-800';
      default:
        return '';
    }
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTicketStats = () => {
    const open = tickets.filter(t => t.status === 'Ouvert').length;
    const inProgress = tickets.filter(t => t.status === 'En cours').length;
    const resolved = tickets.filter(t => t.status === 'Résolu').length;
    const critical = tickets.filter(t => t.priority === 'Critique').length;
    
    return { open, inProgress, resolved, critical };
  };

  const stats = getTicketStats();

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tickets Ouverts</p>
                <p className="text-2xl font-bold text-blue-600">{stats.open}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">En Cours</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.inProgress}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Résolus</p>
                <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Critiques</p>
                <p className="text-2xl font-bold text-red-600">{stats.critical}</p>
              </div>
              <div className="bg-red-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Tickets Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Tickets de Support</CardTitle>
            <div className="flex gap-3">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="Ouvert">Ouvert</SelectItem>
                  <SelectItem value="En cours">En cours</SelectItem>
                  <SelectItem value="Résolu">Résolu</SelectItem>
                  <SelectItem value="Fermé">Fermé</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterPriority} onValueChange={setFilterPriority}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Priorité" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes priorités</SelectItem>
                  <SelectItem value="Critique">Critique</SelectItem>
                  <SelectItem value="Élevée">Élevée</SelectItem>
                  <SelectItem value="Normale">Normale</SelectItem>
                  <SelectItem value="Faible">Faible</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Utilisateur</TableHead>
                  <TableHead>Sujet</TableHead>
                  <TableHead>Catégorie</TableHead>
                  <TableHead>Priorité</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Créé</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell className="font-medium">{ticket.id}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{ticket.userName}</div>
                        <div className="text-sm text-gray-500">{ticket.userEmail}</div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">{ticket.subject}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{ticket.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getPriorityBadgeColor(ticket.priority)}>
                        {ticket.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Select 
                        value={ticket.status} 
                        onValueChange={(value: SupportTicket['status']) => handleStatusChange(ticket.id, value)}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Ouvert">Ouvert</SelectItem>
                          <SelectItem value="En cours">En cours</SelectItem>
                          <SelectItem value="Résolu">Résolu</SelectItem>
                          <SelectItem value="Fermé">Fermé</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">
                      {formatDateTime(ticket.createdDate)}
                    </TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setSelectedTicket(ticket)}
                          >
                            Voir
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh]">
                          <DialogHeader>
                            <DialogTitle>
                              Ticket {ticket.id} - {ticket.subject}
                            </DialogTitle>
                            <DialogDescription>
                              Conversation complète avec l'utilisateur et outils de gestion du ticket de support.
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                            <div>
                              <label className="text-sm font-medium text-gray-700">Utilisateur</label>
                              <p className="text-sm">{ticket.userName} ({ticket.userEmail})</p>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-gray-700">Catégorie</label>
                              <p className="text-sm">{ticket.category}</p>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-gray-700">Priorité</label>
                              <Badge className={getPriorityBadgeColor(ticket.priority)}>
                                {ticket.priority}
                              </Badge>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-gray-700">Statut</label>
                              <Badge className={getStatusBadgeColor(ticket.status)}>
                                {ticket.status}
                              </Badge>
                            </div>
                          </div>

                          <ScrollArea className="h-96 border rounded-lg p-4">
                            <div className="space-y-4">
                              {ticket.responses.map((response) => (
                                <div 
                                  key={response.id} 
                                  className={`p-3 rounded-lg ${
                                    response.authorType === 'support' 
                                      ? 'bg-blue-50 ml-4' 
                                      : 'bg-gray-50 mr-4'
                                  }`}
                                >
                                  <div className="flex justify-between items-center mb-2">
                                    <span className="font-medium text-sm">
                                      {response.author}
                                    </span>
                                    <span className="text-xs text-gray-500">
                                      {formatDateTime(response.timestamp)}
                                    </span>
                                  </div>
                                  <p className="text-sm">{response.message}</p>
                                </div>
                              ))}
                            </div>
                          </ScrollArea>

                          <div className="space-y-3">
                            <Textarea
                              placeholder="Tapez votre réponse..."
                              value={newResponse}
                              onChange={(e) => setNewResponse(e.target.value)}
                              rows={3}
                            />
                            <div className="flex gap-2">
                              <Button onClick={handleAddResponse}>
                                Envoyer Réponse
                              </Button>
                              <Button 
                                variant="outline"
                                onClick={() => handleStatusChange(ticket.id, 'Résolu')}
                              >
                                Marquer comme Résolu
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}