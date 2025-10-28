import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Play,
  Plus,
  Search,
  Filter,
  Clock,
  Users,
  Heart,
  HeartHandshake,
  Activity,
  Dumbbell,
  Zap,
  Edit,
  Trash2,
  Eye,
  Target,
  Sparkles,
  GraduationCap,
  ChefHat,
  Home,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { muscularGroupsService, MuscularGroup } from "../services/muscularGroupsService";
import { equipmentService, EquipmentCategory } from "../services/equipmentService";
import { contentsService, Content } from "../services/contentsService";
import { contentSubcategoriesService, ContentSubcategory } from "../services/contentSubcategoriesService";

interface Video {
  id: string;
  titre: string;
  description: string;
  typeContenu: "groupes-musculaires" | "videos-pedagogiques" | "psychologique";
  duree: string;
  difficulte: "Débutant" | "Intermédiaire" | "Avancé";
  instructeur: string;
  vues: number;
  dateAjout: string;
  url: string;
  thumbnail: string;
  tags: string[];
  equipement?: string;
  caloriesBrulees?: number;
  groupeMusculaire?: string;
  imageVideo?: string;
}

interface VideosPageProps {
  onNavigate?: (view: string) => void;
}

export function VideosPage({ onNavigate }: VideosPageProps) {
  const [muscularGroups, setMuscularGroups] = useState<MuscularGroup[]>([]);
  const [equipmentCategories, setEquipmentCategories] = useState<EquipmentCategory[]>([]);
  const [educationalSubcategories, setEducationalSubcategories] = useState<ContentSubcategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [videos, setVideos] = useState<Video[]>([]);
  const [filteredVideos, setFilteredVideos] = useState<Video[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("tous");
  const [searchTerm, setSearchTerm] = useState("");
  const [isVideoDialogOpen, setIsVideoDialogOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);
  const [videoForm, setVideoForm] = useState({
    titre: "",
    description: "",
    typeContenu: "groupes-musculaires" as Video["typeContenu"],
    difficulte: "Débutant" as Video["difficulte"],
    url: "",
    equipement: "",
    groupeMusculaire: "",
    imageVideo: "",
  });

  const categories = [
    {
      id: "tous",
      label: "Toutes les Vidéos",
      icon: Play,
      count: videos.length,
      color: "bg-gray-100 text-gray-800",
    },
    {
      id: "groupes-musculaires",
      label: "Groupes musculaires",
      icon: Dumbbell,
      count: videos.filter((v) => v.typeContenu === "groupes-musculaires").length,
      color: "bg-red-100 text-red-800",
    },
    {
      id: "videos-pedagogiques",
      label: "Vidéos pédagogiques",
      icon: GraduationCap,
      count: videos.filter((v) => v.typeContenu === "videos-pedagogiques").length,
      color: "bg-blue-100 text-blue-800",
    },
    {
      id: "psychologique",
      label: "Psychologique",
      icon: Heart,
      count: videos.filter((v) => v.typeContenu === "psychologique").length,
      color: "bg-purple-100 text-purple-800",
    },
  ];

  const getDifficultyColor = (difficulte: Video["difficulte"]) => {
    switch (difficulte) {
      case "Débutant":
        return "bg-green-100 text-green-800";
      case "Intermédiaire":
        return "bg-yellow-100 text-yellow-800";
      case "Avancé":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryIcon = (typeContenu: Video["typeContenu"]) => {
    switch (typeContenu) {
      case "groupes-musculaires":
        return <Dumbbell className="w-4 h-4" />;
      case "videos-pedagogiques":
        return <GraduationCap className="w-4 h-4" />;
      case "psychologique":
        return <Heart className="w-4 h-4" />;
      default:
        return <Play className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (typeContenu: Video["typeContenu"]) => {
    switch (typeContenu) {
      case "groupes-musculaires":
        return "bg-red-100 text-red-800";
      case "videos-pedagogiques":
        return "bg-blue-100 text-blue-800";
      case "psychologique":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryLabel = (typeContenu: Video["typeContenu"]) => {
    switch (typeContenu) {
      case "groupes-musculaires":
        return "Groupes musculaires";
      case "videos-pedagogiques":
        return "Vidéos pédagogiques";
      case "psychologique":
        return "Psychologique";
      default:
        return "Autre";
    }
  };

  const handleCategoryFilter = (categoryId: string) => {
    setActiveCategory(categoryId);
    filterVideos(categoryId, searchTerm);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    filterVideos(activeCategory, term);
  };

  const filterVideos = (category: string, search: string) => {
    let filtered = videos;

    if (category !== "tous") {
      filtered = filtered.filter((video) => video.typeContenu === category);
    }

    if (search) {
      filtered = filtered.filter(
        (video) =>
          video.titre.toLowerCase().includes(search.toLowerCase()) ||
          video.description.toLowerCase().includes(search.toLowerCase()) ||
          video.tags.some((tag) =>
            tag.toLowerCase().includes(search.toLowerCase())
          )
      );
    }

    setFilteredVideos(filtered);
  };

  const handleVideoFormChange = (field: string, value: string) => {
    setVideoForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const openVideoDialog = (video?: Video) => {
    if (video) {
      setEditingVideo(video);
      setVideoForm({
        titre: video.titre,
        description: video.description,
        typeContenu: video.typeContenu || "groupes-musculaires",
        difficulte: video.difficulte,
        url: video.url,
        equipement: video.equipement || "",
        groupeMusculaire: video.groupeMusculaire || "",
        imageVideo: video.imageVideo || "",
      });
    } else {
      setEditingVideo(null);
      setVideoForm({
        titre: "",
        description: "",
        typeContenu: "groupes-musculaires",
        difficulte: "Débutant",
        url: "",
        equipement: "",
        groupeMusculaire: "",
        imageVideo: "",
      });
    }
    setIsVideoDialogOpen(true);
  };

  const closeVideoDialog = () => {
    setIsVideoDialogOpen(false);
    setEditingVideo(null);
    setVideoForm({
      titre: "",
      description: "",
      typeContenu: "groupes-musculaires",
      difficulte: "Débutant",
      url: "",
      equipement: "",
      groupeMusculaire: "",
      imageVideo: "",
    });
  };

  const handleSaveVideo = async () => {
    if (!videoForm.titre || !videoForm.description) {
      return;
    }

    // Validar campos requeridos según el tipo de contenido
    if (videoForm.typeContenu === "groupes-musculaires" && (!videoForm.groupeMusculaire || !videoForm.equipement)) {
      return;
    }
    if (videoForm.typeContenu === "videos-pedagogiques" && !videoForm.groupeMusculaire) {
      return;
    }

    setLoading(true);
    try {
      let contentData: Omit<Content, 'id' | 'created_at' | 'updated_at'> = {
        title: videoForm.titre,
      description: videoForm.description,
        video_url: videoForm.url || undefined,
        image_url: videoForm.imageVideo || undefined,
        content_category_name: "",
        content_type: "",
        difficulty_level: videoForm.difficulte,
        duration_seconds: undefined,
        is_global: false,
        appears_in_home: false,
        appears_in_ai_programs: false,
        is_premium: false,
      };

      // Configurar campos específicos según el tipo de contenido
      switch (videoForm.typeContenu) {
        case "groupes-musculaires":
          contentData.content_category_name = "Groupes musculaires";
          contentData.content_type = "exercise";
          contentData.muscular_group_id = parseInt(videoForm.groupeMusculaire);
          contentData.equipment_category_id = parseInt(videoForm.equipement);
          break;
        
        case "videos-pedagogiques":
          contentData.content_category_name = "Vidéos pédagogiques";
          contentData.content_type = "educational";
          contentData.subcategory_id = parseInt(videoForm.groupeMusculaire);
          break;
        
        case "psychologique":
          contentData.content_category_name = "Psychologique";
          contentData.content_type = "psychologique";
          break;
      }

      const savedContent = await contentsService.createContent(contentData);
      
      if (savedContent) {
        // Reload all videos from database to ensure consistency
        const contentsData = await contentsService.getContents();
        const videosFromDB = contentsData.map(convertContentToVideo);
        setVideos(videosFromDB);
        
        // Refilter videos after adding/editing
        filterVideos(activeCategory, searchTerm);
        closeVideoDialog();
      }
    } catch (error) {
      console.error("Error saving video:", error);
    } finally {
      setLoading(false);
    }
  };

  // Helper function to convert duration string to seconds
  const parseDurationToSeconds = (duration: string): number => {
    const parts = duration.split(':');
    if (parts.length === 2) {
      return parseInt(parts[0]) * 60 + parseInt(parts[1]);
    } else if (parts.length === 3) {
      return parseInt(parts[0]) * 3600 + parseInt(parts[1]) * 60 + parseInt(parts[2]);
    }
    return 0;
  };

  const handleDeleteVideo = async (videoId: string) => {
    try {
      const success = await contentsService.deleteContent(parseInt(videoId));
      if (success) {
        setVideos((prev) => prev.filter((video) => video.id !== videoId));
        filterVideos(activeCategory, searchTerm);
      }
    } catch (error) {
      console.error("Error deleting video:", error);
    }
  };

  // Helper function to convert Content to Video
  const convertContentToVideo = (content: Content): Video => {
    // Determine typeContenu based on content_category_name
    let typeContenu: Video["typeContenu"];
    switch (content.content_category_name) {
      case "Groupes musculaires":
        typeContenu = "groupes-musculaires";
        break;
      case "Vidéos pédagogiques":
        typeContenu = "videos-pedagogiques";
        break;
      case "Psychologique":
        typeContenu = "psychologique";
        break;
      default:
        typeContenu = "groupes-musculaires";
    }

    return {
      id: content.id!.toString(),
      titre: content.title,
      description: content.description || "",
      typeContenu,
      duree: "0:00",
      difficulte: (content.difficulty_level as Video["difficulte"]) || "Débutant",
      instructeur: "",
      vues: 0,
      dateAjout: content.created_at ? content.created_at.split("T")[0] : new Date().toISOString().split("T")[0],
      url: content.video_url || "",
      thumbnail: content.image_url || content.thumbnail_url || "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=225&fit=crop",
      tags: [],
      equipement: content.equipment_category_id?.toString() || undefined,
      caloriesBrulees: undefined,
      groupeMusculaire: content.muscular_group_id?.toString() || content.subcategory_id?.toString() || undefined,
      imageVideo: content.image_url || undefined,
    };
  };

  // Load data from database
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [muscularGroupsData, equipmentData, educationalSubcategoriesData, contentsData] = await Promise.all([
          muscularGroupsService.getMuscularGroups(),
          equipmentService.getEquipmentCategories(),
          contentSubcategoriesService.getSubcategoriesByParent("Vidéos pédagogiques"),
          contentsService.getContents()
        ]);
        setMuscularGroups(muscularGroupsData);
        setEquipmentCategories(equipmentData);
        setEducationalSubcategories(educationalSubcategoriesData);
        
        // Convert Content[] to Video[] and update state
        const videosFromDB = contentsData.map(convertContentToVideo);
        setVideos(videosFromDB);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Update filtered videos when videos list changes
  useEffect(() => {
    filterVideos(activeCategory, searchTerm);
  }, [videos]);

  return (
    <div className="flex-1 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-semibold text-gray-900">
                  Bibliothèque Vidéos
                </h1>
                <Badge
                  variant="outline"
                  className="bg-blue-50 text-blue-700 border-blue-200 px-3 py-1"
                >
                  {filteredVideos.length} vidéos
                </Badge>
              </div>
              <p className="text-gray-600">
                Gérez votre collection de vidéos d'entraînement par catégories
                spécialisées
              </p>
            </div>
            <Button
              onClick={() => openVideoDialog()}
              className="bg-black text-white hover:bg-gray-800"
            >
              <Plus className="w-4 h-4 mr-2" />
              Ajouter Vidéo
            </Button>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Rechercher par titre, instructeur, tags..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => {
            const IconComponent = category.icon;
            const isActive = activeCategory === category.id;
            return (
              <Card
                key={category.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  isActive ? "ring-2 ring-black shadow-md" : ""
                }`}
                onClick={() => handleCategoryFilter(category.id)}
              >
                <CardContent className="p-4 text-center">
                  <div
                    className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center mx-auto mb-2`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="font-semibold text-sm text-gray-900 mb-1">
                    {category.label}
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    {category.count}
                  </div>
                  <div className="text-xs text-gray-500">vidéos</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Videos Grid */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              {activeCategory === "tous"
                ? "Toutes les Vidéos"
                : categories.find((c) => c.id === activeCategory)?.label}
            </h2>
            <Badge variant="secondary" className="px-3 py-1">
              {filteredVideos.length} résultat
              {filteredVideos.length > 1 ? "s" : ""}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredVideos.map((video) => (
              <Card
                key={video.id}
                className="group hover:shadow-lg transition-shadow duration-200"
              >
                {video.url ? (
                  <a 
                    href={video.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="relative">
                      <div className="aspect-video bg-gray-200 rounded-t-lg relative overflow-hidden cursor-pointer">
                        <img
                          src={video.thumbnail}
                          alt={video.titre}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <Play className="w-12 h-12 text-white fill-current" />
                        </div>
                    <div className="absolute top-3 left-3">
                      <Badge
                        className={`${getCategoryColor(
                            video.typeContenu
                        )} border-0`}
                      >
                          {getCategoryIcon(video.typeContenu)}
                        <span className="ml-1">
                            {getCategoryLabel(video.typeContenu)}
                        </span>
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <Badge className="bg-black bg-opacity-75 text-white border-0">
                        <Clock className="w-3 h-3 mr-1" />
                        {video.duree}
                      </Badge>
                    </div>
                    {video.caloriesBrulees && (
                      <div className="absolute bottom-3 left-3">
                        <Badge className="bg-orange-500 bg-opacity-90 text-white border-0">
                          <Zap className="w-3 h-3 mr-1" />
                          {video.caloriesBrulees} cal
                        </Badge>
                      </div>
                    )}
                      </div>
                    </div>
                  </a>
                ) : (
                  <div className="relative">
                    <div className="aspect-video bg-gray-200 rounded-t-lg relative overflow-hidden">
                      <img
                        src={video.thumbnail}
                        alt={video.titre}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <Play className="w-12 h-12 text-white fill-current" />
                      </div>
                    <div className="absolute top-3 left-3">
                      <Badge
                        className={`${getCategoryColor(
                            video.typeContenu
                        )} border-0`}
                      >
                          {getCategoryIcon(video.typeContenu)}
                        <span className="ml-1">
                            {getCategoryLabel(video.typeContenu)}
                        </span>
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <Badge className="bg-black bg-opacity-75 text-white border-0">
                        <Clock className="w-3 h-3 mr-1" />
                        {video.duree}
                      </Badge>
                    </div>
                    {video.caloriesBrulees && (
                      <div className="absolute bottom-3 left-3">
                        <Badge className="bg-orange-500 bg-opacity-90 text-white border-0">
                          <Zap className="w-3 h-3 mr-1" />
                          {video.caloriesBrulees} cal
                        </Badge>
                      </div>
                    )}
                    </div>
                  </div>
                )}

                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 line-clamp-2">
                        {video.titre}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                        {video.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <Badge className={getDifficultyColor(video.difficulte)}>
                        {video.difficulte}
                      </Badge>
                      <div className="text-sm text-gray-600 font-medium">
                        {video.instructeur}
                      </div>
                    </div>

                    {video.equipement && (
                      <div className="text-sm text-gray-500">
                        <span className="font-medium">Équipement:</span>{" "}
                        {video.equipement}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {video.vues}
                        </div>
                      </div>
                      <span>
                        {new Date(video.dateAjout).toLocaleDateString("fr-FR")}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <div className="flex flex-wrap gap-1">
                        {video.tags.slice(0, 2).map((tag, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                        {video.tags.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{video.tags.length - 2}
                          </Badge>
                        )}
                      </div>

                      {/* Mostrar iconos directamente para grupos musculaires */}
                      {video.typeContenu === "groupes-musculaires" ? (
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openVideoDialog(video)}
                            className="p-1.5 h-8 w-8 hover:bg-blue-50 text-blue-600"
                            title="Éditer"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteVideo(video.id)}
                            className="p-1.5 h-8 w-8 hover:bg-red-50 text-red-600"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openVideoDialog(video)}
                            className="p-1.5 h-8 w-8 hover:bg-blue-50 text-blue-600"
                            title="Éditer"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteVideo(video.id)}
                            className="p-1.5 h-8 w-8 hover:bg-red-50 text-red-600"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredVideos.length === 0 && (
            <div className="text-center py-12">
              <Play className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Aucune vidéo trouvée
              </h3>
              <p className="text-gray-600 mb-4">
                {searchTerm
                  ? "Essayez de modifier vos critères de recherche."
                  : "Commencez par ajouter votre première vidéo."}
              </p>
              <Button onClick={() => openVideoDialog()}>
                <Plus className="w-4 h-4 mr-2" />
                Ajouter une vidéo
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Video Dialog */}
      <Dialog open={isVideoDialogOpen} onOpenChange={closeVideoDialog}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {editingVideo ? (
                <>
                  <Edit className="w-5 h-5 text-blue-600" />
                  Modifier la Vidéo
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5 text-green-600" />
                  Nouvelle Vidéo
                </>
              )}
            </DialogTitle>
            <DialogDescription>
              {editingVideo
                ? "Modifiez les informations de la vidéo ci-dessous."
                : "Remplissez les informations pour ajouter une nouvelle vidéo à la bibliothèque."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Type de contenu - Choice Chips */}
            <div className="space-y-3">
              <Label>Type de contenu *</Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={videoForm.typeContenu === "groupes-musculaires" ? "default" : "outline"}
                  onClick={() => handleVideoFormChange("typeContenu", "groupes-musculaires")}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    videoForm.typeContenu === "groupes-musculaires"
                      ? "bg-black text-white hover:bg-gray-800"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Groupes musculaires
                </Button>
                <Button
                  type="button"
                  variant={videoForm.typeContenu === "videos-pedagogiques" ? "default" : "outline"}
                  onClick={() => handleVideoFormChange("typeContenu", "videos-pedagogiques")}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    videoForm.typeContenu === "videos-pedagogiques"
                      ? "bg-black text-white hover:bg-gray-800"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Vidéos pédagogiques
                </Button>
                <Button
                  type="button"
                  variant={videoForm.typeContenu === "psychologique" ? "default" : "outline"}
                  onClick={() => handleVideoFormChange("typeContenu", "psychologique")}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    videoForm.typeContenu === "psychologique"
                      ? "bg-black text-white hover:bg-gray-800"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Psychologique
                </Button>
              </div>
            </div>

            {/* Formulario específico según el tipo de contenido */}
            {videoForm.typeContenu === "groupes-musculaires" && (
              <>
                <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                    <Label htmlFor="groupeMusculaire">Groupe Musculaire *</Label>
                    <Select
                      value={videoForm.groupeMusculaire}
                      onValueChange={(value) =>
                        handleVideoFormChange("groupeMusculaire", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un groupe musculaire" />
                      </SelectTrigger>
                      <SelectContent>
                        {muscularGroups.map((group) => (
                          <SelectItem key={group.id} value={group.id.toString()}>
                            {group.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
              </div>

              <div className="space-y-2">
                    <Label htmlFor="equipement">Équipement *</Label>
                    <Select
                      value={videoForm.equipement}
                      onValueChange={(value) =>
                        handleVideoFormChange("equipement", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un équipement" />
                      </SelectTrigger>
                      <SelectContent>
                        {equipmentCategories.map((equipment) => (
                          <SelectItem key={equipment.id} value={equipment.id.toString()}>
                            {equipment.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </>
            )}

            {videoForm.typeContenu === "videos-pedagogiques" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="subcategory">Sous-catégorie pédagogique *</Label>
                  <Select
                    value={videoForm.groupeMusculaire}
                    onValueChange={(value) =>
                      handleVideoFormChange("groupeMusculaire", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner une sous-catégorie" />
                    </SelectTrigger>
                    <SelectContent>
                      {educationalSubcategories.map((subcategory) => (
                        <SelectItem key={subcategory.id} value={subcategory.id.toString()}>
                          {subcategory.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="objectifs">Objectifs pédagogiques *</Label>
                <Textarea
                    id="objectifs"
                    placeholder="Décrivez les objectifs d'apprentissage de cette vidéo..."
                  value={videoForm.description}
                  onChange={(e) =>
                    handleVideoFormChange("description", e.target.value)
                  }
                  rows={3}
                />
              </div>
              </>
            )}

            {videoForm.typeContenu === "psychologique" && (
              <>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                    <Label htmlFor="thematique">Thématique psychologique *</Label>
                <Select
                      value={videoForm.equipement}
                      onValueChange={(value) =>
                        handleVideoFormChange("equipement", value)
                  }
                >
                  <SelectTrigger>
                        <SelectValue placeholder="Sélectionner une thématique" />
                  </SelectTrigger>
                  <SelectContent>
                        <SelectItem value="motivation">Motivation</SelectItem>
                        <SelectItem value="confiance">Confiance en soi</SelectItem>
                        <SelectItem value="stress">Gestion du stress</SelectItem>
                        <SelectItem value="objectifs">Fixation d'objectifs</SelectItem>
                        <SelectItem value="habitudes">Changement d'habitudes</SelectItem>
                        <SelectItem value="mental">Préparation mentale</SelectItem>
                        <SelectItem value="recuperation">Récupération</SelectItem>
                        <SelectItem value="equilibre">Équilibre vie-sport</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                    <Label htmlFor="public">Public cible *</Label>
                <Select
                      value={videoForm.groupeMusculaire}
                      onValueChange={(value) =>
                        handleVideoFormChange("groupeMusculaire", value)
                  }
                >
                  <SelectTrigger>
                        <SelectValue placeholder="Sélectionner le public" />
                  </SelectTrigger>
                  <SelectContent>
                        <SelectItem value="debutants">Débutants</SelectItem>
                        <SelectItem value="intermediaires">Intermédiaires</SelectItem>
                        <SelectItem value="avances">Avancés</SelectItem>
                        <SelectItem value="athletes">Athlètes</SelectItem>
                        <SelectItem value="coachs">Coachs</SelectItem>
                        <SelectItem value="tous">Tous niveaux</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

              <div className="space-y-2">
                  <Label htmlFor="techniques">Techniques utilisées</Label>
                <Input
                    id="techniques"
                    placeholder="ex: Visualisation, Méditation, Respiration..."
                    value={videoForm.description}
                  onChange={(e) =>
                      handleVideoFormChange("description", e.target.value)
                  }
                />
              </div>
              </>
            )}

            {/* Image de la vidéo */}
              <div className="space-y-2">
              <Label>Image de la vidéo</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Button
                  type="button"
                  variant="outline"
                  className="mb-2"
                  onClick={() => {
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.accept = 'image/jpeg,image/png,image/gif';
                    input.onchange = (e) => {
                      const file = (e.target as HTMLInputElement).files?.[0];
                      if (file) {
                        if (file.size > 5 * 1024 * 1024) {
                          alert('La taille maximale est de 5MB');
                          return;
                        }
                        const reader = new FileReader();
                        reader.onload = (e) => {
                          handleVideoFormChange("imageVideo", e.target?.result as string);
                        };
                        reader.readAsDataURL(file);
                      }
                    };
                    input.click();
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Télécharger une image
                </Button>
                <p className="text-xs text-gray-500">Formats acceptés: JPG, PNG, GIF.</p>
                <p className="text-xs text-gray-500">Taille maximale: 5MB.</p>
                {videoForm.imageVideo && (
                  <div className="mt-4">
                    <img 
                      src={videoForm.imageVideo} 
                      alt="Preview" 
                      className="w-32 h-20 object-cover rounded mx-auto"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Campos comunes */}
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label htmlFor="titre">Titre *</Label>
                <Input
                  id="titre"
                  placeholder="Titre de la vidéo"
                  value={videoForm.titre}
                  onChange={(e) =>
                    handleVideoFormChange("titre", e.target.value)
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Description détaillée de la vidéo..."
                  value={videoForm.description}
                  onChange={(e) =>
                    handleVideoFormChange("description", e.target.value)
                  }
                  rows={3}
                />
              </div>
            </div>


            <div className="space-y-2">
              <Label htmlFor="url">URL de la Vidéo</Label>
              <Input
                id="url"
                placeholder="https://..."
                value={videoForm.url}
                onChange={(e) => handleVideoFormChange("url", e.target.value)}
              />
              <p className="text-xs text-gray-500">
                Ajoutez le lien vers votre vidéo (YouTube, Vimeo, etc.)
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={closeVideoDialog}>
              Annuler
            </Button>
            <Button
              onClick={handleSaveVideo}
              disabled={
                loading ||
                !videoForm.titre || !videoForm.description || 
                (videoForm.typeContenu === "groupes-musculaires" && (!videoForm.groupeMusculaire || !videoForm.equipement)) ||
                (videoForm.typeContenu === "videos-pedagogiques" && !videoForm.groupeMusculaire)
              }
              className="bg-black text-white hover:bg-gray-800"
            >
              {loading ? "Enregistrement..." : editingVideo ? "Modifier" : "Ajouter"} la Vidéo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
