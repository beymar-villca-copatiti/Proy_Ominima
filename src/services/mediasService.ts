import { supabase } from "../lib/supabase";
import type { progress_photos } from "../types/types";

export const getMedias = async (userId: string): Promise<progress_photos[]> => {
  const { data, error } = await supabase
    .from("progress_photos")
    .select("*")
    .eq("user_id", userId);

  if (error) {
    throw error;
  }

  return data || [];
};
