import { useState, useEffect } from 'react';
import { getGenderDistribution } from '../services/userService';

/*
  useGenderDistribution

  Comentario: se tipó explícitamente la estructura de los elementos para que
  el componente Dashboard pueda usar `item.name`, `item.value` y `item.color`
  sin errores de TypeScript. Esto evita problemas donde `genderData` era un
  `any[]` o `never[]` y el mapeo en `TableauDeBordPage` fallaba en tiempo de
  compilación.
*/

type GenderItem = { name: string; value: number; color: string };

export const useGenderDistribution = () => {
  const [genderData, setGenderData] = useState<GenderItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGenderData = async () => {
      setLoading(true);

      try {
  const data = await getGenderDistribution();
  setGenderData(data as GenderItem[]);
      } catch (err: any) {
        setError(err?.message ?? String(err));
      } finally {
        setLoading(false);
      }
    };
    fetchGenderData();
  }, []);

  return { genderData, loading, error };
}