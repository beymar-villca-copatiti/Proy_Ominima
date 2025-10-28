import { useEffect, useState } from 'react';
import { dashboardService } from '../services/dashboardService';

/*
  useSubscriptionBreakdown

  Hook que obtiene el desglose de suscripciones activas por duración (meses)
  y flag `is_vip`.

  Implementación:
  - Llama a `dashboardService.getSubscriptionBreakdown()` que intenta usar la
    RPC `get_subscription_breakdown` y en caso de falla hace un fallback
    (consulta directa a `users_with_subscription` y agrega client-side).
  - Devuelve { breakdown, loading, error } listo para ser consumido por el UI.
*/

export function useSubscriptionBreakdown() {
  const [breakdown, setBreakdown] = useState<Array<{ duration_months: number; is_vip: boolean; active_count: number }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        setLoading(true);
        const data = await dashboardService.getSubscriptionBreakdown();
        if (mounted) {
          setBreakdown(data);
        }
      } catch (err) {
        if (mounted) setError(err instanceof Error ? err : new Error('Failed to load breakdown'));
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => { mounted = false; };
  }, []);

  return { breakdown, loading, error };
}
