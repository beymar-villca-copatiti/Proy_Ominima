import svgPaths from "./imports/svg-mc2ban4i5n";
import { useState, useEffect } from "react";
import { supabase } from "./lib/supabase";
import { Card } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Alert, AlertDescription } from "./components/ui/alert";
import { Progress } from "./components/ui/progress";
import { Button } from "./components/ui/button";
import {
  BarChart3,
  Users,
  Calendar,
  Play,
  ChevronLeft,
  LogOut,
} from "lucide-react";
import { TableauDeBordPage } from "./components/TableauDeBordPage";
import { MesClientsPage } from "./components/MesClients/MesClientsPage";
import { ClientDetailPage } from "./components/MesClients/ClientDetailPage";
import { CalendrierPage } from "./components/Calendrier/CalendrierPage";
import { VideosPage } from "./components/VideosPage";
import { LoginPage } from "./components/LoginPage";
import { FitnessApp } from "./components/FitnessApp";

function LineChartUp03() {
  return (
    <div className="relative size-full" data-name="line-chart-up-03">
      <div className="absolute inset-[12.5%]" data-name="Icon">
        <div className="absolute inset-[-5.56%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 20 20"
          >
            <path
              d={svgPaths.p3dc71800}
              id="Icon"
              stroke="var(--stroke-0, #E5DBD1)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div
      className="absolute bottom-[-0.04%] left-0 right-0 top-0"
      data-name="Group"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 188 30"
      >
        <g id="Group">
          <path
            d={svgPaths.p1ca55580}
            fill="var(--fill-0, white)"
            id="Vector"
          />
          <path
            d={svgPaths.p3d282200}
            fill="var(--fill-0, white)"
            id="Vector_2"
          />
          <path
            d={svgPaths.p3c94eb00}
            fill="var(--fill-0, white)"
            id="Vector_3"
          />
          <path
            d={svgPaths.p2fab200}
            fill="var(--fill-0, white)"
            id="Vector_4"
          />
          <path
            d={svgPaths.p24033a00}
            fill="var(--fill-0, white)"
            id="Vector_5"
          />
          <path
            d={svgPaths.p373ecf00}
            fill="var(--fill-0, white)"
            id="Vector_6"
          />
          <path
            d={svgPaths.p134a6500}
            fill="var(--fill-0, white)"
            id="Vector_7"
          />
        </g>
      </svg>
    </div>
  );
}

function Logo() {
  return (
    <div
      className="h-[29px] overflow-clip relative shrink-0 w-[188px]"
      data-name="Logo"
    >
      <Group />
    </div>
  );
}

function Frame1522851634() {
  return (
    <div className="box-border content-stretch flex flex-row gap-4 items-center justify-start p-0 relative shrink-0">
      <Logo />
      <ChevronLeft className="w-6 h-6 text-white stroke-[1.5]" />
    </div>
  );
}

