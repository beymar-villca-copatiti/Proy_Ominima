import { useState } from "react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Eye,
  BookOpen,
  History,
  Plus,
  MoreHorizontal,
  Clock,
  Users,
  Target,
  Dumbbell,
  Award,
  Save,
  Send,
  X,
  FileText,
  Trash2,
} from "lucide-react";
import { Client } from "../../types/types";

interface DetailsClientProps {
  selectedClient: Client | null;
  onClose: () => void;
}

export function DetailsClient({ selectedClient, onClose }: DetailsClientProps) {
  const [isNewProgramDialogOpen, setIsNewProgramDialogOpen] = useState(false);
  const [isProgramsManagementDialogOpen, setIsProgramsManagementDialogOpen] =
    useState(false);
  const [selectedClientForProgram, setSelectedClientForProgram] =
    useState<Client | null>(null);

  // Program creation form state
  const [programActiveTab, setProgramActiveTab] = useState("general");
  const [programForm, setProgramForm] = useState({
    name: "",
    description: "",
    duration: "",
    objectives: [] as string[],
    exercises: [] as Array<{
      id: string;
      name: string;
      series: string;
      repetitions: string;
      weight: string;
      restTime: string;
    }>,
    meals: [] as Array<{
      id: string;
      name: string;
      time: string;
      calories: string;
      proteins: string;
      carbs: string;
      fats: string;
    }>,
  });
  const [newObjective, setNewObjective] = useState("");

  const handleProgramFormChange = (field: string, value: string) => {
    setProgramForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const addObjective = () => {
    if (newObjective.trim()) {
      setProgramForm((prev) => ({
        ...prev,
        objectives: [...prev.objectives, newObjective.trim()],
      }));
      setNewObjective("");
    }
  };

  const removeObjective = (index: number) => {
    setProgramForm((prev) => ({
      ...prev,
      objectives: prev.objectives.filter((_, i) => i !== index),
    }));
  };

  const addExercise = () => {
    const newExercise = {
      id: Date.now().toString(),
      name: "",
      series: "",
      repetitions: "",
      weight: "",
      restTime: "",
    };
    setProgramForm((prev) => ({
      ...prev,
      exercises: [...prev.exercises, newExercise],
    }));
  };

  const removeExercise = (exerciseId: string) => {
    setProgramForm((prev) => ({
      ...prev,
      exercises: prev.exercises.filter((ex) => ex.id !== exerciseId),
    }));
  };

  const updateExercise = (exerciseId: string, field: string, value: string) => {
    setProgramForm((prev) => ({
      ...prev,
      exercises: prev.exercises.map((ex) =>
        ex.id === exerciseId ? { ...ex, [field]: value } : ex
      ),
    }));
  };

  const addMeal = () => {
    const newMeal = {
      id: Date.now().toString(),
      name: "",
      time: "",
      calories: "0",
      proteins: "0",
      carbs: "0",
      fats: "0",
    };
    setProgramForm((prev) => ({
      ...prev,
      meals: [...prev.meals, newMeal],
    }));
  };

  const removeMeal = (mealId: string) => {
    setProgramForm((prev) => ({
      ...prev,
      meals: prev.meals.filter((meal) => meal.id !== mealId),
    }));
  };

  const updateMeal = (mealId: string, field: string, value: string) => {
    setProgramForm((prev) => ({
      ...prev,
      meals: prev.meals.map((meal) =>
        meal.id === mealId ? { ...meal, [field]: value } : meal
      ),
    }));
  };

  const resetProgramForm = () => {
    setProgramForm({
      name: "",
      description: "",
      duration: "",
      objectives: [],
      exercises: [],
      meals: [],
    });
    setNewObjective("");
    setProgramActiveTab("general");
  };

  const handleCreateProgram = (client: Client) => {
    setSelectedClientForProgram(client);
    setIsNewProgramDialogOpen(true);
  };

  const handleViewClientPrograms = (client: Client) => {
    setSelectedClientForProgram(client);
    setIsProgramsManagementDialogOpen(true);
  };

  const handleCreateFirstProgram = () => {
    setIsProgramsManagementDialogOpen(false);
    setIsNewProgramDialogOpen(true);
  };

  return (
    <div className="flex-1 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-semibold text-gray-900">
                  Détails du Client: {selectedClient?.full_name}
                </h1>
                <Button onClick={onClose} variant="outline">
                  Retour
                </Button>
              </div>
              <p className="text-gray-600">
                Gérez les programmes et les détails de ce client
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Client Details */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Informations du Client
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Nom complet
              </label>
              <p className="text-gray-900">{selectedClient?.full_name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <p className="text-gray-900">{selectedClient?.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Statut
              </label>
              <p className="text-gray-900">
                {/*selectedClient?.status ||*/ "N/A"}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Abonnement
              </label>
              <p className="text-gray-900">
                {/*selectedClient?.subscription ||*/ "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Programs Section */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Programmes d'Entraînement
            </h2>
            <Button
              onClick={() => handleCreateProgram(selectedClient!)}
              className="bg-black text-white hover:bg-gray-800"
            >
              <Plus className="w-4 h-4 mr-2" />
              Nouveau Programme
            </Button>
          </div>
          <p className="text-gray-600 mb-4">
            Gérez les programmes personnalisés pour ce client.
          </p>
          <Button
            variant="outline"
            onClick={() => handleViewClientPrograms(selectedClient!)}
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Voir Programmes Existants
          </Button>
        </div>
      </div>

      {/* Programs Management Dialog */}
      <Dialog
        open={isProgramsManagementDialogOpen}
        onOpenChange={(open: any) => {
          setIsProgramsManagementDialogOpen(open);
          if (!open) {
            setSelectedClientForProgram(null);
          }
        }}
      >
        <DialogContent className="w-[500px] max-w-[90vw]">
          <DialogHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-xl font-semibold text-gray-900">
                  Programmes de {selectedClientForProgram?.full_name}
                </DialogTitle>
                <DialogDescription className="text-gray-600 mt-1">
                  Consultez et gérez tous les programmes d'entraînement créés
                  pour {selectedClientForProgram?.full_name}. Vous pouvez
                  modifier, dupliquer ou créer de nouveaux programmes.
                </DialogDescription>
              </div>
              <Button className="bg-black text-white hover:bg-gray-800 text-sm px-4 py-2">
                <Plus className="w-4 h-4 mr-2" />
                Nouveau Programme
              </Button>
            </div>
          </DialogHeader>

          {/* Empty State */}
          <div className="py-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-600 font-medium mb-8">
              Aucun programme créé pour ce client
            </p>
          </div>

          <DialogFooter className="pt-4">
            <Button
              className="w-full bg-black text-white hover:bg-gray-800"
              onClick={handleCreateFirstProgram}
            >
              Gérer le Premier Programme
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Program Creation Dialog */}
      <Dialog
        open={isNewProgramDialogOpen}
        onOpenChange={(open: any) => {
          setIsNewProgramDialogOpen(open);
          if (!open) {
            resetProgramForm();
            setSelectedClientForProgram(null);
          }
        }}
      >
        <DialogContent className="w-[98vw] !max-w-[1600px] max-h-[95vh] overflow-hidden sm:!max-w-[1600px] flex flex-col p-0">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <DialogTitle className="text-xl font-semibold text-gray-900">
                    Créer un Programme
                  </DialogTitle>
                  <DialogDescription className="text-gray-600 mt-1">
                    Client: {selectedClientForProgram?.full_name}
                  </DialogDescription>
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-sm mt-2">
              Créez un nouveau programme personnalisé pour{" "}
              {selectedClientForProgram?.full_name} avec exercices, nutrition et
              objectifs.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 px-6">
            <button
              onClick={() => setProgramActiveTab("general")}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                programActiveTab === "general"
                  ? "border-black text-black"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4" />
                Général
              </div>
            </button>
            <button
              onClick={() => setProgramActiveTab("exercises")}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                programActiveTab === "exercises"
                  ? "border-black text-black"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <div className="flex items-center gap-2">
                <Dumbbell className="w-4 h-4" />
                Exercices
              </div>
            </button>
            <button
              onClick={() => setProgramActiveTab("nutrition")}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                programActiveTab === "nutrition"
                  ? "border-black text-black"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4" />
                Nutrition
              </div>
            </button>
          </div>

          {/* Content - Scrollable Area */}
          <div className="flex-1 overflow-y-auto p-6 min-h-0">
            {/* General Tab */}
            {programActiveTab === "general" && (
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Informations Générales
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nom du Programme *
                      </label>
                      <Input
                        placeholder="ex: Programme de Force - Niveau Débutant"
                        value={programForm.name}
                        onChange={(e) =>
                          handleProgramFormChange("name", e.target.value)
                        }
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description du Programme
                      </label>
                      <Textarea
                        placeholder="Décrivez brièvement les objectifs et le contenu du programme..."
                        value={programForm.description}
                        onChange={(e) =>
                          handleProgramFormChange("description", e.target.value)
                        }
                        rows={4}
                        className="w-full resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Durée (semaines)
                      </label>
                      <Select
                        value={programForm.duration}
                        onValueChange={(value: any) =>
                          handleProgramFormChange("duration", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez la durée" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="4">4 semaines</SelectItem>
                          <SelectItem value="8">8 semaines</SelectItem>
                          <SelectItem value="12">12 semaines</SelectItem>
                          <SelectItem value="16">16 semaines</SelectItem>
                          <SelectItem value="24">24 semaines</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Objectifs du Programme
                  </h3>

                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Ajouter un objectif..."
                        value={newObjective}
                        onChange={(e) => setNewObjective(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && addObjective()}
                        className="flex-1"
                      />
                      <Button
                        onClick={addObjective}
                        className="bg-black text-white hover:bg-gray-800 px-4"
                        disabled={!newObjective.trim()}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Ajouter
                      </Button>
                    </div>

                    {programForm.objectives.length > 0 ? (
                      <div className="space-y-2">
                        {programForm.objectives.map((objective, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          >
                            <span className="text-sm text-gray-800">
                              {objective}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeObjective(index)}
                              className="p-1 h-6 w-6 text-gray-400 hover:text-red-600"
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                        <Target className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600 font-medium">
                          Aucun objectif défini
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          Ajoutez au moins un objectif au programme
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Exercises Tab */}
            {programActiveTab === "exercises" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Exercices du Programme
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Définissez les exercices et leurs paramètres
                    </p>
                  </div>
                  <Button
                    onClick={addExercise}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Ajouter Exercice
                  </Button>
                </div>

                {/* Exercises List */}
                <div className="space-y-6">
                  {programForm.exercises.length > 0 ? (
                    programForm.exercises.map((exercise, index) => (
                      <div
                        key={exercise.id}
                        className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-medium text-gray-900">
                            Exercice {index + 1}
                          </h4>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeExercise(exercise.id)}
                            className="text-red-600 border-red-300 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Supprimer
                          </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Nom de l'Exercice
                            </label>
                            <Input
                              placeholder="ex: Air Squats"
                              value={exercise.name}
                              onChange={(e) =>
                                updateExercise(
                                  exercise.id,
                                  "name",
                                  e.target.value
                                )
                              }
                              className="w-full"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Séries
                            </label>
                            <Input
                              placeholder="3"
                              value={exercise.series}
                              onChange={(e) =>
                                updateExercise(
                                  exercise.id,
                                  "series",
                                  e.target.value
                                )
                              }
                              className="w-full"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Répétitions
                            </label>
                            <Input
                              placeholder="10-12"
                              value={exercise.repetitions}
                              onChange={(e) =>
                                updateExercise(
                                  exercise.id,
                                  "repetitions",
                                  e.target.value
                                )
                              }
                              className="w-full"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Poids
                            </label>
                            <Input
                              placeholder="ex: 20kg"
                              value={exercise.weight}
                              onChange={(e) =>
                                updateExercise(
                                  exercise.id,
                                  "weight",
                                  e.target.value
                                )
                              }
                              className="w-full"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Temps de Repos
                            </label>
                            <Input
                              placeholder="60s"
                              value={exercise.restTime}
                              onChange={(e) =>
                                updateExercise(
                                  exercise.id,
                                  "restTime",
                                  e.target.value
                                )
                              }
                              className="w-full"
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                      <Dumbbell className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600 font-medium">
                        Aucun exercice ajouté
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Cliquez sur "Ajouter Exercice" pour commencer
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Nutrition Tab */}
            {programActiveTab === "nutrition" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Plan Nutritionnel
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Créez un plan alimentaire détaillé avec macronutriments
                    </p>
                  </div>
                  <Button
                    onClick={addMeal}
                    className="bg-black text-white hover:bg-gray-800"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Ajouter Repas
                  </Button>
                </div>

                {/* Meals List */}
                <div className="space-y-6">
                  {programForm.meals.length > 0 ? (
                    programForm.meals.map((meal, index) => (
                      <div
                        key={meal.id}
                        className="border border-gray-200 rounded-lg p-4 bg-white"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-medium text-gray-900">
                            Repas {index + 1}
                          </h4>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeMeal(meal.id)}
                            className="text-red-600 border-red-300 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Supprimer
                          </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Nom du Repas
                            </label>
                            <Input
                              placeholder="ex: Petit-déjeuner, Collation post-entraînement"
                              value={meal.name}
                              onChange={(e) =>
                                updateMeal(meal.id, "name", e.target.value)
                              }
                              className="w-full"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Heure du Repas
                            </label>
                            <div className="relative">
                              <Input
                                type="time"
                                value={meal.time}
                                onChange={(e) =>
                                  updateMeal(meal.id, "time", e.target.value)
                                }
                                className="w-full"
                                placeholder="08:00"
                              />
                              <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                            </div>
                          </div>
                        </div>

                        {/* Nutritional Information */}
                        <div className="space-y-4">
                          <h5 className="font-medium text-gray-900">
                            Informations Nutritionnelles
                          </h5>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-blue-600 mb-2">
                                Calories
                              </label>
                              <div className="relative">
                                <Input
                                  type="number"
                                  value={meal.calories}
                                  onChange={(e) =>
                                    updateMeal(
                                      meal.id,
                                      "calories",
                                      e.target.value
                                    )
                                  }
                                  className="w-full pr-12"
                                  min="0"
                                />
                                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
                                  kcal
                                </span>
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-green-600 mb-2">
                                Protéines
                              </label>
                              <div className="relative">
                                <Input
                                  type="number"
                                  value={meal.proteins}
                                  onChange={(e) =>
                                    updateMeal(
                                      meal.id,
                                      "proteins",
                                      e.target.value
                                    )
                                  }
                                  className="w-full pr-8"
                                  min="0"
                                />
                                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
                                  g
                                </span>
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-orange-600 mb-2">
                                Glucides
                              </label>
                              <div className="relative">
                                <Input
                                  type="number"
                                  value={meal.carbs}
                                  onChange={(e) =>
                                    updateMeal(meal.id, "carbs", e.target.value)
                                  }
                                  className="w-full pr-8"
                                  min="0"
                                />
                                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
                                  g
                                </span>
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-purple-600 mb-2">
                                Lipides
                              </label>
                              <div className="relative">
                                <Input
                                  type="number"
                                  value={meal.fats}
                                  onChange={(e) =>
                                    updateMeal(meal.id, "fats", e.target.value)
                                  }
                                  className="w-full pr-8"
                                  min="0"
                                />
                                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
                                  g
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                      <Award className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600 font-medium">
                        Aucun repas ajouté
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Cliquez sur "Ajouter Repas" pour commencer
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Fixed Footer */}
          <div className="border-t border-gray-200 p-6 bg-white">
            <div className="flex justify-between items-center">
              <Button
                variant="outline"
                onClick={() => {
                  // Save as draft functionality
                  console.log(
                    "Saving draft:",
                    programForm,
                    "for client:",
                    selectedClientForProgram?.full_name
                  );
                }}
                className="flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Sauvegarder Brouillon
              </Button>
              <Button
                className="bg-black text-white hover:bg-gray-800"
                disabled={
                  !programForm.name.trim() ||
                  programForm.objectives.length === 0
                }
                onClick={() => {
                  console.log(
                    "Creating program:",
                    programForm,
                    "for client:",
                    selectedClientForProgram?.full_name
                  );
                  setIsNewProgramDialogOpen(false);
                  resetProgramForm();
                  setSelectedClientForProgram(null);
                }}
              >
                <Send className="w-4 h-4 mr-2" />
                Créer et Envoyer
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
