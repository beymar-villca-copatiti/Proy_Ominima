import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Euro, TrendingUp, Users, AlertCircle, CheckCircle, XCircle, Eye, Edit, RefreshCw, Download, Plus } from "lucide-react";

interface Subscription {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  plan: "3_months" | "6_months" | "12_months" | "vip";
  status: "active" | "expired" | "cancelled" | "pending";
  startDate: string;
  endDate: string;
  amount: number;
  paymentMethod: string;
  nextBilling?: string;
  isAutoRenew: boolean;
}

interface PricingPlan {
  id: "3_months" | "6_months" | "12_months" | "vip";
  name: string;
  duration: string;
  price: number;
  features: string[];
  isPopular?: boolean;
}

const mockSubscriptions: Subscription[] = [
  {
    id: "sub_001",
    userId: "usr_001",
    userName: "Marie Dubois",
    userEmail: "marie.dubois@email.com",
    plan: "12_months",
    status: "active",
    startDate: "2024-01-15",
    endDate: "2025-01-15",
    amount: 2500,
    paymentMethod: "Carte de crédit",
    nextBilling: "2025-01-15",
    isAutoRenew: true
  },
  {
    id: "sub_002",
    userId: "usr_002",
    userName: "Jean Martin",
    userEmail: "jean.martin@email.com",
    plan: "vip",
    status: "active",
    startDate: "2024-06-01",
    endDate: "2025-06-01",
    amount: 4800,
    paymentMethod: "Virement bancaire",
    nextBilling: "2025-06-01",
    isAutoRenew: true
  },
  {
    id: "sub_003",
    userId: "usr_003",
    userName: "Sophie Lambert",
    userEmail: "sophie.lambert@email.com",
    plan: "6_months",
    status: "expired",
    startDate: "2024-01-01",
    endDate: "2024-07-01",
    amount: 2000,
    paymentMethod: "PayPal",
    isAutoRenew: false
  },
  {
    id: "sub_004",
    userId: "usr_004",
    userName: "Pierre Moreau",
    userEmail: "pierre.moreau@email.com",
    plan: "3_months",
    status: "active",
    startDate: "2024-10-01",
    endDate: "2025-01-01",
    amount: 1500,
    paymentMethod: "Carte de crédit",
    nextBilling: "2025-01-01",
    isAutoRenew: true
  }
];

const pricingPlans: PricingPlan[] = [
  {
    id: "3_months",
    name: "Plan 3 Mois",
    duration: "3 mois",
    price: 1500,
    features: ["Accès complet à la plateforme", "Support standard", "Mises à jour incluses"]
  },
  {
    id: "6_months",
    name: "Plan 6 Mois",
    duration: "6 mois",
    price: 2000,
    features: ["Accès complet à la plateforme", "Support prioritaire", "Mises à jour incluses", "Économie de 17%"],
    isPopular: true
  },
  {
    id: "12_months",
    name: "Plan 12 Mois",
    duration: "12 mois",
    price: 2500,
    features: ["Accès complet à la plateforme", "Support prioritaire", "Mises à jour incluses", "Économie de 38%"]
  },
  {
    id: "vip",
    name: "Plan VIP",
    duration: "12 mois",
    price: 4800,
    features: ["Accès complet à la plateforme", "Coach personnel 24/7", "Support VIP", "Mises à jour incluses", "Fonctionnalités exclusives"]
  }
];

