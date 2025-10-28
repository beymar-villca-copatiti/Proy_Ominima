-- Create a function to get the total subscription trend
create or replace function public.get_total_subscription_trend()
returns table (
    current_month_count bigint,
    previous_month_count bigint,
    percent_change numeric
) language plpgsql security definer as $$
declare
    current_month_start date;
    previous_month_start date;
begin
    -- Get the start of current and previous months
    current_month_start := date_trunc('month', current_date);
    previous_month_start := date_trunc('month', current_date - interval '1 month');

    return query
    with subscription_counts as (
        select 
            count(distinct case 
                when subscription_started_at >= current_month_start 
                and has_active_subscription = true 
                then user_id 
            end) as current_month,
            count(distinct case 
                when subscription_started_at >= previous_month_start 
                and subscription_started_at < current_month_start
                and has_active_subscription = true 
                then user_id 
            end) as previous_month
        from public.users_with_subscription
    )
    select 
        current_month::bigint as current_month_count,
        previous_month::bigint as previous_month_count,
        case 
            when previous_month = 0 then 100
            else round(((current_month - previous_month)::numeric / previous_month::numeric * 100)::numeric, 2)
        end as percent_change
    from subscription_counts;
end;
$$;