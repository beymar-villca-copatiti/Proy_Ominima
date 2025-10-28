import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface SubscriptionTrend {
  currentMonthCount: number;
  previousMonthCount: number;
  percentChange: number;
}

export const useSubscriptionTrend = () => {
  const [trend, setTrend] = useState<SubscriptionTrend | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchTrend = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase.rpc('get_total_subscription_trend');
        
        if (error) throw error;
        
        if (data && data.length > 0) {
          setTrend({
            currentMonthCount: data[0].current_month_count,
            previousMonthCount: data[0].previous_month_count,
            percentChange: data[0].percent_change
          });
        }
      } catch (err) {
        console.error('Error fetching subscription trend:', err);
        setError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        setLoading(false);
      }
    };

    fetchTrend();
  }, []);

  return { trend, loading, error };
};