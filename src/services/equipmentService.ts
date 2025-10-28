import { supabase } from "../lib/supabase";

export interface EquipmentCategory {
  id: number;
  name: string;
  parent_category_name: string;
  display_order?: number;
}

export const equipmentService = {
  async getEquipmentCategories(): Promise<EquipmentCategory[]> {
    try {
      const { data, error } = await supabase
        .from("equipment_categories")
        .select("*")
        .order("display_order", { ascending: true });

      if (error) {
        console.error("Error fetching equipment categories:", error);
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error in getEquipmentCategories:", error);
      return [];
    }
  },

  async getEquipmentCategoryById(id: number): Promise<EquipmentCategory | null> {
    try {
      const { data, error } = await supabase
        .from("equipment_categories")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error fetching equipment category:", error);
        return null;
      }

      return data;
    } catch (error) {
      console.error("Error in getEquipmentCategoryById:", error);
      return null;
    }
  }
};


