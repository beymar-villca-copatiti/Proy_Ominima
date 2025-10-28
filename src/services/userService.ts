import { supabase } from "../lib/supabase";
import type { Client } from "../types/types";

export const getGenderDistribution = async () => {
  try {
    const { data, error } = await supabase.from("users").select("gender");

    if (error) {
      throw error;
    }

    const genderCount = data.reduce((acc, { gender }) => {
      acc[gender] = (acc[gender] || 0) + 1;
      return acc;
    }, {});

    const genderData = Object.entries(genderCount).map(([name, value]) => ({
      name: name === "male" ? "Hommes" : name === "female" ? "Femmes" : name,
      value,
      color:
        name === "male" ? "#3B82F6" : name === "female" ? "#EC4899" : "#6B7280",
    }));

    return genderData;
  } catch (error) {
    return [];
  }
};
const calculateAge = (birthDate: string): number => {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
};

export const getAgeDistribution = async (): Promise<
  { age: string; count: number }[]
> => {
  try {
    const { data, error } = await supabase.from("users").select("birth_date");

    if (error) {
      throw error;
    }

    if (!data) {
      return [];
    }

    const ageRanges: { min: number; max: number; label: string }[] = [
      { min: 0, max: 18, label: "0-18" },
      { min: 19, max: 30, label: "19-30" },
      { min: 31, max: 45, label: "31-45" },
      { min: 46, max: 60, label: "46-60" },
      // Se usa Infinity para el rango final para cubrir todas las edades mayores.
      { min: 61, max: Infinity, label: "61+" },
    ];

    const ageDistribution: { age: string; count: number }[] = ageRanges.map(
      (range) => ({
        age: range.label,
        count: 0,
      })
    );

    (data as { birth_date: string }[]).forEach((user) => {
      const age = calculateAge(user.birth_date);
      const range = ageRanges.find((r) => age >= r.min && age <= r.max);

      if (range) {
        const distributionItem = ageDistribution.find(
          (item) => item.age === range.label
        );

        if (distributionItem) {
          distributionItem.count += 1;
        }
      }
    });

    return ageDistribution;
  } catch (error) {
    console.error("Error fetching or processing distribution:", error);
    return [];
  }
};

export const getClients = async (): Promise<Client[]> => {
  try {
    const { data: users, error: userError } = await supabase
      .from("users")
      .select(
        `
        id,
        first_name,
        last_name,
        email,
        full_name,
        birth_date,
        profile_picture,
        gender,
        weight_kg,
        height_cm,
        accepted_terms
      `
      )
      .eq("role", "user");

    if (userError) {
      console.error("Error fetching users:", userError);
      throw userError;
    }

    if (!users) {
      return [];
    }

    const clients: Client[] = users.map((user) => ({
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
    }));

    return clients;
  } catch (error) {
    console.error("Error in getClients:", error);
    return [];
  }
};
