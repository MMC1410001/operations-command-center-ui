import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export type RaspberryVariety = {
  id: string;
  name: string;
  valve: string;
  total_plants: number;
  notes: string;
  created_at: string;
  updated_at: string;
};

export type RaspberryDailyProduction = {
  id: string;
  date: string;
  variety_id: string;
  good_quality_kg: number;
  small_size_kg: number;
  red_kg: number;
  process_kg: number;
  total_kg: number;
  created_at: string;
  updated_at: string;
  synced_at: string | null;
};

export type RaspberryMonthlySummary = {
  id: string;
  month: string;
  variety_id: string;
  good_quality_kg: number;
  small_size_kg: number;
  red_kg: number;
  process_kg: number;
  total_kg: number;
  yield_per_plant: number;
  process_percentage: number;
  created_at: string;
  updated_at: string;
};

export type ExcelSyncLog = {
  id: string;
  sync_type: 'import' | 'export';
  status: 'pending' | 'success' | 'conflict' | 'error';
  records_count: number;
  conflict_count: number;
  error_message: string | null;
  file_hash: string | null;
  created_at: string;
  resolved_at: string | null;
};
