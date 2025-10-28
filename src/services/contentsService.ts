import { supabase } from "../lib/supabase";

export interface Content {
  id?: number;
  equipment_category_id?: number;
  muscular_group_id?: number;
  title: string;
  description?: string;
  video_url?: string;
  image_url?: string;
  content_category_name: string;
  subcategory_id?: number;
  thumbnail_url?: string;
  content_type: string;
  is_global?: boolean;
  duration_seconds?: number;
  difficulty_level?: string;
  created_at?: string;
  updated_at?: string;
  appears_in_home?: boolean;
  appears_in_ai_programs?: boolean;
  is_premium?: boolean;
}

export const contentsService = {
  async createContent(content: Omit<Content, 'id' | 'created_at' | 'updated_at'>): Promise<Content | null> {
    try {
      // Remove any undefined values to avoid issues
      const cleanContent = Object.fromEntries(
        Object.entries(content).filter(([_, value]) => value !== undefined && value !== null)
      );

      const { data, error } = await supabase
        .from("contents")
        .insert([cleanContent])
        .select()
        .single();

      if (error) {
        console.error("Error creating content:", error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error in createContent:", error);
      return null;
    }
  },

  async updateContent(id: number, content: Partial<Content>): Promise<Content | null> {
    try {
      const { data, error } = await supabase
        .from("contents")
        .update(content)
        .eq("id", id)
        .select()
        .single();

      if (error) {
        console.error("Error updating content:", error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error in updateContent:", error);
      return null;
    }
  },

  async getContents(): Promise<Content[]> {
    try {
      const { data, error } = await supabase
        .from("contents")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching contents:", error);
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error("Error in getContents:", error);
      return [];
    }
  },

  async getContentById(id: number): Promise<Content | null> {
    try {
      const { data, error } = await supabase
        .from("contents")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error fetching content:", error);
        return null;
      }

      return data;
    } catch (error) {
      console.error("Error in getContentById:", error);
      return null;
    }
  },

  async deleteContent(id: number): Promise<boolean> {
    try {
      const { error } = await supabase
        .from("contents")
        .delete()
        .eq("id", id);

      if (error) {
        console.error("Error deleting content:", error);
        throw error;
      }

      return true;
    } catch (error) {
      console.error("Error in deleteContent:", error);
      return false;
    }
  }
};
