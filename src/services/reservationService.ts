import { supabase } from "../lib/supabase";
import { Reservation, Call } from "../types/types";
import { format } from "date-fns";

type ReservationWithUserId = {
  scheduled_at: string;
  status: string;
  user_id: string;
};

type ReservationWithUser = {
  id: string;
  scheduled_at: string;
  status: string;
  user_id: string;
  full_name: string;
};

export const getUpcomingCalls = async (): Promise<Call[]> => {
  try {
    const now = new Date().toISOString();
    const { data: reservationsData, error: reservationsError } = await supabase
      .from("reservations")
      .select("scheduled_at, calendly_url, event_uri, status, user_id")
      .eq("status", "scheduled")
      .gte("scheduled_at", now)
      .order("scheduled_at", { ascending: true });

    if (reservationsError) {
      throw reservationsError;
    }

    if (!reservationsData || reservationsData.length === 0) {
      return [];
    }

    // Get unique user_ids
    const userIds = [...new Set(reservationsData.map((r) => r.user_id))];

    // Fetch user details from public.users table
    const { data: usersData, error: usersError } = await supabase
      .from("users")
      .select("id, full_name")
      .in("id", userIds);

    if (usersError) {
      console.error("Error fetching users:", usersError);
      // Continue with unknown names if users fetch fails
    }

    // Create a map of user_id to full_name
    const userMap = new Map<string, string>();
    usersData?.forEach((user) => {
      userMap.set(user.id, user.full_name || "Cliente Desconocido");
    });

    const calls: Call[] = reservationsData.map(
      (reservation: ReservationWithUserId) => {
        const clientName =
          userMap.get(reservation.user_id) ?? "Cliente Desconocido";

        return {
          type:
            reservation.status.charAt(0).toUpperCase() +
            reservation.status.slice(1),
          client: clientName,
          datetime: format(
            new Date(reservation.scheduled_at),
            "dd MM yyyy, h:mm a"
          ),
        };
      }
    );

    return calls;
  } catch (error) {
    console.error("Error en getUpcomingCalls:", error);
    return [];
  }
};

export const getReservationsWithUsers = async (): Promise<
  ReservationWithUser[]
> => {
  try {
    const { data: reservationsData, error: reservationsError } = await supabase
      .from("reservations")
      .select("id, scheduled_at, status, user_id")
      .order("scheduled_at", { ascending: true });

    if (reservationsError) {
      throw reservationsError;
    }

    if (!reservationsData || reservationsData.length === 0) {
      return [];
    }

    // Get unique user_ids
    const userIds = [...new Set(reservationsData.map((r) => r.user_id))];

    // Fetch user details from public.users table
    const { data: usersData, error: usersError } = await supabase
      .from("users")
      .select("id, full_name")
      .in("id", userIds);

    if (usersError) {
      console.error("Error fetching users:", usersError);
      // Continue with unknown names if users fetch fails
    }

    // Create a map of user_id to full_name
    const userMap = new Map<string, string>();
    usersData?.forEach((user) => {
      userMap.set(user.id, user.full_name || "Cliente Desconocido");
    });

    const reservations: ReservationWithUser[] = reservationsData.map(
      (reservation) => ({
        id: reservation.id,
        scheduled_at: reservation.scheduled_at,
        status: reservation.status,
        user_id: reservation.user_id,
        full_name: userMap.get(reservation.user_id) ?? "Cliente Desconocido",
      })
    );

    return reservations;
  } catch (error) {
    console.error("Error en getReservationsWithUsers:", error);
    return [];
  }
};
