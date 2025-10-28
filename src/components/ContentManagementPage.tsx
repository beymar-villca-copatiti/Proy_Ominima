import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Progress } from "./ui/progress";
import { 
  Video, 
  Eye, 
  Edit, 
  Trash2, 
  Clock, 
  Play, 
  Search,
  Tag,
  FolderOpen,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus
} from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface ContentItem {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  duration: number;
  uploadDate: string;
  publishDate?: string;
  status: "draft" | "scheduled" | "published" | "reviewing" | "rejected";
  views: number;
  rating: number;
  thumbnail: string;
  exerciseUrl: string;
  difficulty: "Débutant" | "Intermédiaire" | "Avancé";
  points: number;
}

interface Category {
  id: string;
  name: string;
  description: string;
  contentCount: number;
  color: string;
}

const mockCategories: Category[] = [
  {
    id: "cardio",
    name: "Cardio",
    description: "Course, vélo, natation, HIIT",
    contentCount: 45,
    color: "#3B82F6"
  },
  {
    id: "musculation",
    name: "Musculation",
    description: "Poids libres, machines, bodyweight",
    contentCount: 32,
    color: "#10B981"
  },
  {
    id: "yoga",
    name: "Yoga & Stretching",
    description: "Yoga, pilates, étirements, relaxation",
    contentCount: 28,
    color: "#8B5CF6"
  },
  {
    id: "functional",
    name: "Fitness Fonctionnel",
    description: "CrossFit, TRX, exercices fonctionnels",
    contentCount: 19,
    color: "#F59E0B"
  },
  {
    id: "rehabilitation",
    name: "Rééducation",
    description: "Physiothérapie, récupération, mobilité",
    contentCount: 23,
    color: "#EF4444"
  }
];

const mockContent: ContentItem[] = [
  {
    id: "exercise_001",
    title: "Squats Bulgares",
    description: "Exercice unilatéral pour renforcer les quadriceps et les fessiers",
    category: "musculation",
    tags: ["Quadriceps", "Fessiers", "Unilateral", "Force"],
    duration: 15,
    uploadDate: "2024-01-15",
    publishDate: "2024-01-20",
    status: "published",
    views: 2547,
    rating: 4.8,
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=225&fit=crop",
    exerciseUrl: "/exercises/squats-bulgares.mp4",
    difficulty: "Intermédiaire",
    points: 50
  },
  {
    id: "exercise_002",
    title: "Burpees HIIT",
    description: "Série intense de burpees pour améliorer l'endurance cardiovasculaire",
    category: "cardio",
    tags: ["HIIT", "Cardio", "Endurance", "Full-body"],
    duration: 20,
    uploadDate: "2024-01-12",
    publishDate: "2024-01-25",
    status: "scheduled",
    views: 0,
    rating: 0,
    thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=225&fit=crop",
    exerciseUrl: "/exercises/burpees-hiit.mp4",
    difficulty: "Avancé",
    points: 75
  },
  {
    id: "exercise_003",
    title: "Yoga Débutant - Salutation au Soleil",
    description: "Séquence de base pour débuter le yoga en douceur",
    category: "yoga",
    tags: ["Yoga", "Débutant", "Flexibilité", "Relaxation"],
    duration: 30,
    uploadDate: "2024-01-10",
    status: "reviewing",
    views: 0,
    rating: 0,
    thumbnail: "https://images.unsplash.com/photo-1506629905607-c54b1b89027e?w=400&h=225&fit=crop",
    exerciseUrl: "/exercises/yoga-sun-salutation.mp4",
    difficulty: "Débutant",
    points: 25
  }
];

