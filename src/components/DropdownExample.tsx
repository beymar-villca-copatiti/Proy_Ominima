import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ActionDropdown } from "./ActionDropdown";
import { Button } from "./ui/button";
import { Dumbbell, UtensilsCrossed, Plus } from "lucide-react";

export function DropdownExample() {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  // Fonction pour gérer l'ouverture exclusive des dropdowns
  const handleDropdownChange = (dropdownId: string, isOpen: boolean) => {
    if (isOpen) {
      setOpenDropdownId(dropdownId);
    } else if (openDropdownId === dropdownId) {
      setOpenDropdownId(null);
    }
  };

  const handleTrainingAction = (action: string) => {
    console.log(`Action d'entraînement: ${action}`);
    setOpenDropdownId(null);
    // Ajouter ici la logique pour chaque action
  };

  const handleNutritionAction = (action: string) => {
    console.log(`Action de nutrition: ${action}`);
    setOpenDropdownId(null);
    // Ajouter ici la logique pour chaque action
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Section Entraînement */}
      <Card className="border border-gray-200">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-blue-600" />
              <CardTitle className="text-lg font-semibold">Entraînement</CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleTrainingAction('add-exercise')}
              >
                <Plus className="w-4 h-4 mr-2" />
                Ajouter
              </Button>
              <ActionDropdown
                type="training"
                onEdit={() => handleTrainingAction('edit')}
                onView={() => handleTrainingAction('view')}
                onDuplicate={() => handleTrainingAction('duplicate')}
                onDownload={() => handleTrainingAction('download')}
                onAdd={() => handleTrainingAction('add-exercise')}
                onDelete={() => handleTrainingAction('delete')}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">
            Programme de spécialisation force et volume
          </p>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Sessions/semaine:</span>
              <span className="font-medium">4</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Durée:</span>
              <span className="font-medium">12 semaines</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Niveau:</span>
              <span className="font-medium">Intermédiaire</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section Alimentation */}
      <Card className="border border-gray-200">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="w-5 h-5 text-green-600" />
              <CardTitle className="text-lg font-semibold">Alimentation</CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleNutritionAction('add-meal')}
              >
                <Plus className="w-4 h-4 mr-2" />
                Ajouter
              </Button>
              <ActionDropdown
                type="nutrition"
                onEdit={() => handleNutritionAction('edit')}
                onView={() => handleNutritionAction('view')}
                onDuplicate={() => handleNutritionAction('duplicate')}
                onDownload={() => handleNutritionAction('download')}
                onAdd={() => handleNutritionAction('add-meal')}
                onDelete={() => handleNutritionAction('delete')}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">
            Programme de perte de poids équilibré
          </p>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Calories/jour:</span>
              <span className="font-medium">2200 kcal</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Protéines:</span>
              <span className="font-medium">165g</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Glucides:</span>
              <span className="font-medium">220g</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Lipides:</span>
              <span className="font-medium">73g</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}