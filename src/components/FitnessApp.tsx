import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Edit, 
  Download, 
  Trash2,
  Calendar,
  TrendingUp
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

// Mock data for measurements chart
const measurementData = [
  { date: '01/04', neck: 38, waist: 85, weight: 75 },
  { date: '08/04', neck: 37, waist: 84, weight: 74 },
  { date: '15/04', neck: 37, waist: 83, weight: 73 },
  { date: '22/04', neck: 36, waist: 82, weight: 72 },
  { date: '29/04', neck: 36, waist: 81, weight: 71 },
];

// Mock data for exercises
const exerciseHistory = [
  {
    name: "Développé Militaire",
    thumbnail: "💪",
    performance: "20×15",
    date: "25/02/25"
  },
  {
    name: "Développé Militaire", 
    thumbnail: "💪",
    performance: "50×8",
    date: "12/01/25"
  },
  {
    name: "Développé Militaire",
    thumbnail: "💪", 
    performance: "80×1",
    date: "06/06/25"
  },
  {
    name: "Pompes sur une jambe",
    thumbnail: "🤸",
    performance: "15×3",
    date: "20/03/25"
  }
];

// Mock data for nutrition program
const nutritionProgram = {
  name: "Création IA 1",
  totalCalories: 3000,
  macros: { protein: 175, carbs: 350, fat: 100 },
  meals: [
    {
      name: "Breakfast",
      calories: 750,
      macros: { protein: 20, carbs: 40, fat: 35 },
      foods: [
        { name: "Bananes", quantity: "3 un", protein: 10, carbs: 20, fat: 30 },
        { name: "Poulet", quantity: "200 gr", protein: 10, carbs: 20, fat: 5 }
      ]
    },
    {
      name: "Snack",
      calories: 500,
      macros: { protein: 20, carbs: 40, fat: 35 },
      foods: [
        { name: "Aliment A", quantity: "100 gr", protein: 15, carbs: 25, fat: 10 },
        { name: "Aliment B", quantity: "150 gr", protein: 5, carbs: 15, fat: 25 }
      ]
    }
  ]
};

// Mock data for training program
const trainingProgram = {
  name: "Specialization program",
  sessionsPerWeek: 2,
  sessions: [
    {
      day: "Lundi",
      name: "Glutes",
      exercises: [
        { name: "Développé Couché", sets: "3 x 6-10", thumbnail: "🏋️" },
        { name: "Développé Militaire", sets: "3 x 8-12", thumbnail: "💪" }
      ]
    },
    {
      day: "Mercredis", 
      name: "Back and arms",
      exercises: [
        { name: "Yates Row", sets: "3 x 5-10", thumbnail: "🚣" },
        { name: "Curl Biceps", sets: "3 x 12-15", thumbnail: "💪" }
      ]
    }
  ]
};