export function ContentManagementPage() {
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      draft: { variant: "secondary" as const, label: "Brouillon", icon: Edit },
      scheduled: { variant: "outline" as const, label: "Programmé", icon: Clock },
      published: { variant: "default" as const, label: "Publié", icon: CheckCircle },
      reviewing: { variant: "destructive" as const, label: "En révision", icon: AlertCircle },
      rejected: { variant: "destructive" as const, label: "Rejeté", icon: XCircle }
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

  const getCategoryName = (categoryId: string) => {
    return mockCategories.find(c => c.id === categoryId)?.name || categoryId;
  };

  const getCategoryColor = (categoryId: string) => {
    return mockCategories.find(c => c.id === categoryId)?.color || "#6B7280";
  };

  const filteredContent = mockContent.filter(content => {
    const categoryMatch = filterCategory === "all" || content.category === filterCategory;
    const statusMatch = filterStatus === "all" || content.status === filterStatus;
    const searchMatch = searchTerm === "" || 
      content.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      content.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      content.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return categoryMatch && statusMatch && searchMatch;
  });

  const totalContent = mockContent.length;
  const publishedContent = mockContent.filter(c => c.status === "published").length;
  const totalViews = mockContent.reduce((sum, c) => sum + c.views, 0);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const handleViewDetails = (content: ContentItem) => {
    setSelectedContent(content);
    setIsDetailDialogOpen(true);
    setIsVideoPlaying(false);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Débutant':
        return '#10B981'; // green
      case 'Intermédiaire':
        return '#F59E0B'; // yellow
      case 'Avancé':
        return '#EF4444'; // red
      default:
        return '#6B7280'; // gray
    }
  };

  return (
    <div className="flex-1 bg-white">
      <div className="h-full flex flex-col">
        {/* Dialog pour les détails */}
        <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
          <DialogContent className="w-[95vw] max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-lg flex items-center gap-2">
                <Video className="w-5 h-5 text-blue-600" />
                Détails de l'exercice
              </DialogTitle>
              <DialogDescription>
                Informations complètes sur l'exercice sélectionné
              </DialogDescription>
            </DialogHeader>

            {selectedContent && (
              <div className="space-y-6">
                {/* Video Preview Section */}
                <div className="relative">
                  <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={selectedContent.thumbnail}
                      alt={selectedContent.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <Button 
                        onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                        className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-16 h-16"
                      >
                        <Play className="w-6 h-6 ml-1" />
                      </Button>
                    </div>
                    {isVideoPlaying && (
                      <div className="absolute inset-0 bg-black flex items-center justify-center">
                        <p className="text-white text-center">
                          Lecture vidéo simulée:<br />
                          <span className="text-sm">{selectedContent.exerciseUrl}</span>
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Exercise Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">Titre</label>
                    <p className="text-base font-medium">{selectedContent.title}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">Catégorie</label>
                    <Badge 
                      variant="outline" 
                      style={{ backgroundColor: `${getCategoryColor(selectedContent.category)}20`, borderColor: getCategoryColor(selectedContent.category) }}
                    >
                      {getCategoryName(selectedContent.category)}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">Statut</label>
                    <div>{getStatusBadge(selectedContent.status)}</div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">Difficulté</label>
                    <Badge 
                      variant="outline"
                      style={{ backgroundColor: `${getDifficultyColor(selectedContent.difficulty)}20`, borderColor: getDifficultyColor(selectedContent.difficulty) }}
                    >
                      {selectedContent.difficulty}
                    </Badge>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500">Description</label>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedContent.description}</p>
                </div>

                {/* Tags */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500">Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedContent.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDetailDialogOpen(false)}>
                Fermer
              </Button>
              <Button variant="outline">
                <Edit className="w-4 h-4 mr-2" />
                Modifier
              </Button>
              <Button>
                <Play className="w-4 h-4 mr-2" />
                Lire Vidéo
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Header */}
        <div className="box-border content-stretch flex flex-row gap-6 items-start justify-between p-0 pt-8 px-8 relative shrink-0 w-full">
          <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
            <div className="font-['Inter',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[30px] text-[#101828] text-left w-full">
              <p className="block leading-[36px] whitespace-pre">Gestion de Contenu</p>
            </div>
            <div className="font-['Inter',_sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[16px] text-[#475467] text-left w-full">
              <p className="block leading-[24px] whitespace-pre">Gérez les exercices de fitness par catégories et niveaux</p>
            </div>
          </div>
          <Button className="bg-[#7C3AED] text-white hover:bg-[#6D28D9] px-4 py-2 rounded-lg font-medium">
            <Plus className="w-4 h-4 mr-2" />
            Nouvel Exercice
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="px-8 pt-6">
          <div className="grid grid-cols-4 gap-6">
            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Contenu</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{totalContent}</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-full">
                    <Video className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Contenu Publié</p>
                    <p className="text-2xl font-bold text-green-600 mt-1">{publishedContent}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-full">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Vues Totales</p>
                    <p className="text-2xl font-bold text-purple-600 mt-1">{totalViews.toLocaleString()}</p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-full">
                    <Eye className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Catégories</p>
                    <p className="text-2xl font-bold text-orange-600 mt-1">{mockCategories.length}</p>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-full">
                    <FolderOpen className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Filters */}
        <div className="px-8 pt-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Rechercher par titre, description ou tag..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-10"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-40 h-10">
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les catégories</SelectItem>
                {mockCategories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40 h-10">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="published">Publié</SelectItem>
                <SelectItem value="draft">Brouillon</SelectItem>
                <SelectItem value="reviewing">En révision</SelectItem>
                <SelectItem value="scheduled">Programmé</SelectItem>
                <SelectItem value="rejected">Rejeté</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Content Grid */}
        <div className="flex-1 px-8 py-6 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContent.map((content) => (
              <Card key={content.id} className="border border-gray-200 hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-6">
                  {/* Content Thumbnail */}
                  <div className="relative mb-4">
                    <img
                      src={content.thumbnail}
                      alt={content.title}
                      className="w-full h-32 object-cover rounded"
                    />
                    <div className="absolute top-2 right-2">
                      {getStatusBadge(content.status)}
                    </div>
                  </div>

                  {/* Content Info */}
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-[16px] truncate">{content.title}</h3>
                      <p className="text-sm text-gray-500 line-clamp-2 mt-1">{content.description}</p>
                    </div>

                    {/* Category and Difficulty */}
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant="outline" 
                        style={{ backgroundColor: `${getCategoryColor(content.category)}20`, borderColor: getCategoryColor(content.category) }}
                      >
                        {getCategoryName(content.category)}
                      </Badge>
                      <Badge 
                        variant="outline"
                        style={{ backgroundColor: `${getDifficultyColor(content.difficulty)}20`, borderColor: getDifficultyColor(content.difficulty) }}
                      >
                        {content.difficulty}
                      </Badge>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {content.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                      {content.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{content.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-4 p-3 bg-gray-50 rounded-lg">
                      <div className="text-center">
                        <p className="text-lg font-bold text-gray-900">{formatDuration(content.duration)}</p>
                        <p className="text-xs text-gray-600">Durée</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-blue-600">{content.views.toLocaleString()}</p>
                        <p className="text-xs text-gray-600">Vues</p>
                      </div>
                    </div>

                    {/* Upload Date */}
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>Créé: {format(new Date(content.uploadDate), "dd/MM/yyyy", { locale: fr })}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2 border-t border-gray-100">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewDetails(content)}
                        className="flex-1 text-xs px-2 py-1 h-8"
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Voir
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 text-xs px-2 py-1 h-8"
                      >
                        <Edit className="w-3 h-3 mr-1" />
                        Modifier
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 text-xs px-2 py-1 h-8"
                      >
                        <Play className="w-3 h-3 mr-1" />
                        Lire
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredContent.length === 0 && (
            <div className="text-center py-12">
              <Video className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun contenu trouvé</h3>
              <p className="text-gray-500">Essayez de modifier vos filtres de recherche</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}