export function SubscriptionManagementPage() {
  const [selectedSubscription, setSelectedSubscription] = useState<Subscription | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterPlan, setFilterPlan] = useState<string>("all");

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { variant: "default" as const, label: "Actif", icon: CheckCircle },
      expired: { variant: "secondary" as const, label: "Expiré", icon: XCircle },
      cancelled: { variant: "destructive" as const, label: "Annulé", icon: XCircle },
      pending: { variant: "outline" as const, label: "En attente", icon: AlertCircle }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="w-3 h-3" />
        {config.label}
      </Badge>
    );
  };

  const getPlanName = (planId: string) => {
    return pricingPlans.find(p => p.id === planId)?.name || planId;
  };

  const filteredSubscriptions = mockSubscriptions.filter(sub => {
    const statusMatch = filterStatus === "all" || sub.status === filterStatus;
    const planMatch = filterPlan === "all" || sub.plan === filterPlan;
    return statusMatch && planMatch;
  });

  const totalActiveSubscriptions = mockSubscriptions.filter(s => s.status === "active").length;
  const totalMonthlyRevenue = mockSubscriptions
    .filter(s => s.status === "active")
    .reduce((sum, s) => sum + (s.amount / (s.plan === "vip" ? 12 : parseInt(s.plan.split("_")[0]))), 0);
  const totalAnnualRevenue = mockSubscriptions
    .filter(s => s.status === "active")
    .reduce((sum, s) => sum + s.amount, 0);

  return (
    <div className="flex-1 bg-white">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="box-border content-stretch flex flex-row gap-6 items-start justify-between p-0 pt-8 px-8 relative shrink-0 w-full">
          <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
            <div className="font-['Inter',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[30px] text-[#101828] text-left w-full">
              <p className="block leading-[36px] whitespace-pre">Gestion des Abonnements</p>
            </div>
            <div className="font-['Inter',_sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[16px] text-[#475467] text-left w-full">
              <p className="block leading-[24px] whitespace-pre">Gérez les abonnements, plans tarifaires et revenus</p>
            </div>
          </div>
          <Button className="bg-[#7C3AED] text-white hover:bg-[#6D28D9] px-4 py-2 rounded-lg font-medium">
            <Plus className="w-4 h-4 mr-2" />
            Nouveau Plan
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="px-8 pt-6">
          <div className="grid grid-cols-4 gap-6">
            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Abonnements Actifs</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{totalActiveSubscriptions}</p>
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
                    <p className="text-sm font-medium text-gray-600">Revenus Mensuels</p>
                    <p className="text-2xl font-bold text-green-600 mt-1">€{Math.round(totalMonthlyRevenue).toLocaleString()}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-full">
                    <Euro className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Revenus Annuels</p>
                    <p className="text-2xl font-bold text-purple-600 mt-1">€{totalAnnualRevenue.toLocaleString()}</p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-full">
                    <TrendingUp className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Taux de Renouvellement</p>
                    <p className="text-2xl font-bold text-orange-600 mt-1">87%</p>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-full">
                    <RefreshCw className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 px-8 py-6 overflow-y-auto">
          <Tabs defaultValue="reports" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-auto">
              <TabsTrigger value="reports" className="text-xs md:text-sm">Rapports</TabsTrigger>
              <TabsTrigger value="subscriptions" className="text-xs md:text-sm">Abonnements</TabsTrigger>
              <TabsTrigger value="plans" className="text-xs md:text-sm">Plans</TabsTrigger>
            </TabsList>

            <TabsContent value="reports" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-lg md:text-xl">Rapports Financiers</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                      <div className="p-3 md:p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-medium text-sm md:text-base">Revenus ce mois</h4>
                        <p className="text-lg md:text-2xl font-bold text-green-600">€{Math.round(totalMonthlyRevenue).toLocaleString()}</p>
                      </div>
                      <div className="p-3 md:p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-medium text-sm md:text-base">Nouveaux abonnements</h4>
                        <p className="text-lg md:text-2xl font-bold text-blue-600">12</p>
                      </div>
                      <div className="p-3 md:p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-medium text-sm md:text-base">Taux de désabonnement</h4>
                        <p className="text-lg md:text-2xl font-bold text-red-600">2.3%</p>
                      </div>
                      <div className="p-3 md:p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-medium text-sm md:text-base">Valeur moyenne</h4>
                        <p className="text-lg md:text-2xl font-bold text-purple-600">€2,200</p>
                      </div>
                    </div>
                    <Button className="w-full text-sm md:text-base">
                      <Download className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                      Télécharger le rapport mensuel
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-lg md:text-xl">Répartition par Plan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 md:space-y-4">
                      {pricingPlans.map((plan) => {
                        const count = mockSubscriptions.filter(s => s.plan === plan.id && s.status === "active").length;
                        const percentage = totalActiveSubscriptions > 0 ? (count / totalActiveSubscriptions) * 100 : 0;
                        
                        return (
                          <div key={plan.id} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-xs md:text-sm font-medium">{plan.name}</span>
                              <span className="text-xs md:text-sm text-gray-500">{count} abonnés ({percentage.toFixed(1)}%)</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <Button variant="outline" className="w-full mt-4 text-sm md:text-base">
                      <Download className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                      Exporter les données
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="subscriptions" className="space-y-4">
              <Card className="border border-gray-200">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <CardTitle className="text-lg md:text-xl">Gestion des Abonnements</CardTitle>
                    <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                      <Select value={filterStatus} onValueChange={setFilterStatus}>
                        <SelectTrigger className="w-full sm:w-40">
                          <SelectValue placeholder="Statut" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Tous les statuts</SelectItem>
                          <SelectItem value="active">Actif</SelectItem>
                          <SelectItem value="expired">Expiré</SelectItem>
                          <SelectItem value="cancelled">Annulé</SelectItem>
                          <SelectItem value="pending">En attente</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={filterPlan} onValueChange={setFilterPlan}>
                        <SelectTrigger className="w-full sm:w-40">
                          <SelectValue placeholder="Plan" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Tous les plans</SelectItem>
                          <SelectItem value="3_months">3 Mois</SelectItem>
                          <SelectItem value="6_months">6 Mois</SelectItem>
                          <SelectItem value="12_months">12 Mois</SelectItem>
                          <SelectItem value="vip">VIP</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="w-full">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Utilisateur</TableHead>
                          <TableHead>Plan</TableHead>
                          <TableHead>Statut</TableHead>
                          <TableHead className="hidden lg:table-cell">Date de début</TableHead>
                          <TableHead className="hidden lg:table-cell">Date de fin</TableHead>
                          <TableHead>Montant</TableHead>
                          <TableHead className="hidden xl:table-cell">Renouvellement</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredSubscriptions.map((subscription) => (
                          <TableRow key={subscription.id}>
                            <TableCell>
                              <div>
                                <div className="font-medium">{subscription.userName}</div>
                                <div className="text-sm text-gray-500">{subscription.userEmail}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">{getPlanName(subscription.plan)}</Badge>
                            </TableCell>
                            <TableCell>{getStatusBadge(subscription.status)}</TableCell>
                            <TableCell className="hidden lg:table-cell">{new Date(subscription.startDate).toLocaleDateString()}</TableCell>
                            <TableCell className="hidden lg:table-cell">{new Date(subscription.endDate).toLocaleDateString()}</TableCell>
                            <TableCell>€{subscription.amount.toLocaleString()}</TableCell>
                            <TableCell className="hidden xl:table-cell">
                              <Badge variant={subscription.isAutoRenew ? "default" : "secondary"}>
                                {subscription.isAutoRenew ? "Automatique" : "Manuel"}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setSelectedSubscription(subscription)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="plans" className="space-y-4">
              <Card className="border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg md:text-xl">Gestion des Plans Tarifaires</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {pricingPlans.map((plan) => (
                      <Card key={plan.id} className={`relative ${plan.isPopular ? 'border-blue-500 shadow-lg' : ''}`}>
                        {plan.isPopular && (
                          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                            <Badge className="bg-blue-500 text-white text-xs">Populaire</Badge>
                          </div>
                        )}
                        <CardHeader className="text-center pb-4">
                          <CardTitle className="text-base md:text-lg">{plan.name}</CardTitle>
                          <div className="text-2xl md:text-3xl font-bold text-blue-600">€{plan.price.toLocaleString()}</div>
                          <p className="text-xs md:text-sm text-gray-500">{plan.duration}</p>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <ul className="space-y-1 md:space-y-2 mb-4">
                            {plan.features.map((feature, index) => (
                              <li key={index} className="flex items-start text-xs md:text-sm">
                                <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                <span className="leading-tight">{feature}</span>
                              </li>
                            ))}
                          </ul>
                          <Button variant="outline" className="w-full text-xs md:text-sm">
                            <Edit className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                            Modifier
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}