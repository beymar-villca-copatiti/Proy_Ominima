import { useEffect, useState } from "react";
import { measurement } from "../types/types";
import { getMeasurements } from "../services/measurementService";

export const useMeasurement = (userId: string) => {
  const [measurement, setMeasurement] = useState<measurement[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMeasurement = async () => {
      try {
        setLoading(true);

        const data = await getMeasurements(userId);

        setMeasurement(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchMeasurement();
    } else {
      setLoading(false);
    }
  }, [userId]);

  return { measurement, loading, error };
};
