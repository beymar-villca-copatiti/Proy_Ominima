/*
  # Create Dashboard Statistics Function

  1. New Functions
    - `get_dashboard_stats()` - Returns dashboard statistics including:
      - Total active clients (users with last_sign_in_at in current month)
      - Total clients all time
      - New clients this month
      - Growth percentage compared to last month

  2. Security
    - Function is available to authenticated users only
*/

/* NOTE (2025-10-27): Modificado para contar "active" clients usando la vista
  `public.users_with_subscription`. Anteriormente se contaban usuarios según
  `last_sign_in_at` en `auth.users`. Para evitar doble conteo cuando la vista
  tiene múltiples filas por usuario, usamos COUNT(DISTINCT user_id).

  Esta modificación permite que el dashboard muestre el número real de
  usuarios con suscripción activa (has_active_subscription = true) y
  garantiza compatibilidad con la nueva vista/mecanismo de suscripciones.
*/

CREATE OR REPLACE FUNCTION get_dashboard_stats()
RETURNS TABLE (
  total_active bigint,
  total_all_time bigint,
  new_this_month bigint,
  growth_percentage numeric
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  last_month_count bigint;
BEGIN
  SELECT COUNT(*)
  INTO total_all_time
  FROM auth.users;

-- Count active clients using the materialized view / view that exposes subscription status
  -- We consider a user active if they have an active subscription according to
  -- public.users_with_subscription.has_active_subscription = true
  -- Use COUNT(DISTINCT user_id) to avoid double-counting when the view contains
  -- multiple subscription rows per user.
  SELECT COUNT(DISTINCT user_id)
  INTO total_active
  FROM public.users_with_subscription
  WHERE has_active_subscription = true;

  SELECT COUNT(*)
  INTO new_this_month
  FROM auth.users
  WHERE created_at >= date_trunc('month', CURRENT_DATE);

  SELECT COUNT(*)
  INTO last_month_count
  FROM auth.users
  WHERE created_at >= date_trunc('month', CURRENT_DATE - INTERVAL '1 month')
    AND created_at < date_trunc('month', CURRENT_DATE);

  IF last_month_count > 0 THEN
    growth_percentage := ROUND(((new_this_month::numeric - last_month_count::numeric) / last_month_count::numeric) * 100, 1);
  ELSE
    growth_percentage := 0;
  END IF;

  RETURN QUERY SELECT total_active, total_all_time, new_this_month, growth_percentage;
END;
$$;

