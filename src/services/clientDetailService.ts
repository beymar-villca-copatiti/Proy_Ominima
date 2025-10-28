import { supabase } from "../lib/supabase";
import type { Client } from "../types/types";

export const getClientById = async (
  clientId: string
): Promise<Client | null> => {
  try {
    const { data: user, error: userError } = await supabase
      .from("users")
      .select(
        `id,
        first_name,
        last_name,
        email,
        full_name,
        birth_date,
        profile_picture,
        gender,
        weight_kg,
        height_cm,
        accepted_terms`
      )
      .eq("id", clientId)
      .single();

    if (userError) {
      console.error("Error fetching user:", userError);
      throw userError;
    }

    if (!user) {
      return null;
    }

    const client: Client = {
      id: user.id,
      first_name: user.first_name || "",
      last_name: user.last_name || "",
      email: user.email || "",
      full_name: user.full_name || "S/N",
      birth_date: user.birth_date,
      profile_picture: user.profile_picture || undefined,
      gender: user.gender || "",
      weight_kg: user.weight_kg,
      height_cm: user.height_cm,
      accepted_terms: user.accepted_terms,
    };

    return client;
  } catch (error) {
    console.error("Error in getClientById:", error);
    return null;
  }
};
