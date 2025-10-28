export interface Reservation {
  id?: string;
  user_id?: string;
  scheduled_at: string;
  calendly_url: string;
  event_uri: string;
  status: string;
  created_at?: string; //timestamptz
  updated_at?: string; //timestamptz
  comment?: string;
}

export interface Call {
  type: string;
  client: string;
  datetime: string;
}

export interface Client {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  full_name: string;
  birth_date?: string;
  profile_picture?: string;
  gender: string;
  weight_kg?: number;
  height_cm?: number;
  accepted_terms?: boolean;
}

export interface workout_exercises_view {
  workout_plan_exercise_id: string;
  workout_plan_day_id: string;
  exercise_order: string;
  sets_target: string;
  reps_target: string;
  superset_group: string;
  added_to_plan_at: string; //timestamptz
  exercise_id: string;
  exercise_name: string;
  movement_type: string;
  muscle_group: string;
  equipment_needed: string;
  exercise_is_active: boolean;
  exercise_created_at: string; //timestamptz
  exercise_image: string;
}

export interface nutrition_day_food_overrides {
  id: string;
  user_id: string;
  original_program_food_id: string;
  override_date: string; //date
  new_food_id: string;
  new_food_order: string;
  new_quality: string;
  new_unit_measurement: string;
  is_deleted: boolean;
  created_at?: string; //timestamptz
  custom_food_name?: string;
  custom_protein?: string;
  custom_carbohydrate?: string;
  custom_fat?: string;
}

export interface measurement {
  //date: '', neck: 38, hips: 94, weight: 70
  id?: string;
  user_id: string;
  measure_date: string; //date
  neck: number;
  neck_active: boolean;
  shoulder_width: number;
  shoulder_width_active: boolean;
  chest: number;
  chest_active: boolean;
  arm: number;
  arm_active: boolean;
  waist: number;
  waist_active: boolean;
  hips: number;
  glutes: number;
  glutes_active: boolean;
  thigh: number;
  thigh_active: boolean;
  calf: number;
  calf_active: boolean;
  created_at?: string; //timestamptz
  updated_at?: string; //timestamptz
  height: number;
  weight: number;
}

export interface progress_photos {
  id: string;
  user_id: string;
  progress_date: string;
  photo_face: string;
  photo_side: string;
  photo_profile: string;
  created_at?: string;
}

export interface workout_excesises {
  workout_plan_exercise_id: number;
  workout_plan_day_id: number;
  exercise_id: number;
  exercise_order: number;
  sets_target: number;
  reps_target: number;
  superset_group: number;
  workout_plan_id: number;
  day_of_week: number;
  day_name: string;
  exercise_name: string;
  muscle_group: string;
  movement_type: string;
  equipment_needed: string;
  exercise_image: string;
  log_id?: number;
  user_id?: string;
  completed_date: string;
  exercise_comments?: string;
  is_personal_record?: boolean;
  log_created_at?: string;
}
