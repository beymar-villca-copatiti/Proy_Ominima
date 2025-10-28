import { useState, useEffect } from 'react';
import { getUpcomingCalls } from '../services/reservationService';
import { Call } from '../types';

export const useUpcomingCalls = () => {
  const [upcomingCalls, setUpcomingCalls] = useState<Calls[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCalls = async() => {
      setLoading(true);
      try {
        const data = await getUpcomingCalls();
        setUpcomingCalls(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error');
      } finally {
        setLoading(false);
      }
    };
    fetchCalls();
  }, []);

  return { upcomingCalls, loading, error };
};