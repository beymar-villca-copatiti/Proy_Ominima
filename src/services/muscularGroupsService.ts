import { supabase } from "../lib/supabase";

export interface MuscularGroup {
  id: number;
  name: string;
  image_url?: string;
  content_category_name?: string;
  display_order?: number;
}

export const muscularGroupsService = {
  async getMuscularGroups(): Promise<MuscularGroup[]> {
    try {
      const { data, error } = await supabase
        .from("muscular_groups")
        .select("*")
        .order("display_order", { ascending: true });

      if (error) {
        console.error("Error fetching muscular groups:", error);
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error in getMuscularGroups:", error);
      return [];
    }
  },

  async getMuscularGroupById(id: number): Promise<MuscularGroup | null> {
    try {
      const { data, error } = await supabase
        .from("muscular_groups")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error fetching muscular group:", error);
        return null;
      }

      return data;
    } catch (error) {
      console.error("Error in getMuscularGroupById:", error);
      return null;
    }
  }
};


