import { useGenderDistribution } from '../hooks/useGenderDistribution';
import { useAgeDistribution } from '../hooks/useAgeDistribution';
import { useUpcomingCalls } from '../hooks/useUpcomingCalls';
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { 
  Pagination, 
  PaginationContent, 
  PaginationEllipsis, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "./ui/pagination";
import { 
  Users, 
  TrendingUp, 
  CheckCircle, 
  Clock,
  UserPlus,
  Calendar,
  BarChart3,
  Plus,
  Phone,
  Minus,
  ArrowUp,
  Edit,
  Trash2,
  X
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { useState } from "react";
import { useDashboardStats } from "../hooks/useDashboardStats";
import { useSubscriptionBreakdown } from "../hooks/useSubscriptionBreakdown";
import { useSubscriptionTrend } from "../hooks/useSubscriptionTrend";


const SubscriptionTrendIndicator = () => {
  const { trend, loading } = useSubscriptionTrend();
  
  if (loading) return <div className="text-xs text-gray-500">Chargement...</div>;
  
  if (!trend) return null;
  
  const isPositive = trend.percentChange > 0;
  const color = isPositive ? 'text-green-600' : 'text-red-600';
  const icon = isPositive ? <ArrowUp className="w-3 h-3" /> : <Minus className="w-3 h-3" />;
  
  return (
    <div className={`text-xs flex items-center gap-1 ${color}`}>
      {icon}
      <span>
        {Math.abs(trend.percentChange)}% {isPositive ? 'plus' : 'moins'} d'abonnés que le mois dernier
      </span>
    </div>
  );
};

interface TableauDeBordPageProps {
  onNavigate?: (view: string) => void;
}

interface Task {
  id: string;
  urgence: "Urgent" | "Moyen" | "Faible";
  urgenceColor: string;
  client: string;
  dateEcheance: string;
  etat: "En cours" | "En retard" | "Terminé" | "À faire";
  etatColor: string;
  objectif: string;
}

export function TableauDeBordPage({ onNavigate }: TableauDeBordPageProps) {
  const { genderData, error } = useGenderDistribution();
  const { ageGroupData } = useAgeDistribution();
  const { upcomingCalls } = useUpcomingCalls();
  const { stats, loading: statsLoading } = useDashboardStats();
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      urgence: "Urgent",
      urgenceColor: "bg-red-500",
      client: "Marie Dubois",
      dateEcheance: "24/08/25",
      etat: "En cours",
      etatColor: "bg-blue-500",
      objectif: "Perte de poids 5kg"
    },
    {
      id: "2",
      urgence: "Moyen", 
      urgenceColor: "bg-yellow-500",
      client: "Jean Martin",
      dateEcheance: "25/08/25", 
      etat: "En retard",
      etatColor: "bg-orange-500",
      objectif: "Programme musculation"
    },
    {
      id: "3",
      urgence: "Faible",
      urgenceColor: "bg-green-500",
      client: "Sophie Laurent",
      dateEcheance: "26/08/25",
      etat: "Terminé", 
      etatColor: "bg-gray-500",
      objectif: "Suivi nutritionnel"
    }
  ]);

  const [isTaskDialogOpen, setIsTaskDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [taskForm, setTaskForm] = useState({
    urgence: "Moyen" as Task["urgence"],
    client: "",
    dateEcheance: "",
    etat: "À faire" as Task["etat"],
    objectif: ""
  });

  // Pagination calculations
  const totalPages = Math.ceil(tasks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTasks = tasks.slice(startIndex, endIndex);

  // Suscription breakdown
  // --------------------------------------------------
  // Usamos el hook `useSubscriptionBreakdown` para obtener el desglose de
  // usuarios con suscripción activa. El servicio intenta primero la RPC
  // `get_subscription_breakdown` y si no existe (o falla) hace un fallback
  // consultando la vista `users_with_subscription` y agregando por
  // (duration_months, is_vip) en el cliente. Esto permite que la UI muestre
  // cifras válidas aún en entornos donde la migración/RPC no se haya
  // desplegado.
  //
  // clientsBySubscription: mapea las duraciones que usamos en el diseño
  // (3, 6, 12 meses) y el caso VIP (12 meses con is_vip = true).
  // Mientras `breakdownLoading` es true mostramos '...' para indicar carga.
  const { breakdown: subscriptionBreakdown, loading: breakdownLoading } = useSubscriptionBreakdown();

  const getBreakdownCount = (months: number | null, isVip: boolean) => {
    const row = subscriptionBreakdown.find((r) => r.duration_months === (months ?? 0) && r.is_vip === isVip);
    return row ? row.active_count : 0;
  };

  const clientsBySubscription = [
    { type: "Clients 3 mois", count: breakdownLoading ? '...' : getBreakdownCount(3, false) },
    { type: "Clients 6 mois", count: breakdownLoading ? '...' : getBreakdownCount(6, false) },
    { type: "Clients 12 mois", count: breakdownLoading ? '...' : getBreakdownCount(12, false) },
    { type: "Clients VIP", count: breakdownLoading ? '...' : getBreakdownCount(12, true) }
  ];

  

  const getEtatColor = (etat: Task["etat"]) => {
    switch (etat) {
      case "En cours": return "bg-blue-500";
      case "En retard": return "bg-orange-500";
      case "Terminé": return "bg-gray-500";
      case "À faire": return "bg-purple-500";
      default: return "bg-gray-500";
    }
  };

  const getCallTypeColor = (callType: string) => {
    switch (callType) {
      case "CALL NOUVEAU CLIENT": return "bg-green-500";
      case "CALL BILAN MENSUEL": return "bg-blue-500";
      case "CALL STAFF": return "bg-purple-500";
      case "CALL URGENCE": return "bg-red-500";
      case "CALL SUIVI": return "bg-yellow-500";
      default: return "bg-gray-500";
    }
  };

  const getUrgenceColor = (urgence: Task["urgence"]) => {
    switch (urgence) {
      case "Urgent": return "bg-red-500";
      case "Moyen": return "bg-yellow-500";
      case "Faible": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  const handleTaskFormChange = (field: string, value: string) => {
    setTaskForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const openTaskDialog = (task?: Task) => {
    if (task) {
      setEditingTask(task);
      setTaskForm({
        urgence: task.urgence,
        client: task.client,
        dateEcheance: task.dateEcheance,
        etat: task.etat,
        objectif: task.objectif
      });
    } else {
      setEditingTask(null);
      setTaskForm({
        urgence: "Moyen",
        client: "",
        dateEcheance: "",
        etat: "À faire",
        objectif: ""
      });
    }
    setIsTaskDialogOpen(true);
  };

  const closeTaskDialog = () => {
    setIsTaskDialogOpen(false);
    setEditingTask(null);
    setTaskForm({
      urgence: "Moyen",
      client: "",
      dateEcheance: "",
      etat: "À faire",
      objectif: ""
    });
  };

  const handleSaveTask = () => {
    if (!taskForm.client || !taskForm.dateEcheance || !taskForm.objectif) {
      return;
    }

    const newTask: Task = {
      id: editingTask ? editingTask.id : Date.now().toString(),
      urgence: taskForm.urgence,
      urgenceColor: getUrgenceColor(taskForm.urgence),
      client: taskForm.client,
      dateEcheance: taskForm.dateEcheance,
      etat: taskForm.etat,
      etatColor: getEtatColor(taskForm.etat),
      objectif: taskForm.objectif
    };

    if (editingTask) {
      setTasks(prev => prev.map(task => 
        task.id === editingTask.id ? newTask : task
      ));
    } else {
      setTasks(prev => [...prev, newTask]);
    }

    closeTaskDialog();
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const handleCompleteTask = (taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, etat: "Terminé" as Task["etat"], etatColor: getEtatColor("Terminé") }
        : task
    ));
  };

  return (
    <div className="flex-1 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-semibold text-gray-900">Tableau de Bord Coach</h1>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 px-3 py-1">
                  Coach
                </Badge>
              </div>
              <p className="text-gray-600">Vue d'ensemble de votre activité</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Top Section - Client Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Total Clients Actifs */}
          <Card className="border border-gray-200 bg-white hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-600">Total Clients</span>
                    <Badge className="bg-green-100 text-green-800 text-xs px-2 py-0.5">
                      ACTIFS
                    </Badge>
                  </div>
                  <div className="text-3xl font-semibold text-gray-900">
                    {statsLoading ? '...' : stats?.totalActiveClients || 0}
                  </div>
                </div>
                <div className="bg-blue-50 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-500" />
                  {statsLoading ? '...' : `${stats?.growthPercentage || 0}% ce mois`}
                </div>
                <SubscriptionTrendIndicator />
              </div>
            </CardContent>
          </Card>

          {/* Subscription Breakdown */}
          <Card className="border border-gray-200 bg-white hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-sm text-gray-600 mb-1">Répartition par abonnement</h3>
                  <div className="text-xs text-gray-500">Clients actifs</div>
                </div>
                <div className="bg-indigo-50 p-2 rounded-lg">
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                </div>
              </div>
              
              <div className="space-y-3">
                {clientsBySubscription.map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">{item.type}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-semibold text-gray-900">{item.count}</span>
                      <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Total Clients All Time */}
          <Card className="border border-gray-200 bg-white hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-600">Total Clients</span>
                    <Badge className="bg-purple-100 text-purple-800 text-xs px-2 py-0.5">
                      ALL TIME
                    </Badge>
                  </div>
                  <div className="text-3xl font-semibold text-gray-900">
                    {statsLoading ? '...' : stats?.totalClientsAllTime || 0}
                  </div>
                </div>
                <div className="bg-purple-50 p-2 rounded-lg">
                  <BarChart3 className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <div className="text-xs text-gray-500 flex items-center gap-1">
                <BarChart3 className="w-3 h-3 text-purple-500" />
                Croissance continue
              </div>
            </CardContent>
          </Card>

          {/* Gender Distribution */}
          <Card className="border border-gray-200 bg-white hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-sm text-gray-600 mb-1">Répartition par genre</h3>
                  <div className="text-xs text-gray-500">Distribution H/F</div>
                </div>
                <div className="bg-pink-50 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-pink-600" />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="w-full h-20 flex justify-center">
                  <ResponsiveContainer width={80} height={80}>
                    <PieChart>
                      <Pie
                        data={genderData}
                        cx="50%"
                        cy="50%"
                        innerRadius={15}
                        outerRadius={35}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {genderData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="space-y-2">
                  {genderData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full`} style={{ backgroundColor: item.color }}></div>
                        <span className="text-sm text-gray-700">{item.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Age Groups Distribution */}
          
          <Card className="border border-gray-200 bg-white hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-sm text-gray-600 mb-1">Répartition par âge</h3>
                  <div className="text-xs text-gray-500">Tranches d'âge</div>
                </div>
                <div className="bg-orange-50 p-2 rounded-lg">
                  <BarChart3 className="w-5 h-5 text-orange-600" />
                </div>
              </div>
              
              <div className="h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ageGroupData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="2 2" stroke="#f3f4f6" />
                    <XAxis 
                      dataKey="age" 
                      tick={{ fontSize: 10, fill: '#6b7280' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis 
                      tick={{ fontSize: 9, fill: '#6b7280' }}
                      axisLine={false}
                      tickLine={false}
                      width={20}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    <Bar 
                      dataKey="count" 
                      fill="#F97316"
                      radius={[2, 2, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Middle Section - Tasks and Calls */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Tasks Table - Takes 2 columns */}
          <div className="xl:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold text-gray-900">Tâches à réaliser</h2>
                <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200 px-2 py-1">
                  {tasks.length} tâches
                </Badge>
              </div>
              <Button 
                onClick={() => openTaskDialog()}
                className="bg-black text-white hover:bg-gray-800"
              >
                <Plus className="w-4 h-4 mr-2" />
                Ajouter Tâche
              </Button>
            </div>
            
            <Card className="border-0 shadow-sm bg-white">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="text-left p-6 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Niveau Urgence
                        </th>
                        <th className="text-left p-6 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Client
                        </th>
                        <th className="text-left p-6 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Date Échéance
                        </th>
                        <th className="text-left p-6 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          État
                        </th>
                        <th className="text-left p-6 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Objectif
                        </th>
                        <th className="text-center p-6 text-xs font-semibold text-gray-700 uppercase tracking-wider w-32">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                      {paginatedTasks.map((task) => (
                        <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                          <td className="p-6">
                            <Badge className={`${task.urgenceColor} text-white text-xs px-3 py-1 font-medium border-0`}>
                              {task.urgence}
                            </Badge>
                          </td>
                          <td className="p-6 font-medium text-gray-900">{task.client}</td>
                          <td className="p-6 text-gray-700">{task.dateEcheance}</td>
                          <td className="p-6">
                            <Badge className={`${task.etatColor} text-white text-xs px-3 py-1 font-medium border-0`}>
                              {task.etat}
                            </Badge>
                          </td>
                          <td className="p-6 text-gray-700">{task.objectif}</td>
                          <td className="p-6">
                            <div className="flex items-center justify-center gap-2">
                              {task.etat !== "Terminé" && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleCompleteTask(task.id)}
                                  className="p-1.5 h-8 w-8 hover:bg-green-50 text-green-600"
                                  title="Marquer comme terminé"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => openTaskDialog(task)}
                                className="p-1.5 h-8 w-8 hover:bg-blue-50 text-blue-600"
                                title="Éditer"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteTask(task.id)}
                                className="p-1.5 h-8 w-8 hover:bg-red-50 text-red-600"
                                title="Supprimer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Calls à Venir - Takes 1 column */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Calls à Venir</h2>
            <div className="space-y-4">
              {upcomingCalls.map((call, index) => (
                <Card key={index} className="border-0 shadow-sm bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <Badge className="bg-orange-500 text-white text-xs px-3 py-1 border-0 font-medium">
                          {call.type}
                        </Badge>
                        <Phone className="w-4 h-4 text-gray-400" />
                      </div>
                      <div className="font-semibold text-gray-900">{call.client}</div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        {call.datetime}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section - Personal Statistics */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-8">Statistiques Personnelles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* Calls ce mois-ci */}
            <Card className="border-0 shadow-sm bg-white">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                      Calls ce mois-ci
                    </p>
                    <div className="text-3xl font-bold text-gray-900">32</div>
                    <div className="flex items-center gap-1 text-xs text-green-600">
                      <ArrowUp className="w-3 h-3" />
                      +12% vs semaine dernière
                    </div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <Phone className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Nouveaux clients */}
            <Card className="border-0 shadow-sm bg-white">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                      Nouveaux clients
                    </p>
                    <div className="text-3xl font-bold text-gray-900">
                      {statsLoading ? '...' : stats?.newClientsThisMonth || 0}
                    </div>
                    <div className="text-xs text-gray-500">ce mois-ci</div>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <UserPlus className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Résiliations */}
            <Card className="border-0 shadow-sm bg-white">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                      Résiliations
                    </p>
                    <div className="text-3xl font-bold text-gray-900">2</div>
                    <div className="text-xs text-gray-500">ce mois-ci</div>
                  </div>
                  <div className="bg-red-50 p-3 rounded-lg">
                    <Users className="w-5 h-5 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Task Dialog */}
      <Dialog open={isTaskDialogOpen} onOpenChange={closeTaskDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {editingTask ? (
                <>
                  <Edit className="w-5 h-5 text-blue-600" />
                  Modifier la Tâche
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5 text-green-600" />
                  Nouvelle Tâche
                </>
              )}
            </DialogTitle>
            <DialogDescription>
              {editingTask 
                ? "Modifiez les informations de la tâche ci-dessous."
                : "Remplissez les informations pour créer une nouvelle tâche."
              }
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="client">Client *</Label>
                <Input
                  id="client"
                  placeholder="Nom du client"
                  value={taskForm.client}
                  onChange={(e) => handleTaskFormChange("client", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateEcheance">Date d'Échéance *</Label>
                <Input
                  id="dateEcheance"
                  type="date"
                  value={taskForm.dateEcheance}
                  onChange={(e) => handleTaskFormChange("dateEcheance", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="urgence">Niveau d'Urgence</Label>
                <Select value={taskForm.urgence} onValueChange={(value: string) => handleTaskFormChange("urgence", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Urgent">🔴 Urgent</SelectItem>
                    <SelectItem value="Moyen">🟡 Moyen</SelectItem>
                    <SelectItem value="Faible">🟢 Faible</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="etat">État</Label>
                <Select value={taskForm.etat} onValueChange={(value: string) => handleTaskFormChange("etat", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="À faire">🟣 À faire</SelectItem>
                    <SelectItem value="En cours">🔵 En cours</SelectItem>
                    <SelectItem value="En retard">🟠 En retard</SelectItem>
                    <SelectItem value="Terminé">⚫ Terminé</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="objectif">Objectif/Description *</Label>
              <Textarea
                id="objectif"
                placeholder="Décrivez l'objectif ou la tâche à réaliser..."
                value={taskForm.objectif}
                onChange={(e) => handleTaskFormChange("objectif", e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={closeTaskDialog}>
              Annuler
            </Button>
            <Button 
              onClick={handleSaveTask}
              disabled={!taskForm.client || !taskForm.dateEcheance || !taskForm.objectif}
              className="bg-black text-white hover:bg-gray-800"
            >
              {editingTask ? "Modifier" : "Créer"} la Tâche
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-gray-600 w-auto inline-block">
            Affichage de {startIndex + 1} à {Math.min(endIndex, tasks.length)} sur {tasks.length} tâches
          </div>
          <Pagination className="justify-end">
              <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  size="default"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
              
              {/* First page */}
              {currentPage > 2 && (
                <PaginationItem>
                  <PaginationLink 
                    size="icon"
                    onClick={() => setCurrentPage(1)}
                    className="cursor-pointer"
                  >
                    1
                  </PaginationLink>
                </PaginationItem>
              )}
              
              {/* Ellipsis before current page */}
              {currentPage > 3 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}
              
              {/* Previous page */}
              {currentPage > 1 && (
                <PaginationItem>
                  <PaginationLink 
                    size="icon"
                    onClick={() => setCurrentPage(currentPage - 1)}
                    className="cursor-pointer"
                  >
                    {currentPage - 1}
                  </PaginationLink>
                </PaginationItem>
              )}
              
              {/* Current page */}
              <PaginationItem>
                <PaginationLink 
                  size="icon"
                  isActive={true}
                  className="cursor-default"
                >
                  {currentPage}
                </PaginationLink>
              </PaginationItem>
              
              {/* Next page */}
              {currentPage < totalPages && (
                <PaginationItem>
                  <PaginationLink 
                    size="icon"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    className="cursor-pointer"
                  >
                    {currentPage + 1}
                  </PaginationLink>
                </PaginationItem>
              )}
              
              {/* Ellipsis after current page */}
              {currentPage < totalPages - 2 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}
              
              {/* Last page */}
              {currentPage < totalPages - 1 && (
                <PaginationItem>
                  <PaginationLink 
                    size="icon"
                    onClick={() => setCurrentPage(totalPages)}
                    className="cursor-pointer"
                  >
                    {totalPages}
                  </PaginationLink>
                </PaginationItem>
              )}
              
              <PaginationItem>
                <PaginationNext 
                  size="default"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}