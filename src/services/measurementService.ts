import { supabase } from "../lib/supabase";
import type { measurement } from "../types/types";

export const getMeasurements = async (
  userId: string
): Promise<measurement[]> => {
  const { data, error } = await supabase
    .from("measurements")
    .select("*")
    .eq("user_id", userId);

  if (error) {
    throw error;
  }

  return data || [];
};
