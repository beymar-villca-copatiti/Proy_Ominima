import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Label } from "../../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../ui/collapsible";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Dumbbell,
  UtensilsCrossed,
  Plus,
  Edit,
  Download,
  Trash2,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Camera,
} from "lucide-react";
import type {
  nutrition_day_food_overrides,
  workout_exercises_view,
} from "../../../types/types";

const dailyActivityData = {
  "2024-05-15": {
    hasTraining: true,
    hasDiet: false,
    training: {
      programName: "Specialization program",
      sessionName: "Haut du corps - Push",
      duration: "75min",
      exercises: [
        {
          name: "Développé Couché",
          sets: "4 x 6-8",
          weight: "80kg",
          rest: "3min",
          notes: "Contrôler la descente",
        },
        {
          name: "Développé Militaire",
          sets: "3 x 8-10",
          weight: "50kg",
          rest: "2min30",
          notes: "Gainage constant",
        },
        {
          name: "Dips",
          sets: "3 x 12-15",
          weight: "Poids du corps",
          rest: "2min",
          notes: "Descendre jusqu'aux épaules",
        },
      ],
    },
  },
};

const getDayActivity = (date: string) => {
  return dailyActivityData[date] || { hasTraining: false, hasDiet: false };
};

// Fonction pour générer les dates du mois
const generateMonthDays = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDayOfWeek = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1; // Lundi = 0

  const days = [];

  // Jours du mois précédent
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    const prevDate = new Date(year, month, -i);
    days.push({
      date: prevDate.getDate(),
      isCurrentMonth: false,
      fullDate: `${prevDate.getFullYear()}-${String(
        prevDate.getMonth() + 1
      ).padStart(2, "0")}-${String(prevDate.getDate()).padStart(2, "0")}`,
    });
  }

  // Jours du mois courant
  for (let day = 1; day <= daysInMonth; day++) {
    const fullDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      day
    ).padStart(2, "0")}`;
    days.push({
      date: day,
      isCurrentMonth: true,
      fullDate,
    });
  }

  // Compléter avec les jours du mois suivant si nécessaire
  const totalCells = Math.ceil(days.length / 7) * 7;
  let nextMonthDay = 1;
  for (let i = days.length; i < totalCells; i++) {
    const nextDate = new Date(year, month + 1, nextMonthDay);
    days.push({
      date: nextMonthDay,
      isCurrentMonth: false,
      fullDate: `${nextDate.getFullYear()}-${String(
        nextDate.getMonth() + 1
      ).padStart(2, "0")}-${String(nextDate.getDate()).padStart(2, "0")}`,
    });
    nextMonthDay++;
  }

  return days;
};
const monthNames = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];

export const DailyLog = () => {
  const [activeTab, setActiveTab] = useState("DAILY LOG DU CLIENT");
  const [selectedNutritionProgram, setSelectedNutritionProgram] =
    useState("creation-ia-1");
  const [selectedTrainingProgram, setSelectedTrainingProgram] =
    useState("specialization");
  const [expandedExercises, setExpandedExercises] = useState<{
    [key: number]: boolean;
  }>({});
  const [currentMonth, setCurrentMonth] = useState(4); // Mai (0-indexed)
  const [currentYear, setCurrentYear] = useState(2024);
  const [selectedDate, setSelectedDate] = useState(28);
  const [calendarView, setCalendarView] = useState<"monthly" | "weekly">(
    "monthly"
  );
  const [selectedWeek, setSelectedWeek] = useState(2); // Semaine du mois

  // États pour les modals
  const [isAddProgramModalOpen, setIsAddProgramModalOpen] = useState(false);
  const [isEditProgramModalOpen, setIsEditProgramModalOpen] = useState(false);
  const [isAddExerciseModalOpen, setIsAddExerciseModalOpen] = useState(false);
  const [isAddMealModalOpen, setIsAddMealModalOpen] = useState(false);
  const [isEditNutritionModalOpen, setIsEditNutritionModalOpen] =
    useState(false);
  const [selectedSessionIndex, setSelectedSessionIndex] = useState<
    number | null
  >(null);

  // États pour gérer les dropdowns et prévenir les popups multiples
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const [trainingPrograms, setTrainingPrograms] =
    useState<workout_exercises_view | null>(null);
  const [nutritionPrograms, setNutritionPrograms] =
    useState<nutrition_day_food_overrides | null>(null);

  const navigateMonth = (direction: "prev" | "next") => {
    if (direction === "prev") {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    } else {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    }
  };

  const getSelectedDateActivity = () => {
    const selectedDateString = `${currentYear}-${String(
      currentMonth + 1
    ).padStart(2, "0")}-${String(selectedDate).padStart(2, "0")}`;
    return getDayActivity(selectedDateString);
  };

  const getCurrentProgram = (type: "nutrition" | "training") => {
    if (type === "nutrition") {
      return (
        nutritionPrograms.find((p) => p.id === selectedNutritionProgram) ||
        nutritionPrograms[0]
      );
    } else {
      return (
        trainingPrograms.find((p) => p.id === selectedTrainingProgram) ||
        trainingPrograms[0]
      );
    }
  };

  return (
    <>
      <div className="flex-1 overflow-auto bg-gray-50">
        <div className="p-6">
          {/* ONGLET DAILY LOG DU CLIENT */}
          {activeTab === "DAILY LOG DU CLIENT" && (
            <div className="space-y-6">
              {/* Système de calendrier avancé */}
              <Card className="border-gray-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <h3 className="text-lg font-semibold">
                        Calendrier d'activité
                      </h3>
                      <div className="flex items-center gap-2">
                        <Button
                          variant={
                            calendarView === "monthly" ? "default" : "outline"
                          }
                          size="sm"
                          onClick={() => setCalendarView("monthly")}
                        >
                          Vue mensuelle
                        </Button>
                        <Button
                          variant={
                            calendarView === "weekly" ? "default" : "outline"
                          }
                          size="sm"
                          onClick={() => setCalendarView("weekly")}
                        >
                          Vue hebdomadaire
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigateMonth("prev")}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <span className="text-lg font-medium min-w-[180px] text-center">
                        {monthNames[currentMonth]} {currentYear}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigateMonth("next")}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {calendarView === "monthly" ? (
                    /* Vue mensuelle */
                    <div className="space-y-4">
                      {/* En-têtes des jours */}
                      <div className="grid grid-cols-7 gap-2 text-center">
                        {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map(
                          (day, idx) => (
                            <div
                              key={idx}
                              className="p-2 text-sm font-medium text-gray-600"
                            >
                              {day}
                            </div>
                          )
                        )}
                      </div>

                      {/* Grille du calendrier */}
                      <div className="grid grid-cols-7 gap-2">
                        {generateMonthDays(currentYear, currentMonth).map(
                          (day, index) => {
                            const activity = getDayActivity(day.fullDate);
                            const isSelected =
                              day.date === selectedDate && day.isCurrentMonth;

                            return (
                              <div
                                key={index}
                                className={`
                                relative p-3 text-sm rounded-lg cursor-pointer transition-all duration-200 min-h-[60px] 
                                ${
                                  day.isCurrentMonth
                                    ? "text-gray-900 hover:bg-gray-100"
                                    : "text-gray-400 hover:bg-gray-50"
                                }
                                ${
                                  isSelected
                                    ? "bg-blue-500 text-white hover:bg-blue-600"
                                    : ""
                                }
                              `}
                                onClick={() =>
                                  day.isCurrentMonth &&
                                  setSelectedDate(day.date)
                                }
                              >
                                <div className="font-medium">{day.date}</div>

                                {/* Indicateurs d'activité */}
                                <div className="flex items-center gap-1 mt-1">
                                  {activity.hasTraining && (
                                    <div
                                      className={`w-2 h-2 rounded-full ${
                                        isSelected ? "bg-white" : "bg-green-500"
                                      }`}
                                      title="Entraînement"
                                    ></div>
                                  )}
                                  {activity.hasDiet && (
                                    <div
                                      className={`w-2 h-2 rounded-full ${
                                        isSelected ? "bg-white" : "bg-blue-500"
                                      }`}
                                      title="Nutrition suivie"
                                    ></div>
                                  )}
                                </div>
                              </div>
                            );
                          }
                        )}
                      </div>

                      {/* Légende */}
                      <div className="flex items-center gap-6 text-sm text-gray-600 justify-center">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span>Entraînement</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <span>Nutrition suivie</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Vue hebdomadaire */
                    <div className="space-y-4">
                      <div className="text-center text-sm text-gray-600">
                        Vue hebdomadaire - Semaine du {selectedDate}{" "}
                        {monthNames[currentMonth]}
                      </div>

                      {/* Grille hebdomadaire simplifiée pour démonstration */}
                      <div className="grid grid-cols-7 gap-4">
                        {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map(
                          (day, idx) => {
                            const dayNum = selectedDate - 3 + idx; // Semaine autour de la date sélectionnée
                            const fullDate = `${currentYear}-${String(
                              currentMonth + 1
                            ).padStart(2, "0")}-${String(dayNum).padStart(
                              2,
                              "0"
                            )}`;
                            const activity = getDayActivity(fullDate);

                            return (
                              <div
                                key={idx}
                                className="border border-gray-200 rounded-lg p-4 min-h-[120px]"
                              >
                                <div className="text-center mb-2">
                                  <div className="text-sm font-medium text-gray-600">
                                    {day}
                                  </div>
                                  <div className="text-lg font-semibold">
                                    {dayNum}
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  {activity.hasTraining && (
                                    <div className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                                      💪 Entraînement
                                    </div>
                                  )}
                                  {activity.hasDiet && (
                                    <div className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                      🍽️ Nutrition
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          }
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Section Données du jour sélectionné */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Entraînement du jour sélectionné */}
                <Card className="border-2 border-green-600 bg-green-50">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-green-900 flex items-center gap-2">
                      <Dumbbell className="w-5 h-5" />
                      Entraînement du {selectedDate}/
                      {String(currentMonth + 1).padStart(2, "0")}/{currentYear}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {getSelectedDateActivity().hasTraining ? (
                      <div className="space-y-4">
                        <Card className="bg-black text-white">
                          <CardContent className="p-4">
                            <div className="space-y-3">
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                <h4 className="font-medium text-white">
                                  {
                                    getSelectedDateActivity().training
                                      ?.programName
                                  }
                                </h4>
                              </div>

                              <div className="flex items-center gap-3">
                                <span className="text-gray-300 text-sm">
                                  {
                                    getSelectedDateActivity().training
                                      ?.sessionName
                                  }
                                </span>
                                <Badge
                                  variant="secondary"
                                  className="bg-green-600 text-white text-xs"
                                >
                                  {getSelectedDateActivity().training?.duration}
                                </Badge>
                              </div>

                              <div className="space-y-2">
                                {getSelectedDateActivity().training?.exercises.map(
                                  (exercise, idx) => (
                                    <div
                                      key={idx}
                                      className="bg-gray-800 p-3 rounded"
                                    >
                                      <div className="flex items-center justify-between">
                                        <div>
                                          <div className="font-medium text-sm">
                                            {exercise.name}
                                          </div>
                                          <div className="text-xs text-gray-400">
                                            {exercise.sets} • {exercise.weight}
                                          </div>
                                        </div>
                                        <div className="text-xs text-gray-400">
                                          Repos: {exercise.rest}
                                        </div>
                                      </div>
                                      {exercise.notes && (
                                        <div className="text-xs text-gray-300 mt-1 italic">
                                          💡 {exercise.notes}
                                        </div>
                                      )}
                                    </div>
                                  )
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-600">
                        <Dumbbell className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                        <p>Aucun entraînement prévu ce jour</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Nutrition du jour sélectionné */}
                <Card className="border-2 border-blue-600 bg-blue-50">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-blue-900 flex items-center gap-2">
                      <UtensilsCrossed className="w-5 h-5" />
                      Nutrition du {selectedDate}/
                      {String(currentMonth + 1).padStart(2, "0")}/{currentYear}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {getSelectedDateActivity().hasDiet ? (
                      <div className="space-y-4">
                        <Card className="bg-black text-white">
                          <CardContent className="p-4">
                            <div className="space-y-3">
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                <h4 className="font-medium text-white">
                                  {getSelectedDateActivity().diet?.programName}
                                </h4>
                                <span className="text-sm">
                                  {getSelectedDateActivity().diet?.totalKcal}{" "}
                                  kcal
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                <Badge
                                  variant="secondary"
                                  className="bg-blue-600 text-white text-xs"
                                >
                                  {
                                    getSelectedDateActivity().diet?.macros
                                      .protein
                                  }
                                  P
                                </Badge>
                                <Badge
                                  variant="secondary"
                                  className="bg-green-600 text-white text-xs"
                                >
                                  {getSelectedDateActivity().diet?.macros.carbs}
                                  G
                                </Badge>
                                <Badge
                                  variant="secondary"
                                  className="bg-yellow-600 text-white text-xs"
                                >
                                  {getSelectedDateActivity().diet?.macros.fat}L
                                </Badge>
                              </div>

                              <div className="space-y-2">
                                {getSelectedDateActivity().diet?.meals.map(
                                  (meal, idx) => (
                                    <div
                                      key={idx}
                                      className={`bg-gray-800 p-2 rounded text-sm ${
                                        meal.consumed
                                          ? "opacity-100"
                                          : "opacity-60"
                                      }`}
                                    >
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          <div
                                            className={`w-2 h-2 rounded-full ${
                                              meal.consumed
                                                ? "bg-green-500"
                                                : "bg-gray-500"
                                            }`}
                                          ></div>
                                          <span className="font-medium">
                                            {meal.name}
                                          </span>
                                          <span className="text-xs text-gray-400">
                                            {meal.time}
                                          </span>
                                        </div>
                                        <span className="text-xs text-gray-400">
                                          {meal.kcal} kcal
                                        </span>
                                      </div>
                                    </div>
                                  )
                                )}
                              </div>

                              {/* Progression de la journée */}
                              <div className="mt-3">
                                <div className="flex justify-between text-xs text-gray-400 mb-1">
                                  <span>Progression du jour</span>
                                  <span>
                                    {getSelectedDateActivity()
                                      .diet?.meals.filter((m) => m.consumed)
                                      .reduce((acc, m) => acc + m.kcal, 0)}{" "}
                                    /{" "}
                                    {getSelectedDateActivity().diet?.totalKcal}{" "}
                                    kcal
                                  </span>
                                </div>
                                <Progress
                                  value={
                                    ((getSelectedDateActivity()
                                      .diet?.meals.filter((m) => m.consumed)
                                      .reduce((acc, m) => acc + m.kcal, 0) ||
                                      0) /
                                      (getSelectedDateActivity().diet
                                        ?.totalKcal || 1)) *
                                    100
                                  }
                                  className="h-2"
                                />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-600">
                        <UtensilsCrossed className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                        <p>Aucun programme nutritionnel suivi ce jour</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Instructions pour le coach */}
              <Card className="border-red-200 bg-red-50">
                <CardContent className="p-4">
                  <div className="text-red-600 space-y-2 text-sm">
                    <p className="font-medium">💡 Instructions du système :</p>
                    <ul className="space-y-1 pl-4">
                      <li>
                        • Cliquez sur une date pour voir l'historique détaillé
                      </li>
                      <li>
                        • Les points verts indiquent les jours d'entraînement
                      </li>
                      <li>
                        • Les points bleus indiquent le suivi nutritionnel
                      </li>
                      <li>
                        • Utilisez les vues mensuelle/hebdomadaire pour naviguer
                      </li>
                      <li>
                        • Toutes les données sont synchronisées avec l'app
                        client
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* ONGLET ENTRAINEMENT */}
          {activeTab === "ENTRAINEMENT" && (
            <div className="space-y-6">
              {/* Sélecteur de programme amélioré */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Label className="text-base font-medium">
                    Programmes d'entraînement enregistrés :
                  </Label>
                  <Select
                    value={selectedTrainingProgram}
                    onValueChange={setSelectedTrainingProgram}
                  >
                    <SelectTrigger className="w-80">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {trainingPrograms.map((program) => (
                        <SelectItem key={program.id} value={program.id}>
                          <div className="flex flex-col">
                            <span>{program.name}</span>
                            <span className="text-xs text-gray-500">
                              {program.level} • {program.sessionsPerWeek}{" "}
                              séances/sem
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsAddProgramModalOpen(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Nouveau
                </Button>
              </div>

              {/* Carte du programme améliorée */}
              <Card className="bg-black text-white border-black">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div>
                        <CardTitle className="text-white">
                          {getCurrentProgram("training").name}
                        </CardTitle>
                        <p className="text-gray-300 text-sm mt-1">
                          {getCurrentProgram("training").description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-gray-800"
                        onClick={() => setIsEditProgramModalOpen(true)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-gray-800"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-gray-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 mt-4">
                    <div className="text-sm">
                      <span className="text-gray-400">Séances: </span>
                      <span className="text-white">
                        {getCurrentProgram("training").sessionsPerWeek}/semaine
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-400">Durée: </span>
                      <span className="text-white">
                        {getCurrentProgram("training").duration}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-400">Niveau: </span>
                      <span className="text-white">
                        {getCurrentProgram("training").level}
                      </span>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Sessions du programme améliorées */}
              <div className="space-y-4">
                {getCurrentProgram("training").sessions.map(
                  (session, sessionIndex) => (
                    <Card key={sessionIndex} className="border-gray-200">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-base font-medium">
                              {session.day} • {session.name}
                            </CardTitle>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                              <span>⏱️ {session.duration}</span>
                              <span>
                                💪 {session.exercises.length} exercices
                              </span>
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedSessionIndex(sessionIndex);
                              setIsAddExerciseModalOpen(true);
                            }}
                          >
                            <Plus className="w-4 h-4 mr-2" />
                            Exercice
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {session.exercises.map((exercise, exerciseIndex) => (
                            <div
                              key={exerciseIndex}
                              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-lg">
                                  {exercise.thumbnail}
                                </span>
                                <div className="flex-1">
                                  <div className="flex items-center gap-3">
                                    <div className="font-medium">
                                      {exercise.name}
                                    </div>
                                    <Badge
                                      variant="secondary"
                                      className="text-xs"
                                    >
                                      {exercise.sets}
                                    </Badge>
                                  </div>
                                  <div className="text-sm text-gray-600 mt-1">
                                    {exercise.weight} • Repos: {exercise.rest}
                                  </div>
                                  {exercise.notes && (
                                    <div className="text-xs text-gray-500 mt-1 italic">
                                      {exercise.notes}
                                    </div>
                                  )}
                                </div>
                              </div>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )
                )}
              </div>
            </div>
          )}

          {/* ONGLET ALIMENTATION */}
          {activeTab === "ALIMENTATION" && (
            <div className="space-y-6">
              {/* Sélecteur de programme amélioré */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Label className="text-base font-medium">
                    Programmes alimentaires enregistrés :
                  </Label>
                  <Select
                    value={selectedNutritionProgram}
                    onValueChange={setSelectedNutritionProgram}
                  >
                    <SelectTrigger className="w-80">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {nutritionPrograms.map((program) => (
                        <SelectItem key={program.id} value={program.id}>
                          <div className="flex flex-col">
                            <span>{program.name}</span>
                            <span className="text-xs text-gray-500">
                              {program.calories} kcal • {program.description}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsAddMealModalOpen(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Nouveau
                </Button>
              </div>

              {/* Carte du programme améliorée */}
              <Card className="bg-black text-white border-black">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div>
                        <CardTitle className="text-white flex items-center gap-3">
                          {getCurrentProgram("nutrition").name}
                          <span className="text-lg">
                            {getCurrentProgram("nutrition").calories} kcal
                          </span>
                        </CardTitle>
                        <p className="text-gray-300 text-sm mt-1">
                          {getCurrentProgram("nutrition").description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-gray-800"
                        onClick={() => setIsEditNutritionModalOpen(true)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-gray-800"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-gray-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <Badge
                      variant="secondary"
                      className="bg-blue-600 text-white"
                    >
                      {getCurrentProgram("nutrition").macros.protein}P
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-green-600 text-white"
                    >
                      {getCurrentProgram("nutrition").macros.carbs}G
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-yellow-600 text-white"
                    >
                      {getCurrentProgram("nutrition").macros.fat}L
                    </Badge>
                  </div>
                </CardHeader>
              </Card>

              {/* Explication des macros */}
              <p className="text-sm text-gray-600">
                P = Protéine G = Glucide L = Lipide
              </p>

              {/* Repas améliorés */}
              <div className="space-y-4">
                {getCurrentProgram("nutrition").meals.map((meal, mealIndex) => (
                  <Card key={mealIndex} className="border-gray-200">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <div>
                            <CardTitle className="text-base flex items-center gap-3">
                              {meal.name}
                              <Badge variant="outline" className="text-xs">
                                {meal.time}
                              </Badge>
                            </CardTitle>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-sm text-gray-600">
                                {meal.calories} kcal
                              </span>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">
                                  {meal.macros.protein}P
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {meal.macros.carbs}G
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {meal.macros.fat}L
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Plus className="w-4 h-4 mr-2" />
                          Aliment
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {meal.foods.map((food, foodIndex) => (
                          <div
                            key={foodIndex}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-3">
                                <span className="font-medium">{food.name}</span>
                                <span className="text-gray-600">
                                  {food.quantity}
                                </span>
                                <Badge variant="outline" className="text-xs">
                                  {food.kcal} kcal
                                </Badge>
                              </div>
                              <div className="text-sm text-gray-600 mt-1">
                                {food.protein}P • {food.carbs}G • {food.fat}L
                              </div>
                            </div>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ONGLET OBJECTIFS */}
          {activeTab === "OBJECTIFS" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Colonne 1 - MENSURATIONS */}
              <Card className="border-2 border-black">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    MENSURATIONS
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Graphique amélioré */}
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                          data={measurementData}
                          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#f0f0f0"
                          />
                          <XAxis
                            dataKey="date"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 11, fill: "#666" }}
                          />
                          <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 11, fill: "#666" }}
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Line
                            type="monotone"
                            dataKey="neck"
                            stroke={measurementColors.neck}
                            strokeWidth={3}
                            dot={{
                              fill: measurementColors.neck,
                              strokeWidth: 2,
                              r: 5,
                            }}
                            activeDot={{ r: 7, stroke: measurementColors.neck }}
                          />
                          <Line
                            type="monotone"
                            dataKey="hips"
                            stroke={measurementColors.hips}
                            strokeWidth={3}
                            dot={{
                              fill: measurementColors.hips,
                              strokeWidth: 2,
                              r: 5,
                            }}
                            activeDot={{ r: 7, stroke: measurementColors.hips }}
                          />
                          <Line
                            type="monotone"
                            dataKey="weight"
                            stroke={measurementColors.weight}
                            strokeWidth={3}
                            dot={{
                              fill: measurementColors.weight,
                              strokeWidth: 2,
                              r: 5,
                            }}
                            activeDot={{
                              r: 7,
                              stroke: measurementColors.weight,
                            }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Texte explicatif */}
                    <p className="text-xs text-gray-600">
                      y = cm ; x = date (dd/mm/yy) + poids du jour
                    </p>

                    {/* Légende améliorée */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-700">
                            tour de cou :
                          </span>
                          <div
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: measurementColors.neck }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">-2cm</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-700">
                            tour de hanche :
                          </span>
                          <div
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: measurementColors.hips }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">-4cm</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-700">poids :</span>
                          <div
                            className="w-4 h-4 rounded"
                            style={{
                              backgroundColor: measurementColors.weight,
                            }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">-4kg</span>
                      </div>
                    </div>

                    {/* Petit texte de référence */}
                    <p className="text-xs text-gray-500 italic">
                      voir toutes les mensurations à tracker dans le figma
                      section objectifs-measurements
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Colonne 2 - MEDIAS */}
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    MEDIAS
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Message de bienvenue */}

                    {/* Date en grand */}
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gray-900">
                        28/05
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        Dernières photos de progression
                      </p>
                    </div>

                    {/* Photos avec bouton d'ajout */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center relative group">
                        <div className="text-gray-400">
                          <Camera className="w-8 h-8" />
                        </div>
                        <Button
                          size="sm"
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          variant="secondary"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Face
                        </Button>
                      </div>
                      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center relative group">
                        <div className="text-gray-400">
                          <Camera className="w-8 h-8" />
                        </div>
                        <Button
                          size="sm"
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          variant="secondary"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Profil
                        </Button>
                      </div>
                      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center relative group">
                        <div className="text-gray-400">
                          <Camera className="w-8 h-8" />
                        </div>
                        <Button
                          size="sm"
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          variant="secondary"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Dos
                        </Button>
                      </div>
                    </div>

                    {/* Mini calendrier */}
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-medium">Mai 2024</h4>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                          >
                            <ChevronLeft className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                          >
                            <ChevronRight className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-xs text-center">
                        {["L", "M", "M", "J", "V", "S", "D"].map((day, idx) => (
                          <div
                            key={idx}
                            className="p-1 font-medium text-gray-500"
                          >
                            {day}
                          </div>
                        ))}
                        {/* Quelques jours d'exemple */}
                        {Array.from({ length: 31 }, (_, i) => i + 1).map(
                          (day) => (
                            <div
                              key={day}
                              className={`p-1 hover:bg-blue-100 rounded cursor-pointer ${
                                day === 28
                                  ? "bg-blue-500 text-white"
                                  : [15, 22].includes(day)
                                  ? "bg-green-100 text-green-700"
                                  : ""
                              }`}
                            >
                              {day}
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Colonne 3 - PERFORMANCES */}
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    PERFORMANCES
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {exerciseHistory.map((exercise, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-lg overflow-hidden"
                      >
                        <Collapsible
                          open={expandedExercises[index]}
                          onOpenChange={() => toggleExercise(index)}
                        >
                          <CollapsibleTrigger className="w-full">
                            <div className="flex items-center justify-between p-3 hover:bg-gray-50">
                              <div className="flex items-center gap-3">
                                <span className="text-lg">
                                  {exercise.thumbnail}
                                </span>
                                <div className="text-left">
                                  <div className="font-medium text-gray-900">
                                    {exercise.name}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    {exercise.category}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">
                                  {exercise.records.length} PR
                                </Badge>
                                {expandedExercises[index] ? (
                                  <ChevronUp className="w-4 h-4" />
                                ) : (
                                  <ChevronDown className="w-4 h-4" />
                                )}
                              </div>
                            </div>
                          </CollapsibleTrigger>
                          <CollapsibleContent>
                            <div className="px-3 pb-3 space-y-3 border-t border-gray-100">
                              {exercise.records.length > 0 ? (
                                exercise.records.map((record, recordIndex) => (
                                  <div
                                    key={recordIndex}
                                    className="flex justify-between items-start py-2 text-sm"
                                  >
                                    <div>
                                      <div className="font-medium">
                                        {record.performance}
                                      </div>
                                      <div className="text-xs text-gray-500">
                                        {record.notes}
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <div className="text-gray-600">
                                        {record.date}
                                      </div>
                                      <div className="text-xs text-gray-500">
                                        RPE: {record.rpe}/10
                                      </div>
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <p className="text-sm text-gray-500 italic py-2">
                                  Aucune donnée disponible
                                </p>
                              )}
                            </div>
                          </CollapsibleContent>
                        </Collapsible>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
