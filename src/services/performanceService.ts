import { supabase } from "../lib/supabase";
import type { workout_excesises } from "../types/types";

export const getWorkoutExercises = async (
  userId: string
): Promise<workout_excesises[]> => {
  const { data, error } = await supabase
    .from("workout_exercises_with_logs")
    .select("*")
    .eq("user_id", userId)
    .order("completed_date", { ascending: false });

  if (error) {
    throw error;
  }

  return data || [];
};
