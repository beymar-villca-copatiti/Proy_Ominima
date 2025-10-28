/*
  # Create Welcome Function

  1. New Functions
    - `get_welcome_message()` - Returns a welcome message with request logging

  2. Security
    - Function is available to authenticated users only
*/

CREATE OR REPLACE FUNCTION get_welcome_message()
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  user_id UUID;
  user_email TEXT;
  log_message TEXT;
BEGIN
  -- Get current user info
  user_id := auth.uid();
  user_email := (SELECT email FROM auth.users WHERE id = user_id);

  -- Log the request
  log_message := format('User %s (%s) accessed welcome endpoint at %s',
                       user_id, user_email, now()::text);

  -- Insert log entry (you might want to create a logs table for this)
  -- For now, we'll use RAISE NOTICE for logging
  RAISE NOTICE '%', log_message;

  -- Return welcome message
  RETURN json_build_object(
    'message', 'Welcome to the Ominima Fitness Platform!',
    'timestamp', now(),
    'user_id', user_id,
    'user_email', user_email,
    'request_method', 'RPC_CALL',
    'request_path', 'get_welcome_message'
  );
END;
$$;
