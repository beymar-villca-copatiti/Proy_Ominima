import { useState, useEffect } from 'react';
import { getAgeDistribution } from '../services/userService';

// Se define el tipo para los datos de edad, asumiendo que es un array de objetos.
// Esto mejora la legibilidad y la seguridad del tipo de datos.
type AgeData = {
  age: string;
  count: number;
}[];

export const useAgeDistribution = () => {
  const [ageGroupData, setAgeGroupData] = useState<AgeData>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAgeData = async () => {
      setLoading(true);

      try {
        const data: AgeData = await getAgeDistribution();
        setAgeGroupData(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchAgeData();
  }, []); 

  return { ageGroupData, loading, error };
};