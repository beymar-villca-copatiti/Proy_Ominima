import { useState, useEffect } from "react";
import { toZonedTime, format } from "date-fns-tz";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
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
import { ScrollArea } from "../ui/scroll-area";
import {
  Calendar as CalendarIcon,
  Clock,
  Plus,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  X,
  Grid3x3,
  Calendar as CalendarGrid,
  CalendarDays,
  Eye,
  CheckCircle,
  XCircle,
} from "lucide-react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameDay,
  addMonths,
  subMonths,
  isSameMonth,
  isToday,
  startOfDay,
  endOfDay,
  startOfWeek as startWeek,
  endOfWeek as endWeek,
  addWeeks,
  subWeeks,
} from "date-fns";
import { fr } from "date-fns/locale";
import { getReservationsWithUsers } from "../../services/reservationService";

type ViewType = "month" | "week" | "day";

type ReservationWithUser = {
  id?: string;
  scheduled_at: string;
  status: string;
  user_id?: string;
  full_name: string;
};

type CalendarCall = {
  id: string;
  clientName: string;
  time: string;
  type: "premier" | "bilan" | "vip" | "staff";
  status: "à-venir" | "passé" | "annulé";
  date: Date;
  color: string;
};

const mapStatus = (status: string): "à-venir" | "passé" | "annulé" => {
  switch (status) {
    case "scheduled":
      return "à-venir";
    case "completed":
      return "passé";
    case "cancelled":
      return "annulé";
    default:
      return "à-venir";
  }
};

const getColorCode = (type: CalendarCall["type"]) => {
  switch (type) {
    case "premier":
      return {
        color: "#DC2626",
        bg: "#FEE2E2",
        text: "Premier call suite à souscription",
      };
    case "bilan":
      return {
        color: "#2563EB",
        bg: "#DBEAFE",
        text: "Call de bilan mensuel",
      };
    case "vip":
      return { color: "#16A34A", bg: "#DCFCE7", text: "Call VIP" };
    case "staff":
      return { color: "#6B7280", bg: "#F3F4F6", text: "Call staff / admin" };
  }
};

const transformReservationToCall = (
  reservation: ReservationWithUser
): CalendarCall => {
  const date = new Date(reservation.scheduled_at);
  const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const zonedDate = toZonedTime(date, userTimeZone);
  const time = format(date, "HH:mm", { timeZone: userTimeZone });
  // Default type, can be enhanced later
  const type: "premier" | "bilan" | "vip" | "staff" = "premier";
  const color = getColorCode(type).color;

  return {
    id: reservation.id || "",
    clientName: reservation.full_name,
    time,
    type,
    status: mapStatus(reservation.status),
    date: zonedDate,
    color,
  };
};

// {
//     id: "1",
//     clientName: "Marie Morou",
//     time: "09:00",
//     type: "premier",
//     status: "à-venir",
//     date: new Date(2025, 0, 8),
//     color: "#DC2626",
//     subscription: "Abonnement • Admin",
//   },

const mockCalls: CalendarCall[] = [];
// Calls for January 8, 2025 (demo day with many calls)

