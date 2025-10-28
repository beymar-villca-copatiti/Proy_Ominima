/*
  Create get_subscription_breakdown() function

  Purpose:
  - Devuelve el conteo de usuarios con suscripción activa agrupado por
    `duration_months` y `is_vip`.
  - Usa COUNT(DISTINCT user_id) para evitar duplicados si la vista
    `users_with_subscription` contiene múltiples filas históricas por usuario.

  Nota de despliegue:
  - Esta RPC es preferible para el frontend porque realiza la agregación
    en la base de datos (más eficiente). El frontend también tiene un
    fallback que consulta la vista directamente si la RPC no está disponible.
*/

CREATE OR REPLACE FUNCTION get_subscription_breakdown()
RETURNS TABLE (
  duration_months integer,
  is_vip boolean,
  active_count bigint
) 
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT
    COALESCE(duration_months, 0) AS duration_months,
    COALESCE(is_vip, false) AS is_vip,
    COUNT(DISTINCT user_id) AS active_count
  FROM public.users_with_subscription
  WHERE has_active_subscription = true
  GROUP BY duration_months, is_vip
  ORDER BY duration_months, is_vip;
$$;
