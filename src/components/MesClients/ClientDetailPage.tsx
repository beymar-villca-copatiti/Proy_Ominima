import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useClientDetail } from "../../hooks/useClientDetail";

import {
  ArrowLeft,
  Calendar,
  Dumbbell,
  UtensilsCrossed,
  Target,
  User,
  Euro,
} from "lucide-react";

import { Client } from "../../types/types";
import { DailyLog } from "./DailyLog/DailyLog";
import { Objecifits } from "./Objectifs";
import Loading from "../Loading/Loading";

interface ClientDetailPageProps {
  clientId: string;
  onBack: () => void;
}

export function ClientDetailPage({ clientId, onBack }: ClientDetailPageProps) {
  const { client, loading, error } = useClientDetail(clientId);
  const [activeTab, setActiveTab] = useState("DAILY LOG DU CLIENT");

  if (loading) {
    return (
      <>
        <Loading />
      </>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center">
        Error: {error}
      </div>
    );
  }

  if (!client) {
    return (
      <div className="flex-1 flex items-center justify-center">
        Client not found
      </div>
    );
  }

  const getAge = (birthDay?: string) => {
    if (!birthDay) return "N/A";
    const today = new Date();
    const birthDateObj = new Date(birthDay);
    let age = today.getFullYear() - birthDateObj.getFullYear();
    const m = today.getMonth() - birthDateObj.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDateObj.getDate())) {
      age--;
    }
    return age;
  };

  const clientAge = getAge(client.birth_date);

  return (
    <div className="bg-white flex-1 flex flex-col h-full">
      {/* Header avec navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="hover:bg-gray-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
          </div>
        </div>
      </div>

      {/* Titre client et modules d'informations */}
      <div className="bg-white border-b border-gray-200">
        <div className="p-6">
          {/* Titre du client */}
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="w-16 h-16">
              <AvatarImage
                src={client.profile_picture}
                alt={client.full_name}
              />
              <AvatarFallback className="text-lg">
                {client.full_name
                  ?.split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-semibold text-gray-900">
                {client.full_name}
              </h1>
              <p className="text-gray-600">{client.email}</p>
              {/* <p className="text-gray-600">{client.}</p> */}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Module 1 - Données physiques */}
            <Card className="border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-900 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Données Physiques
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">Taille:</span>
                    <span className="ml-2 font-medium">
                      {client.height_cm || "N/A"} cm
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Poids:</span>
                    <span className="ml-2 font-medium">
                      {client.weight_kg || "N/A"} kg
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Sexe:</span>
                    <span className="ml-2 font-medium">
                      {client.gender || "N/A"}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Âge:</span>
                    <span className="ml-2 font-medium">{clientAge} ans</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Informations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-sm">
                  <span className="text-gray-600">Terms accepted:</span>
                  <span className="ml-2 font-medium">
                    {client.accepted_terms ? "Yes" : "No"}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Navigation des onglets */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="px-6">
          <div className="flex space-x-1">
            {[
              {
                key: "DAILY LOG DU CLIENT",
                icon: <Calendar className="w-4 h-4" />,
              },
              { key: "ENTRAINEMENT", icon: <Dumbbell className="w-4 h-4" /> },
              {
                key: "ALIMENTATION",
                icon: <UtensilsCrossed className="w-4 h-4" />,
              },
              { key: "OBJECTIFS", icon: <Target className="w-4 h-4" /> },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-t-lg transition-colors ${
                  activeTab === tab.key
                    ? "bg-white text-gray-900 border-b-2 border-black"
                    : "bg-gray-50 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                {tab.icon}
                {tab.key}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="flex-1 overflow-auto bg-gray-50">
        <div className="p-6">
          {/* ONGLET DAILY LOG DU CLIENT */}
          {activeTab === "DAILY LOG DU CLIENT" && (
            <div className="space-y-6">
              <DailyLog />
            </div>
          )}
          {activeTab === "ENTRAINEMENT" && (
            <div className="space-y-6">
              <p>Entrainement content goes here...</p>
            </div>
          )}
          {activeTab === "ALIMENTATION" && (
            <div className="space-y-6">
              <p>Alimentation content goes here...</p>
            </div>
          )}
          {activeTab === "OBJECTIFS" && (
            <div className="space-y-6">
              <Objecifits id_user={client.id} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
