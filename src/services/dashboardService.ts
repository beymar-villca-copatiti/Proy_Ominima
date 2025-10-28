import { supabase } from '../lib/supabase';

/*
  dashboardService

  Cambios relevantes para que funcionen los contadores:

  1) getDashboardStats():
     - Sigue llamando a la RPC `get_dashboard_stats` para métricas generales.
     - Para el conteo de clientes ACTIFS ahora prioriza el conteo directo
       desde la vista `users_with_subscription` (consulta con head:true y
       count:'exact'). Esto garantiza que la UI muestre la cantidad de usuarios
       con `has_active_subscription = true` incluso si la RPC no está
       actualizada o devuelve errores.

     - Razón: la vista une `user_subscriptions` y `payment_plans` y define
       `has_active_subscription`. Contar desde la vista evita inconsistencias
       y permite lógica de suscripción más precisa.

  2) getSubscriptionBreakdown():
     - Nueva función que llama a la RPC `get_subscription_breakdown`.
     - Si la RPC falla o devuelve vacío, realiza un fallback que consulta
       `users_with_subscription` y agrega los resultados por `duration_months`
       y `is_vip` en el cliente (contando `DISTINCT user_id`).
     - Esto permite que el frontend muestre el breakdown aunque la migración
       no esté aplicada en la base de datos (útil en entornos de desarrollo).

  Nota: mantener la vista `users_with_subscription` y los índices adecuados
  en `user_subscriptions` ayudará al rendimiento de estas consultas.
*/

export interface DashboardStats {
  totalActiveClients: number;
  totalClientsAllTime: number;
  newClientsThisMonth: number;
  growthPercentage: number;
}
 // CONTADOR DE LA CANTIDAD DE USUARIOS CON SUSCRIPCION ACTIVA
export const dashboardService = {
  async getDashboardStats(): Promise<DashboardStats> {
    // First try to get aggregate stats via the RPC
    const { data, error } = await supabase.rpc('get_dashboard_stats');

    let rpcStats: any = null;

    if (!error && data && data.length > 0) {
      rpcStats = data[0];
    } else if (error) {
      console.warn('get_dashboard_stats RPC failed, will fallback to direct queries:', error);
    }

// Consulta siempre la vista users_with_subscription para obtener un recuento preciso de usuarios con has_active_subscription = true. Usa head:true para obtener el recuento exacto sin recuperar filas.
    const { count, error: countError } = await supabase
      .from('users_with_subscription')
      .select('user_id', { count: 'exact', head: true })
      .eq('has_active_subscription', true);

    if (countError) {
      console.error('Error fetching active subscription count from view:', countError);
    }

    const totalActiveFromView = typeof count === 'number' ? count : 0;


// Construir el objeto de estadísticas final, priorizando el conteo activo basado en la vista y recurriendo a rpcStats cuando sea necesario para otros campos.
    return {
      totalActiveClients: totalActiveFromView || (rpcStats ? rpcStats.total_active || 0 : 0),
      totalClientsAllTime: rpcStats ? rpcStats.total_all_time || 0 : 0,
      newClientsThisMonth: rpcStats ? rpcStats.new_this_month || 0 : 0,
      growthPercentage: rpcStats ? rpcStats.growth_percentage || 0 : 0
    };
  }
,

  // New: get subscription breakdown via RPC
  async getSubscriptionBreakdown(): Promise<Array<{ duration_months: number; is_vip: boolean; active_count: number }>> {
    // Try RPC first
    const { data, error } = await supabase.rpc('get_subscription_breakdown');

    if (!error && data && (data as any[]).length > 0) {
      return (data as any[]).map((row) => ({
        duration_months: row.duration_months ?? 0,
        is_vip: !!row.is_vip,
        active_count: Number(row.active_count ?? 0),
      }));
    }

    if (error) {
      console.warn('get_subscription_breakdown RPC failed or returned empty, falling back to direct query:', error);
    } else {
      console.warn('get_subscription_breakdown RPC returned no rows, falling back to direct query');
    }

    // Fallback: query the view directly and aggregate client-side
    const { data: rows, error: rowsError } = await supabase
      .from('users_with_subscription')
      .select('user_id,duration_months,is_vip')
      .eq('has_active_subscription', true);

    if (rowsError) {
      console.error('Error querying users_with_subscription for fallback:', rowsError);
      return [];
    }

    if (!rows || rows.length === 0) return [];

    // Aggregate distinct user_id per (duration_months, is_vip)
    const map = new Map<string, Set<string>>();
    for (const r of rows as any[]) {
      const key = `${r.duration_months ?? 0}::${r.is_vip ? 1 : 0}`;
      if (!map.has(key)) map.set(key, new Set());
      map.get(key)!.add(String(r.user_id));
    }

    const result: Array<{ duration_months: number; is_vip: boolean; active_count: number }> = [];
    for (const [key, set] of map.entries()) {
      const [monthsStr, vipStr] = key.split('::');
      result.push({
        duration_months: Number(monthsStr),
        is_vip: vipStr === '1',
        active_count: set.size,
      });
    }

    // Sort by duration then vip
    result.sort((a, b) => a.duration_months - b.duration_months || Number(a.is_vip) - Number(b.is_vip));

    return result;
  }
};