export function FitnessApp() {
  const [activeTab, setActiveTab] = useState("daily-log");
  const [selectedMonth, setSelectedMonth] = useState("Avril, 24");
  const [selectedDate, setSelectedDate] = useState("28/05");
  const [showNeckMeasure, setShowNeckMeasure] = useState(true);
  const [showWaistMeasure, setShowWaistMeasure] = useState(true);
  const [selectedNutritionProgram, setSelectedNutritionProgram] = useState("creation-ia-1");
  const [selectedTrainingProgram, setSelectedTrainingProgram] = useState("specialization");

  const tabs = [
    { id: "daily-log", label: "DAILY LOG DU CLIENT" },
    { id: "alimentation", label: "ALIMENTATION" },
    { id: "entrainement", label: "ENTRAÎNEMENT" },
    { id: "objectifs", label: "OBJECTIFS" }
  ];

  const renderDailyLogTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Section MENSURATIONS */}
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="text-lg">Mensurations</CardTitle>
          <div className="flex gap-2 mt-4">
            <Button
              variant={showNeckMeasure ? "default" : "outline"}
              size="sm"
              onClick={() => setShowNeckMeasure(!showNeckMeasure)}
              className="text-xs"
            >
              Tour de cou
            </Button>
            <Button
              variant={showWaistMeasure ? "default" : "outline"}
              size="sm"
              onClick={() => setShowWaistMeasure(!showWaistMeasure)}
              className="text-xs"
            >
              Tour de hanche
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={measurementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" className="text-xs" />
                <YAxis className="text-xs" />
                {showNeckMeasure && <Line type="monotone" dataKey="neck" stroke="#fbbf24" strokeWidth={2} />}
                {showWaistMeasure && <Line type="monotone" dataKey="waist" stroke="#10b981" strokeWidth={2} />}
                <Line type="monotone" dataKey="weight" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            Suivi des mesures dans la section objectifs-mesurements
          </div>
        </CardContent>
      </Card>

      {/* Section MEDIAS */}
      <Card className="lg:col-span-1">
        <CardHeader>
          <div className="text-lg font-semibold mb-2">Bienvenue, George</div>
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Avril, 24">Avril, 24</SelectItem>
              <SelectItem value="Mai, 24">Mai, 24</SelectItem>
              <SelectItem value="Juin, 24">Juin, 24</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          {/* Weekly Calendar */}
          <div className="grid grid-cols-7 gap-1 mb-4">
            {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day, index) => (
              <div key={day} className="text-center text-xs text-gray-600 p-1">{day}</div>
            ))}
            {[13, 14, 15, 16, 17, 18, 19].map((date) => (
              <div
                key={date}
                className={`text-center p-2 text-sm rounded ${
                  date === 16 ? 'bg-black text-white' : 'hover:bg-gray-100'
                }`}
              >
                {date}
              </div>
            ))}
          </div>
          
          {/* Date Navigation */}
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" size="sm">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="font-medium">{selectedDate}</span>
            <Button variant="ghost" size="sm">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Progress Photos */}
          <div className="grid grid-cols-3 gap-2">
            {['Face', 'Profil', 'Dos'].map((view) => (
              <div key={view} className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-8 h-8 bg-gray-300 rounded-full mx-auto mb-1"></div>
                  <div className="text-xs text-gray-600">{view}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Section PERFORMANCES */}
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="text-lg">Performances</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {exerciseHistory.map((exercise, index) => (
              <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                <div className="text-2xl">{exercise.thumbnail}</div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{exercise.name}</div>
                  <div className="text-sm text-gray-600">{exercise.performance}</div>
                  <div className="text-xs text-gray-500">{exercise.date}</div>
                </div>
                <Select>
                  <SelectTrigger className="w-20 h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="view">Voir</SelectItem>
                    <SelectItem value="edit">Modifier</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAlimentationTab = () => (
    <div className="space-y-6">
      {/* Program Selection */}
      <div className="flex items-center gap-4">
        <Select value={selectedNutritionProgram} onValueChange={setSelectedNutritionProgram}>
          <SelectTrigger className="w-64">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="creation-ia-1">Création IA 1</SelectItem>
            <SelectItem value="creation-ia-2">Création IA 2</SelectItem>
            <SelectItem value="custom-plan">Plan personnalisé</SelectItem>
          </SelectContent>
        </Select>
        
        {/* Coach Controls */}
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="text-red-600 border-red-200">
            <Plus className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" className="text-red-600 border-red-200">
            <Edit className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" className="text-red-600 border-red-200">
            <Download className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" className="text-red-600 border-red-200">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Program Card */}
      <Card className="bg-black text-white">
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-2">{nutritionProgram.name}</h3>
          <div className="text-lg mb-4">{nutritionProgram.totalCalories} kcal</div>
          <div className="flex gap-3">
            <Badge variant="secondary" className="bg-blue-600 text-white hover:bg-blue-600">
              {nutritionProgram.macros.protein}P
            </Badge>
            <Badge variant="secondary" className="bg-green-600 text-white hover:bg-green-600">
              {nutritionProgram.macros.carbs}G
            </Badge>
            <Badge variant="secondary" className="bg-orange-600 text-white hover:bg-orange-600">
              {nutritionProgram.macros.fat}L
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Meals List */}
      <div className="space-y-4">
        {nutritionProgram.meals.map((meal, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <h4 className="font-semibold">{meal.name}</h4>
                <span className="text-sm text-gray-600">
                  {meal.calories} kcal - {meal.macros.protein}P, {meal.macros.carbs}G, {meal.macros.fat}L
                </span>
              </div>
              <div className="space-y-2">
                {meal.foods.map((food, foodIndex) => (
                  <div key={foodIndex} className="flex items-center justify-between text-sm">
                    <span className="font-medium">{food.name} : {food.quantity}</span>
                    <span className="text-gray-600">
                      {food.protein}P, {food.carbs}G, {food.fat}L
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderEntrainementTab = () => (
    <div className="space-y-6">
      {/* Program Selection */}
      <div className="flex items-center gap-4">
        <Select value={selectedTrainingProgram} onValueChange={setSelectedTrainingProgram}>
          <SelectTrigger className="w-64">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="specialization">Specialization program</SelectItem>
            <SelectItem value="strength">Strength program</SelectItem>
            <SelectItem value="endurance">Endurance program</SelectItem>
          </SelectContent>
        </Select>
        
        {/* Coach Controls */}
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="text-red-600 border-red-200">
            <Plus className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" className="text-red-600 border-red-200">
            <Edit className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" className="text-red-600 border-red-200">
            <Download className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" className="text-red-600 border-red-200">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Program Card */}
      <Card className="bg-black text-white">
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-2">{trainingProgram.name}</h3>
          <div className="text-lg">{trainingProgram.sessionsPerWeek} séances par semaine</div>
        </CardContent>
      </Card>

      {/* Sessions List */}
      <div className="space-y-4">
        {trainingProgram.sessions.map((session, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <h4 className="font-semibold mb-3">{session.day} • {session.name}</h4>
              <div className="space-y-3">
                {session.exercises.map((exercise, exerciseIndex) => (
                  <div key={exerciseIndex} className="flex items-center gap-3 p-3 border rounded-lg">
                    <div className="text-xl">{exercise.thumbnail}</div>
                    <div className="flex-1">
                      <div className="font-medium">{exercise.name}</div>
                      <div className="text-sm text-gray-600">{exercise.sets}</div>
                    </div>
                    {/* Actions */}
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="p-1.5 h-8 w-8 hover:bg-blue-50 text-blue-600"
                        title="Éditer"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="p-1.5 h-8 w-8 hover:bg-red-50 text-red-600"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderObjectifsTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Entraînement Column */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Entraînement du jour du client
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Training Program Card */}
          <Card className="bg-black text-white mb-4">
            <CardContent className="p-4">
              <div className="font-semibold">{trainingProgram.name}</div>
              <div className="text-sm">{trainingProgram.sessionsPerWeek} séances par semaine</div>
            </CardContent>
          </Card>

          {/* Exercise Details */}
          <div className="space-y-3">
            <div className="p-3 border rounded-lg">
              <div className="font-medium">Développé Militaire : 120</div>
              <div className="text-sm text-gray-600">est exécuté dans difficile</div>
            </div>
            <div className="p-3 border rounded-lg">
              <div className="font-medium">150</div>
              <div className="text-sm text-gray-600">Basique en bas du dos</div>
            </div>
            <div className="p-3 border rounded-lg">
              <div className="font-medium">Yates Row : 3 × 5-10</div>
              <div className="text-sm text-gray-600">Ajouté en commentaire</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Diète Column */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Diète du jour du client
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Nutrition Program Card */}
          <Card className="bg-black text-white mb-4">
            <CardContent className="p-4">
              <div className="font-semibold">{nutritionProgram.name}</div>
              <div className="text-sm">{nutritionProgram.totalCalories} kcal</div>
              <div className="flex gap-2 mt-2">
                <Badge variant="secondary" className="bg-blue-600 text-white hover:bg-blue-600 text-xs">
                  {nutritionProgram.macros.protein}P
                </Badge>
                <Badge variant="secondary" className="bg-green-600 text-white hover:bg-green-600 text-xs">
                  {nutritionProgram.macros.carbs}G
                </Badge>
                <Badge variant="secondary" className="bg-orange-600 text-white hover:bg-orange-600 text-xs">
                  {nutritionProgram.macros.fat}L
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Meal Details */}
          <div className="space-y-3">
            {nutritionProgram.meals.map((meal, index) => (
              <div key={index} className="p-3 border rounded-lg">
                <div className="font-medium mb-1">{meal.name}</div>
                <div className="text-sm text-gray-600 mb-2">
                  {meal.macros.protein}P, {meal.macros.carbs}G, {meal.macros.fat}L
                </div>
                <div className="text-xs text-gray-500">
                  {meal.foods.map(food => `${food.name} ${food.quantity}`).join(', ')}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "daily-log":
        return renderDailyLogTab();
      case "alimentation":
        return renderAlimentationTab();
      case "entrainement":
        return renderEntrainementTab();
      case "objectifs":
        return renderObjectifsTab();
      default:
        return renderDailyLogTab();
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-black text-black'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto p-6">
        {renderTabContent()}
      </div>
    </div>
  );
}