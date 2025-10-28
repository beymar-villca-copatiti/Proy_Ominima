/*
  get_subscription_trend()

  Devuelve para cada combinación (duration_months, is_vip):
    - current_count: número de usuarios distintos con suscripción activa en la fecha actual
    - previous_count: número de usuarios distintos que estaban activos exactamente hace 1 mes
    - percent_change: porcentaje de cambio de previous -> current (positivo o negativo), redondeado a 1 decimal

  Nota sobre cálculo:
  - current_count: se considera activo si started_at <= now() AND expires_at > now()
  - previous_count: se considera activo si started_at <= (now() - interval '1 month') AND expires_at > (now() - interval '1 month')
  - Ambos conteos usan COUNT(DISTINCT user_id) para evitar duplicados.
  - Los resultados se agrupan por `payment_plans.duration_months` y `payment_plans.is_vip`.
*/

CREATE OR REPLACE FUNCTION get_subscription_trend()
RETURNS TABLE (
  duration_months integer,
  is_vip boolean,
  current_count bigint,
  previous_count bigint,
  percent_change numeric
) 
LANGUAGE sql
SECURITY DEFINER
AS $$
WITH plan_join AS (
  -- Join subscriptions to plans to get duration/is_vip
  SELECT
    us.user_id,
    pp.duration_months,
    pp.is_vip,
    us.started_at,
    us.expires_at
  FROM user_subscriptions us
  LEFT JOIN payment_plans pp ON us.payment_plan_id = pp.id
),
dates AS (
  SELECT now() as now_ts, (now() - interval '1 month') as prev_ts
),
current_active AS (
  SELECT duration_months, is_vip, COUNT(DISTINCT user_id) AS cnt
  FROM plan_join, dates
  WHERE started_at <= dates.now_ts
    AND expires_at > dates.now_ts
  GROUP BY duration_months, is_vip
),
previous_active AS (
  SELECT duration_months, is_vip, COUNT(DISTINCT user_id) AS cnt
  FROM plan_join, dates
  WHERE started_at <= dates.prev_ts
    AND expires_at > dates.prev_ts
  GROUP BY duration_months, is_vip
),
all_keys AS (
  SELECT duration_months, is_vip FROM current_active
  UNION
  SELECT duration_months, is_vip FROM previous_active
)
SELECT
  ak.duration_months,
  ak.is_vip,
  COALESCE(c.cnt, 0) AS current_count,
  COALESCE(p.cnt, 0) AS previous_count,
  -- percent change: ((current - previous) / NULLIF(previous,0)) * 100
  CASE
    WHEN COALESCE(p.cnt,0) = 0 AND COALESCE(c.cnt,0) = 0 THEN 0
    WHEN COALESCE(p.cnt,0) = 0 AND COALESCE(c.cnt,0) > 0 THEN 100
    ELSE ROUND(((COALESCE(c.cnt,0) - COALESCE(p.cnt,0))::numeric / COALESCE(p.cnt,0)::numeric) * 100, 1)
  END AS percent_change
FROM all_keys ak
LEFT JOIN current_active c ON c.duration_months = ak.duration_months AND c.is_vip = ak.is_vip
LEFT JOIN previous_active p ON p.duration_months = ak.duration_months AND p.is_vip = ak.is_vip
ORDER BY ak.duration_months, ak.is_vip;

$$;
