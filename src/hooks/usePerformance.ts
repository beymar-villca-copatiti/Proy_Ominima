import { useEffect, useState } from "react";
import { workout_excesises } from "../types/types";
import { getWorkoutExercises } from "../services/performanceService";

export const usePerformance = (userId: string) => {
  const [performance, setPerformance] = useState<workout_excesises[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPerformance = async () => {
      try {
        setLoading(true);

        const data = await getWorkoutExercises(userId);

        setPerformance(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchPerformance();
    } else {
      setLoading(false);
    }
  }, [userId]);

  return { performance, loading, error };
};
