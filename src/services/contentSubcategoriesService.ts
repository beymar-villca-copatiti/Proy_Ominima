import { supabase } from "../lib/supabase";

export interface ContentSubcategory {
  id: number;
  name: string;
  parent_category_name: string;
  display_order?: number;
  created_at?: string;
  image_url?: string;
}

export const contentSubcategoriesService = {
  async getSubcategoriesByParent(parentCategoryName: string): Promise<ContentSubcategory[]> {
    try {
      const { data, error } = await supabase
        .from("content_subcategories")
        .select("*")
        .eq("parent_category_name", parentCategoryName)
        .order("display_order", { ascending: true });

      if (error) {
        console.error("Error fetching content subcategories:", error);
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error in getSubcategoriesByParent:", error);
      return [];
    }
  },

  async getSubcategoryById(id: number): Promise<ContentSubcategory | null> {
    try {
      const { data, error } = await supabase
        .from("content_subcategories")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error fetching content subcategory:", error);
        return null;
      }

      return data;
    } catch (error) {
      console.error("Error in getSubcategoryById:", error);
      return null;
    }
  }
};