function NavItem({
  icon,
  label,
  isActive = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      className={`${
        isActive ? "bg-[#1a1e21]" : ""
      } relative rounded-lg shrink-0 w-full cursor-pointer hover:bg-[#161a1d] transition-all duration-200`}
      onClick={onClick}
    >
      <div className="flex flex-row items-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start px-4 py-3 relative w-full">
          {icon}
          <div
            className={`font-['Inter',_sans-serif] font-medium text-[14px] leading-[20px] ${
              isActive ? "text-white" : "text-[#9CA3AF]"
            }`}
          >
            {label}
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionDivider({ title }: { title: string }) {
  return (
    <div className="w-full px-4 py-2 mb-1">
      <div className="font-['Inter',_sans-serif] text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">
        {title}
      </div>
    </div>
  );
}

function Navigation({
  activeView,
  setActiveView,
}: {
  activeView: string;
  setActiveView: (view: string) => void;
}) {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
      <NavItem
        icon={
          <BarChart3
            className={`w-5 h-5 ${
              activeView === "tableau-de-bord" ? "text-white" : "text-[#6B7280]"
            }`}
            strokeWidth={2}
          />
        }
        label="Tableau de Bord"
        isActive={activeView === "tableau-de-bord"}
        onClick={() => setActiveView("tableau-de-bord")}
      />
      <NavItem
        icon={
          <Users
            className={`w-5 h-5 ${
              activeView === "mes-clients" ? "text-white" : "text-[#6B7280]"
            }`}
            strokeWidth={2}
          />
        }
        label="Mes Clients"
        isActive={activeView === "mes-clients"}
        onClick={() => setActiveView("mes-clients")}
      />
      <NavItem
        icon={
          <Calendar
            className={`w-5 h-5 ${
              activeView === "calendrier" ? "text-white" : "text-[#6B7280]"
            }`}
            strokeWidth={2}
          />
        }
        label="Calendrier"
        isActive={activeView === "calendrier"}
        onClick={() => setActiveView("calendrier")}
      />
      <NavItem
        icon={
          <Play
            className={`w-5 h-5 ${
              activeView === "videos" ? "text-white" : "text-[#6B7280]"
            }`}
            strokeWidth={2}
          />
        }
        label="Vidéos"
        isActive={activeView === "videos"}
        onClick={() => setActiveView("videos")}
      />
    </div>
  );
}

function SidebarMenu({
  activeView,
  setActiveView,
  onLogout,
}: {
  activeView: string;
  setActiveView: (view: string) => void;
  onLogout: () => void;
}) {
  return (
    <div className="bg-[#0F1419] box-border content-stretch flex flex-row items-start justify-start overflow-clip p-0 fixed left-0 top-0 h-screen shrink-0 w-[280px] z-40">
      <div className="basis-0 bg-[#0F1419] box-border content-stretch flex flex-col grow h-full items-start justify-between min-h-px min-w-px p-0 relative shrink-0">
        <div className="relative shrink-0 w-full">
          <div className="relative size-full">
            <div className="box-border content-stretch flex flex-col gap-8 items-start justify-start pb-0 pt-8 px-6 relative w-full">
              <Frame1522851634 />
              <div className="w-full max-h-[calc(100vh-220px)] overflow-y-auto">
                <Navigation
                  activeView={activeView}
                  setActiveView={setActiveView}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="relative shrink-0 w-full">
          <div className="relative size-full">
            <div className="box-border content-stretch flex flex-row items-center justify-between pb-8 px-6 pt-0 relative w-full">
              <div className="box-border content-stretch flex flex-col items-start justify-start leading-none p-0 relative shrink-0">
                <div className="font-['Inter',_sans-serif] font-semibold text-white text-[14px] leading-[20px] relative shrink-0">
                  Coach
                </div>
                <div className="font-['Inter',_sans-serif] font-normal text-[#9CA3AF] text-[12px] leading-[16px] relative shrink-0">
                  admin@ominima.com
                </div>
              </div>
              <div
                className="box-border content-stretch flex flex-row gap-2 items-center justify-center overflow-clip p-2 rounded-lg hover:bg-[#1a1e21] transition-colors cursor-pointer w-10 h-10"
                onClick={onLogout}
                title="Déconnexion"
              >
                <LogOut
                  className="w-4 h-4 text-[#9CA3AF] hover:text-white transition-colors pointer-events-none"
                  strokeWidth={2}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Client } from "./types/types";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeView, setActiveView] = useState("tableau-de-bord");
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };

    getSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      authListener.subscription.unsubscribe(); //unsubcribe
    };
  }, []);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveView("tableau-de-bord");
    setSelectedClientId(null);
    supabase.auth.signOut();
  };

  const handleClientSelect = (client: Client) => {
    setSelectedClientId(client.id);
    setActiveView("client-detail");
  };

  const handleBackToClients = () => {
    setSelectedClientId(null);
    setActiveView("mes-clients");
  };

  if (!user) {
    return <LoginPage />;
  }

  // Show dashboard once authenticated
  const renderActiveView = () => {
    switch (activeView) {
      case "mes-clients":
        return <MesClientsPage onClientSelect={handleClientSelect} />;
      case "client-detail":
        return selectedClientId ? (
          <ClientDetailPage
            clientId={selectedClientId}
            onBack={handleBackToClients}
          />
        ) : (
          <MesClientsPage onClientSelect={handleClientSelect} />
        );
      case "calendrier":
        return <CalendrierPage />;
      case "videos":
        return <VideosPage onNavigate={setActiveView} />;
      case "tableau-de-bord":
        return <TableauDeBordPage onNavigate={setActiveView} />;
      default:
        return <TableauDeBordPage onNavigate={setActiveView} />;
    }
  };

  return (
    <div className="bg-[#ffffff] box-border content-stretch flex flex-row items-start justify-start p-0 relative size-full">
      <SidebarMenu
        activeView={activeView}
        setActiveView={setActiveView}
        onLogout={handleLogout}
      />
      <div className="ml-[280px] flex-1 min-h-screen">{renderActiveView()}</div>
    </div>
  );
}