export function CalendrierPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 8)); // janvier 8, 2025
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2025, 0, 8));
  const [viewType, setViewType] = useState<ViewType>("month");
  const [isNewSessionOpen, setIsNewSessionOpen] = useState(false);
  const [selectedCall, setSelectedCall] = useState<CalendarCall | null>(null);
  const [showFloatingButton, setShowFloatingButton] = useState(true);
  const [reservations, setReservations] = useState<ReservationWithUser[]>([]);

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const data = await getReservationsWithUsers();
        setReservations(data);
      } catch (error) {
        console.error("Error fetching reservations:", error);
      }
    };

    fetchReservations();
  }, []);

  const getCallsForDate = (date: Date): CalendarCall[] => {
    return reservations
      .filter((reservation) =>
        isSameDay(new Date(reservation.scheduled_at), date)
      )
      .map(transformReservationToCall);
  };

  const getStatusIcon = (status: CalendarCall["status"]) => {
    switch (status) {
      case "à-venir":
        return <Eye className="w-3 h-3" />;
      case "passé":
        return <CheckCircle className="w-3 h-3" />;
      case "annulé":
        return <XCircle className="w-3 h-3" />;
    }
  };

  const getStatusColor = (status: CalendarCall["status"]) => {
    switch (status) {
      case "à-venir":
        return "border-blue-200 bg-blue-50 text-blue-700";
      case "passé":
        return "border-green-200 bg-green-50 text-green-700";
      case "annulé":
        return "border-red-200 bg-red-50 text-red-700";
    }
  };

  const getColorCode = (type: CalendarCall["type"]) => {
    switch (type) {
      case "premier":
        return {
          color: "#DC2626",
          bg: "#FEE2E2",
          text: "Premier call suite à souscription",
        };
      case "bilan":
        return {
          color: "#2563EB",
          bg: "#DBEAFE",
          text: "Call de bilan mensuel",
        };
      case "vip":
        return { color: "#16A34A", bg: "#DCFCE7", text: "Call VIP" };
      case "staff":
        return { color: "#6B7280", bg: "#F3F4F6", text: "Call staff / admin" };
      default:
        return { color: "#6B7280", bg: "#F3F4F6", text: "Unknown" };
    }
  };

  // Calculate stats
  const todayStats = {
    total: mockCalls.length,
    aVenir: mockCalls.filter((c) => c.status === "à-venir").length,
    passes: mockCalls.filter((c) => c.status === "passé").length,
    annules: mockCalls.filter((c) => c.status === "annulé").length,
    // premier: mockCalls.filter((c) => c.type === "premier").length,
    // bilan: mockCalls.filter((c) => c.type === "bilan").length,
    // vip: mockCalls.filter((c) => c.type === "vip").length,
    // staff: mockCalls.filter((c) => c.type === "staff").length,
  };

  // Navigation handlers
  const navigatePrevious = () => {
    switch (viewType) {
      case "month":
        setCurrentDate(subMonths(currentDate, 1));
        break;
      case "week":
        setCurrentDate(subWeeks(currentDate, 1));
        break;
      case "day":
        setCurrentDate(addDays(currentDate, -1));
        break;
    }
  };

  const navigateNext = () => {
    switch (viewType) {
      case "month":
        setCurrentDate(addMonths(currentDate, 1));
        break;
      case "week":
        setCurrentDate(addWeeks(currentDate, 1));
        break;
      case "day":
        setCurrentDate(addDays(currentDate, 1));
        break;
    }
  };

  const getViewTitle = () => {
    switch (viewType) {
      case "month":
        return format(currentDate, "MMMM yyyy", { locale: fr });
      case "week":
        const weekStart = startWeek(currentDate, { weekStartsOn: 1 });
        const weekEnd = endWeek(currentDate, { weekStartsOn: 1 });
        return `${format(weekStart, "dd MMM", { locale: fr })} - ${format(
          weekEnd,
          "dd MMM yyyy",
          { locale: fr }
        )}`;
      case "day":
        return format(currentDate, "EEEE dd MMMM yyyy", { locale: fr });
    }
  };

  // Render month view
  const renderMonthView = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 0 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 0 });

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const formattedDate = format(day, "d");
        const cloneDay = new Date(day);
        const calls = getCallsForDate(cloneDay);
        const isCurrentMonth = isSameMonth(day, monthStart);
        const isSelected = selectedDate && isSameDay(day, selectedDate);
        const isCurrentDay = isToday(day);

        days.push(
          <div
            key={day.toString()}
            className={`min-h-[120px] border-r border-b border-gray-200 p-2 cursor-pointer hover:bg-gray-50 ${
              !isCurrentMonth ? "bg-gray-50 text-gray-400" : "bg-white"
            } ${isSelected ? "bg-blue-50 border-blue-300" : ""} ${
              isCurrentDay ? "border-blue-500 border-2" : ""
            } last:border-r-0`}
            onClick={() => setSelectedDate(cloneDay)}
          >
            <div
              className={`text-sm font-medium mb-2 ${
                isCurrentDay ? "text-blue-600 font-bold" : ""
              }`}
            >
              {formattedDate}
            </div>
            <div className="space-y-1">
              {calls.slice(0, 3).map((call) => (
                <div
                  key={call.id}
                  className={`text-xs p-1 rounded text-white truncate cursor-pointer hover:opacity-80 flex items-center gap-1 ${
                    call.status === "annulé" ? "opacity-50 line-through" : ""
                  }`}
                  style={{ backgroundColor: call.color }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCall(call);
                  }}
                >
                  {getStatusIcon(call.status)}
                  <span>
                    {call.time} {call.clientName}
                  </span>
                </div>
              ))}
              {calls.length > 3 && (
                <div
                  className="text-xs text-blue-600 text-center cursor-pointer hover:text-blue-800"
                  onClick={() => {
                    setSelectedDate(cloneDay);
                    setViewType("day");
                  }}
                >
                  +{calls.length - 3} autres (voir détail)
                </div>
              )}
            </div>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div key={day.toString()} className="grid grid-cols-7">
          {days}
        </div>
      );
      days = [];
    }

    return (
      <Card className="border border-gray-200">
        <CardContent className="p-0">
          <div className="grid grid-cols-7 border-b border-gray-200">
            {["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"].map((day) => (
              <div
                key={day}
                className="p-4 text-center font-medium text-gray-600 bg-gray-50 border-r border-gray-200 last:border-r-0"
              >
                {day}
              </div>
            ))}
          </div>
          <div>{rows}</div>
        </CardContent>
      </Card>
    );
  };

  // Render week view
  const renderWeekView = () => {
    const weekStart = startWeek(currentDate, { weekStartsOn: 1 });
    const days = [];

    for (let i = 0; i < 7; i++) {
      const day = addDays(weekStart, i);
      const calls = getCallsForDate(day);
      const isSelected = selectedDate && isSameDay(day, selectedDate);
      const isCurrentDay = isToday(day);

      days.push(
        <div
          key={day.toString()}
          className="border-r border-gray-200 last:border-r-0"
        >
          <div
            className={`p-3 border-b border-gray-200 text-center cursor-pointer hover:bg-gray-50 ${
              isSelected ? "bg-blue-50" : ""
            } ${isCurrentDay ? "bg-blue-100 font-bold" : ""}`}
            onClick={() => setSelectedDate(day)}
          >
            <div className="text-sm font-medium">
              {format(day, "EEE", { locale: fr })}
            </div>
            <div className={`text-lg ${isCurrentDay ? "text-blue-600" : ""}`}>
              {format(day, "d")}
            </div>
          </div>
          <div className="p-2 min-h-[400px]">
            <ScrollArea className="h-[400px]">
              <div className="space-y-1">
                {calls.map((call) => (
                  <div
                    key={call.id}
                    className={`p-2 rounded text-white cursor-pointer hover:opacity-80 text-xs flex items-center gap-1 ${
                      call.status === "annulé" ? "opacity-50 line-through" : ""
                    }`}
                    style={{ backgroundColor: call.color }}
                    onClick={() => setSelectedCall(call)}
                  >
                    {getStatusIcon(call.status)}
                    <div>
                      <div className="font-medium">{call.time}</div>
                      <div className="truncate">{call.clientName}</div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      );
    }

    return (
      <Card className="border border-gray-200">
        <CardContent className="p-0">
          <div className="grid grid-cols-7">{days}</div>
        </CardContent>
      </Card>
    );
  };

  // Render day view
  const renderDayView = () => {
    const calls = getCallsForDate(currentDate);

    return (
      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5" />
            {format(currentDate, "EEEE dd MMMM yyyy", { locale: fr })}
            <Badge variant="outline" className="ml-2">
              {calls.length} call{calls.length !== 1 ? "s" : ""}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[500px]">
            {calls.length > 0 ? (
              <div className="space-y-3">
                {calls.map((call) => (
                  <div
                    key={call.id}
                    className={`p-4 rounded-lg border cursor-pointer hover:shadow-md transition-shadow ${getStatusColor(
                      call.status
                    )}`}
                    onClick={() => setSelectedCall(call)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(call.status)}
                          <span className="font-medium text-lg">
                            {call.time}
                          </span>
                        </div>
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: call.color }}
                          title={getColorCode(call.type).text}
                        />
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          call.status === "annulé" ? "line-through" : ""
                        }
                      >
                        {call.status}
                      </Badge>
                    </div>
                    <div className="font-medium text-gray-900 mb-1">
                      {call.clientName}
                    </div>
                    <div className="text-sm text-gray-600">
                      Type: {getColorCode(call.type).text}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CalendarIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Aucun call ce jour</p>
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    );
  };

  const selectedDayCalls = selectedDate ? getCallsForDate(selectedDate) : [];

  return (
    <div className="flex-1 bg-white">
      <div className="flex">
        {/* Main Calendar Area */}
        <div className="flex-1 p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              Calendrier des <span className="font-bold">CALLS</span>
            </h1>
            <p className="text-gray-600 mb-6">
              Gérez et planifiez vos visios clients
            </p>

            {/* Color Legend and Stats */}
            <div className="mb-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Codes couleurs par type */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">
                    Codes couleurs par type :
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {(["premier", "bilan", "vip", "staff"] as const).map(
                      (type) => {
                        const colorInfo = getColorCode(type);
                        return (
                          <div key={type} className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: colorInfo.color }}
                            />
                            <span className="text-gray-700">
                              {colorInfo.text}
                            </span>
                          </div>
                        );
                      }
                    )}
                  </div>
                </div>

                {/* Codes visuels par statut */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">
                    Codes visuels par statut :
                  </h3>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <Eye className="w-3 h-3 text-blue-600" />
                      <span className="text-gray-700">Calls à venir</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                      <span className="text-gray-700">Calls passés</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <XCircle className="w-3 h-3 text-red-600" />
                      <span className="text-gray-700">Calls annulés</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats badges */}
            <div className="mb-6">
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant="outline"
                  className="px-3 py-1 text-blue-600 border-blue-200 bg-blue-50"
                >
                  {todayStats.total} calls totaux
                </Badge>
                <Badge
                  variant="outline"
                  className="px-3 py-1 text-blue-600 border-blue-200 bg-blue-50"
                >
                  {todayStats.aVenir} à venir
                </Badge>
                <Badge
                  variant="outline"
                  className="px-3 py-1 text-green-600 border-green-200 bg-green-50"
                >
                  {todayStats.passes} passés
                </Badge>
                <Badge
                  variant="outline"
                  className="px-3 py-1 text-red-600 border-red-200 bg-red-50"
                >
                  {todayStats.annules} annulés
                </Badge>
              </div>
            </div>

            {/* View Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentDate(new Date())}
                  className="text-gray-600 border-gray-300"
                >
                  Aujourd'hui
                </Button>

                {/* View Type Selector */}
                <div className="flex items-center gap-1 border border-gray-300 rounded-lg p-1">
                  <Button
                    variant={viewType === "month" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewType("month")}
                    className="px-3 py-1"
                  >
                    <Grid3x3 className="w-4 h-4 mr-1" />
                    Mois
                  </Button>
                  <Button
                    variant={viewType === "week" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewType("week")}
                    className="px-3 py-1"
                  >
                    <CalendarGrid className="w-4 h-4 mr-1" />
                    Semaine
                  </Button>
                  <Button
                    variant={viewType === "day" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewType("day")}
                    className="px-3 py-1"
                  >
                    <CalendarDays className="w-4 h-4 mr-1" />
                    Jour
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="outline"
              size="sm"
              onClick={navigatePrevious}
              className="p-2"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <h2 className="text-xl font-semibold text-gray-900 flex-1">
              {getViewTitle()}
            </h2>

            <Button
              variant="outline"
              size="sm"
              onClick={navigateNext}
              className="p-2"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Calendar Views */}
          {viewType === "month" && renderMonthView()}
          {viewType === "week" && renderWeekView()}
          {viewType === "day" && renderDayView()}
        </div>

        {/* Right Sidebar */}
        <div className="w-80 bg-gray-50 p-6 border-l border-gray-200">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              Résumé du jour
            </h3>
            <p className="text-xs text-gray-600 mb-4">
              {format(selectedDate || new Date(), "EEEE dd MMMM yyyy", {
                locale: fr,
              })}
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="text-2xl font-bold text-gray-900">
                  {selectedDayCalls.length}
                </div>
                <div className="text-sm text-gray-600">calls</div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                    <span className="text-red-600 font-medium">
                      {
                        selectedDayCalls.filter((c) => c.type === "premier")
                          .length
                      }
                    </span>
                    <span className="text-gray-600">premier</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-blue-600 font-medium">
                      {
                        selectedDayCalls.filter((c) => c.type === "bilan")
                          .length
                      }
                    </span>
                    <span className="text-gray-600">bilan</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span className="text-green-600 font-medium">
                      {selectedDayCalls.filter((c) => c.type === "vip").length}
                    </span>
                    <span className="text-gray-600">VIP</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                    <span className="text-gray-600 font-medium">
                      {
                        selectedDayCalls.filter((c) => c.type === "staff")
                          .length
                      }
                    </span>
                    <span className="text-gray-600">staff</span>
                  </div>
                </div>
              </div>

              {/* Status breakdown */}
              <div className="border-t pt-3">
                <div className="space-y-1 text-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Eye className="w-3 h-3 text-blue-600" />
                      <span className="text-gray-600">À venir</span>
                    </div>
                    <span className="font-medium">
                      {
                        selectedDayCalls.filter((c) => c.status === "à-venir")
                          .length
                      }
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                      <span className="text-gray-600">Passés</span>
                    </div>
                    <span className="font-medium">
                      {
                        selectedDayCalls.filter((c) => c.status === "passé")
                          .length
                      }
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-3 h-3 text-red-600" />
                      <span className="text-gray-600">Annulés</span>
                    </div>
                    <span className="font-medium">
                      {
                        selectedDayCalls.filter((c) => c.status === "annulé")
                          .length
                      }
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Selected Day Calls */}
          {selectedDayCalls.length > 0 && (
            <div>
              <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                <BarChart3 className="w-4 h-4 mr-2" />
                Calls de la journée
              </h4>
              <ScrollArea className="h-[300px]">
                <div className="space-y-3">
                  {selectedDayCalls.map((call) => (
                    <div
                      key={call.id}
                      className={`p-3 bg-white rounded-lg border cursor-pointer hover:shadow-sm transition-shadow ${getStatusColor(
                        call.status
                      )}`}
                      onClick={() => setSelectedCall(call)}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">
                            {call.time}
                          </span>
                          {getStatusIcon(call.status)}
                        </div>
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: call.color }}
                        />
                      </div>
                      <div className="font-medium text-sm mb-1">
                        {call.clientName}
                      </div>
                      <div className="text-xs text-gray-600">
                        {getColorCode(call.type).text}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}

          {selectedDayCalls.length === 0 && (
            <div className="text-center py-8">
              <CalendarIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Aucun call ce jour</p>
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Button */}
      {showFloatingButton && (
        <div className="fixed bottom-8 right-8 z-50">
          <div className="relative">
            <Button
              onClick={() => setIsNewSessionOpen(true)}
              className="w-14 h-14 rounded-full bg-black hover:bg-gray-800 text-white shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <Plus className="w-6 h-6" />
            </Button>
          </div>
        </div>
      )}

      {/* Call Detail Modal */}
      {selectedCall && (
        <Dialog
          open={!!selectedCall}
          onOpenChange={() => setSelectedCall(null)}
        >
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Détails du Call</DialogTitle>
              <DialogDescription>
                Informations complètes sur le call sélectionné
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Client
                  </label>
                  <p className="text-sm text-gray-900">
                    {selectedCall.clientName}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date
                  </label>
                  <p className="text-sm text-gray-900">
                    {format(selectedCall.date, "dd/MM/yyyy", { locale: fr })}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Heure
                  </label>
                  <p className="text-sm text-gray-900">{selectedCall.time}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type
                  </label>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: selectedCall.color }}
                    />
                    <p className="text-sm text-gray-900">
                      {getColorCode(selectedCall.type).text}
                    </p>
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Statut
                  </label>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(selectedCall.status)}
                    <Badge
                      variant={
                        selectedCall.status === "à-venir"
                          ? "default"
                          : selectedCall.status === "passé"
                          ? "secondary"
                          : "destructive"
                      }
                    >
                      {selectedCall.status}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedCall(null)}>
                Fermer
              </Button>
              <Button variant="outline">
                <Edit className="w-4 h-4 mr-2" />
                Modifier
              </Button>
              <Button variant="destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Annuler
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* New Session Modal */}
      <Dialog open={isNewSessionOpen} onOpenChange={setIsNewSessionOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Nouveau Call</DialogTitle>
            <DialogDescription>
              Planifiez un nouveau call avec un client
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Client
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un client" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="marie">Marie Dubois</SelectItem>
                    <SelectItem value="jean">Jean Martin</SelectItem>
                    <SelectItem value="sophie">Sophie Laurent</SelectItem>
                    <SelectItem value="thomas">Thomas Leclerc</SelectItem>
                    <SelectItem value="emma">Emma Rodriguez</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type de Call
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner le type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="premier">
                      Premier call (souscription)
                    </SelectItem>
                    <SelectItem value="bilan">Call de bilan mensuel</SelectItem>
                    <SelectItem value="vip">Call VIP</SelectItem>
                    <SelectItem value="staff">Call staff/admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <Input type="date" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Heure
                </label>
                <Input type="time" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes (optionnel)
              </label>
              <Textarea placeholder="Notes sur le call..." rows={3} />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsNewSessionOpen(false)}
            >
              Annuler
            </Button>
            <Button onClick={() => setIsNewSessionOpen(false)}>
              Créer le Call
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
