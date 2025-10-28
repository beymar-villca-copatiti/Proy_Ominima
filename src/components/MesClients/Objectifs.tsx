import {
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Plus,
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "./../ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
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
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./../ui/collapsible";
import React, { useEffect, useState } from "react";
import { useMeasurement } from "../../hooks/useMeasurement";
import { progress_photos, workout_excesises } from "../../types/types";
import { useMedia } from "../../hooks/useMedias";
import { usePerformance } from "../../hooks/usePerformance";

interface Props {
  id_user: string;
}

export const Objecifits: React.FC<Props> = ({ id_user }) => {
  const { measurement } = useMeasurement(id_user);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const { media } = useMedia(id_user);
  const { exercises, loading: exercisesLoading } = usePerformance(id_user);

  const [expandedExercises, setExpandedExercises] = useState<{
    [key: number]: boolean;
  }>({});

  const [photos] = useState<progress_photos[]>([]);

  const groupedExercises: Record<string, workout_excesises[]> =
    exercises && exercises.length > 0
      ? exercises.reduce((acc, exercise) => {
          if (!acc[exercise.exercise_name]) {
            acc[exercise.exercise_name] = [];
          }
          acc[exercise.exercise_name].push(exercise);
          return acc;
        }, {} as Record<string, workout_excesises[]>)
      : ({} as Record<string, workout_excesises[]>);

  const exerciseHistory = Object.entries(
    groupedExercises as Record<string, workout_excesises[]>
  ).map(([name, exerciseRecords]) => ({
    exercise_name: name,
    exercise_image: exerciseRecords[0]?.exercise_image || "",
    muscle_group: exerciseRecords[0]?.muscle_group || "",
    sets_target: exerciseRecords[0]?.sets_target || 0,
    reps_target: exerciseRecords[0]?.reps_target || 0,
    exerciseRecords: exerciseRecords.sort(
      (a, b) =>
        new Date(b.completed_date).getTime() -
        new Date(a.completed_date).getTime()
    ),
  }));

  const toggleExercise = (index: number) => {
    setExpandedExercises((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const parseLocalDate = (dateString: string): Date => {
    const [year, month, day] = dateString.split("T")[0].split("-").map(Number);
    return new Date(year, month - 1, day);
  };

  const getDaysWithPhotos = () => {
    const daysSet = new Set<number>();

    media.forEach((photo) => {
      try {
        const photoDate = parseLocalDate(photo.progress_date);

        if (
          photoDate.getMonth() === currentMonth.getMonth() &&
          photoDate.getFullYear() === currentMonth.getFullYear()
        ) {
          daysSet.add(photoDate.getDate());
        }
      } catch (error) {}
    });
    return daysSet;
  };

  const getPhotosForDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const dateStr = `${year}-${month}-${day}`;

    const filtered = media.filter((photo) => {
      const photoDateStr = photo.progress_date?.split("T")[0];

      return photoDateStr === dateStr;
    });

    return filtered;
  };

  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const adjustedStart = startingDayOfWeek === 0 ? 7 : startingDayOfWeek - 1;

    return { daysInMonth, adjustedStart };
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    );
  };

  const goToNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    );
  };

  const handleDateClick = (day: number) => {
    const selected = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );

    setSelectedDate(selected);
  };

  const daysWithPhotos = getDaysWithPhotos();
  const { daysInMonth, adjustedStart } = getDaysInMonth();
  const selectedPhotos = selectedDate ? getPhotosForDate(selectedDate) : [];
  const today = new Date();
  const isToday = (day: number) => {
    return (
      day === today.getDate() &&
      currentMonth.getMonth() === today.getMonth() &&
      currentMonth.getFullYear() === today.getFullYear()
    );
  };

  const chartData = measurement
    .sort(
      (a, b) =>
        new Date(a.measure_date).getTime() - new Date(b.measure_date).getTime()
    )
    .map((m) => ({
      //date: new Date(m.measure_date).toLocaleDateString("fr-FR"),
      date: m.measure_date.split("T")[0].split("-").reverse().join("/"),
      neck_active: m.neck_active,
      neck: m.neck_active ? m.neck : null,
      hips: m.hips,
      weight: m.weight,
    }));

  const calculateProgress = () => {
    if (!measurement || measurement.length === 0) {
      return { neck: 0, hips: 0, weight: 0 };
    }

    const validMeasurements = measurement.filter((m) => m.measure_date);

    if (validMeasurements.length < 2) {
      return { neck: 0, hips: 0, weight: 0 };
    }

    const sorted = [...validMeasurements].sort(
      (a, b) =>
        new Date(a.measure_date).getTime() - new Date(b.measure_date).getTime()
    );

    const first = sorted[0];
    const last = sorted[sorted.length - 1];

    if (!first || !last) {
      return { neck: 0, hips: 0, weight: 0 };
    }

    const neckProgress =
      first.neck_active && last.neck_active && first.neck && last.neck
        ? first.neck - last.neck
        : 0;

    const hipsProgress = first.hips && last.hips ? first.hips - last.hips : 0;

    const weightProgress =
      first.weight && last.weight ? first.weight - last.weight : 0;

    return {
      neck: neckProgress,
      hips: hipsProgress,
      weight: weightProgress,
    };
  };

  const progress = calculateProgress();

  const measurementColors = {
    neck: "#FACC15",
    hips: "#22C55E",
    weight: "#DC2626",
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.dataKey === "neck" && "Tour de cou"}
              {entry.dataKey === "hips" && "Tour de hanche"}
              {entry.dataKey === "weight" && "Poids"}: {entry.value}
              {entry.dataKey === "weight" ? " kg" : " cm"}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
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
                  data={chartData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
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
                    activeDot={{ r: 7, stroke: measurementColors.weight }}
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
                  <span className="text-sm text-gray-700">tour de cou :</span>
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: measurementColors.neck }}
                  ></div>
                </div>
                <span className="text-sm font-medium">
                  {progress.neck > 0 ? "-" : progress.neck < 0 ? "+" : ""}
                  {Math.abs(progress.neck).toFixed(1)}cm
                </span>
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
                <span className="text-sm font-medium">
                  {progress.hips > 0 ? "-" : progress.hips < 0 ? "+" : ""}
                  {Math.abs(progress.neck).toFixed(1)}cm
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-700">poids :</span>
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: measurementColors.weight }}
                  ></div>
                </div>
                <span className="text-sm font-medium">
                  {progress.weight > 0 ? "-" : progress.weight < 0 ? "+" : ""}
                  {Math.abs(progress.neck).toFixed(1)}kg
                </span>
              </div>
            </div>

            {/* Petit texte de référence */}
            <p className="text-xs text-gray-500 italic">
              voir toutes les mensurations à tracker dans le figma section
              objectifs-measurements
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
                {selectedDate
                  ? selectedDate.toLocaleDateString("fr-FR", {
                      day: "2-digit",
                      month: "2-digit",
                    })
                  : "--/--"}
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Dernières photos de progression.
                {selectedPhotos.length > 0
                  ? `${selectedPhotos.length} photo(s) de progression. `
                  : " Aucune photo pour cette date"}
              </p>
            </div>

            {/* Photos avec bouton d'ajout */}
            <div className="grid grid-cols-3 gap-2">
              {selectedPhotos.length > 0 ? (
                <>
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center relative group">
                    {selectedPhotos[0].photo_face ? (
                      <img src={selectedPhotos[0].photo_face} />
                    ) : (
                      <Camera className="w-8 h-8" />
                    )}

                    <Button
                      size="sm"
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black/50"
                      variant="secondary"
                    >
                      {selectedPhotos[0].photo_face ? "Changer" : "Ajouter"}{" "}
                      Face
                    </Button>
                  </div>
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center relative group">
                    {selectedPhotos[0].photo_face ? (
                      <img src={selectedPhotos[0].photo_profile} />
                    ) : (
                      <Camera className="w-8 h-8" />
                    )}

                    <Button
                      size="sm"
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      variant="secondary"
                    >
                      {selectedPhotos[0].photo_profile ? "Changer" : "Ajouter"}{" "}
                      Profil
                    </Button>
                  </div>
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center relative group">
                    {selectedPhotos[0].photo_face ? (
                      <img src={selectedPhotos[0].photo_side} />
                    ) : (
                      <Camera className="w-8 h-8" />
                    )}

                    <Button
                      size="sm"
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      variant="secondary"
                    >
                      {selectedPhotos[0].photo_side ? "Changer" : "Ajouter"} Dos
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center relative group">
                    <div className="text-gray-400">
                      <Camera className="w-8 h-8" />
                    </div>
                    <Button
                      size="sm"
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      variant="secondary"
                    >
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
                      Dos
                    </Button>
                  </div>
                </>
              )}
            </div>

            {/* Mini calendrier */}
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium">
                  {currentMonth.toLocaleDateString("fr-FR", {
                    month: "long",
                    year: "numeric",
                  })}
                </h4>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={goToPreviousMonth}
                  >
                    <ChevronLeft className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={goToNextMonth}
                  >
                    <ChevronRight className="w-3 h-3" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-xs text-center">
                {["L", "M", "M", "J", "V", "S", "D"].map((day, idx) => (
                  <div key={idx} className="p-1 font-medium text-gray-500">
                    {day}
                  </div>
                ))}

                {/* Espacios vacíos antes del primer día */}
                {Array.from({ length: adjustedStart }).map((_, idx) => (
                  <div key={`empty-${idx}`} className="p-1"></div>
                ))}

                {/* Días del mes */}
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                  (day) => {
                    const hasPhotos = daysWithPhotos.has(day);
                    const isSelectedDay =
                      selectedDate?.getDate() === day &&
                      selectedDate?.getMonth() === currentMonth.getMonth() &&
                      selectedDate?.getFullYear() ===
                        currentMonth.getFullYear();
                    const isTodayDay = isToday(day);

                    return (
                      <div
                        key={day}
                        onClick={() => handleDateClick(day)}
                        className={`p-1 rounded cursor-pointer transition-colors ${
                          isSelectedDay
                            ? "bg-blue-500 text-white font-bold"
                            : hasPhotos
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : isTodayDay
                            ? "bg-gray-200 font-medium hover:bg-gray-300"
                            : "hover:bg-blue-50"
                        }`}
                      >
                        {day}
                      </div>
                    );
                  }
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
          {exercisesLoading ? (
            <p className="text-sm text-gray-500">Chargement...</p>
          ) : exerciseHistory.length === 0 ? (
            <p className="text-sm text-gray-500 italic">
              Aucun exercice enregistré
            </p>
          ) : (
            <div className="space-y-3">
              {exerciseHistory.map((exercise, index) => (
                <>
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
                                {exercise.exercise_image ? (
                                  <img
                                    src={exercise.exercise_image}
                                    alt={exercise.exercise_name}
                                    className="w-12 h-12 object-cover rounded"
                                  />
                                ) : (
                                  <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
                                    <span className="text-gray-400 text-xs">
                                      No img
                                    </span>
                                  </div>
                                )}
                                <div className="text-left">
                                  <div className="font-medium text-gray-900">
                                    {exercise.exercise_name}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    {exercise.muscle_group}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">
                                  {exercise.exerciseRecords.length} PR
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
                              {exercise.exerciseRecords.length > 0 ? (
                                exercise.exerciseRecords.map(
                                  (record, recordIndex) => (
                                    <div
                                      key={recordIndex}
                                      className="flex justify-between items-start py-2 text-sm"
                                    >
                                      <div>
                                        <div className="font-medium">
                                          {record.sets_target} sets x{" "}
                                          {record.reps_target} reps
                                        </div>
                                        {record.exercise_comments && (
                                          <div className="text-xs text-gray-500 mt-1">
                                            {record.exercise_comments}
                                          </div>
                                        )}
                                      </div>
                                      <div className="text-right">
                                        <div className="text-gray-600">
                                          {new Date(
                                            record.completed_date
                                          ).toLocaleDateString("fr-FR")}
                                        </div>
                                        {record.is_personal_record && (
                                          <Badge
                                            variant="default"
                                            className="text-xs mt-1"
                                          >
                                            Sets
                                          </Badge>
                                        )}
                                      </div>
                                    </div>
                                  )
                                )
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
                </>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
