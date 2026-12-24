/*
  # Create Raspberry Production Database Schema

  1. New Tables
    - `raspberry_varieties`: Stores variety information
      - id (uuid, primary key)
      - name (text, unique)
      - valve (text)
      - total_plants (integer)
      - notes (text)
      - created_at (timestamp)
      - updated_at (timestamp)

    - `raspberry_daily_production`: Stores daily production records
      - id (uuid, primary key)
      - date (date, unique)
      - variety_id (uuid, FK to raspberry_varieties)
      - good_quality_kg (numeric)
      - small_size_kg (numeric)
      - red_kg (numeric)
      - process_kg (numeric)
      - total_kg (numeric)
      - created_at (timestamp)
      - updated_at (timestamp)
      - synced_at (timestamp)

    - `raspberry_monthly_summary`: Pre-calculated monthly aggregates
      - id (uuid, primary key)
      - month (date)
      - variety_id (uuid, FK)
      - good_quality_kg (numeric)
      - small_size_kg (numeric)
      - red_kg (numeric)
      - process_kg (numeric)
      - total_kg (numeric)
      - yield_per_plant (numeric)
      - process_percentage (numeric)
      - created_at (timestamp)
      - updated_at (timestamp)

    - `excel_sync_log`: Tracks all Excel sync operations
      - id (uuid, primary key)
      - sync_type (text: import/export)
      - status (text: pending/success/conflict/error)
      - records_count (integer)
      - conflict_count (integer)
      - error_message (text)
      - file_hash (text)
      - created_at (timestamp)
      - resolved_at (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated user access

  3. Indexes
    - Add indexes for frequently queried columns (date, variety_id)
    - Add index for sync_log queries
*/

CREATE TABLE IF NOT EXISTS raspberry_varieties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  valve text,
  total_plants integer DEFAULT 0,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS raspberry_daily_production (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date NOT NULL,
  variety_id uuid NOT NULL REFERENCES raspberry_varieties(id),
  good_quality_kg numeric(10,2) DEFAULT 0,
  small_size_kg numeric(10,2) DEFAULT 0,
  red_kg numeric(10,2) DEFAULT 0,
  process_kg numeric(10,2) DEFAULT 0,
  total_kg numeric(10,2) DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  synced_at timestamptz,
  UNIQUE(date, variety_id)
);

CREATE TABLE IF NOT EXISTS raspberry_monthly_summary (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  month date NOT NULL,
  variety_id uuid NOT NULL REFERENCES raspberry_varieties(id),
  good_quality_kg numeric(10,2) DEFAULT 0,
  small_size_kg numeric(10,2) DEFAULT 0,
  red_kg numeric(10,2) DEFAULT 0,
  process_kg numeric(10,2) DEFAULT 0,
  total_kg numeric(10,2) DEFAULT 0,
  yield_per_plant numeric(10,4) DEFAULT 0,
  process_percentage numeric(5,2) DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(month, variety_id)
);

CREATE TABLE IF NOT EXISTS excel_sync_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sync_type text NOT NULL CHECK (sync_type IN ('import', 'export')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'success', 'conflict', 'error')),
  records_count integer DEFAULT 0,
  conflict_count integer DEFAULT 0,
  error_message text,
  file_hash text,
  created_at timestamptz DEFAULT now(),
  resolved_at timestamptz
);

CREATE INDEX IF NOT EXISTS idx_daily_production_date ON raspberry_daily_production(date);
CREATE INDEX IF NOT EXISTS idx_daily_production_variety ON raspberry_daily_production(variety_id);
CREATE INDEX IF NOT EXISTS idx_monthly_summary_month ON raspberry_monthly_summary(month);
CREATE INDEX IF NOT EXISTS idx_monthly_summary_variety ON raspberry_monthly_summary(variety_id);
CREATE INDEX IF NOT EXISTS idx_sync_log_created ON excel_sync_log(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sync_log_status ON excel_sync_log(status);

ALTER TABLE raspberry_varieties ENABLE ROW LEVEL SECURITY;
ALTER TABLE raspberry_daily_production ENABLE ROW LEVEL SECURITY;
ALTER TABLE raspberry_monthly_summary ENABLE ROW LEVEL SECURITY;
ALTER TABLE excel_sync_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated users to read all raspberry data"
  ON raspberry_varieties FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to read daily production"
  ON raspberry_daily_production FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to read monthly summary"
  ON raspberry_monthly_summary FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to read sync logs"
  ON excel_sync_log FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to insert daily production"
  ON raspberry_daily_production FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update daily production"
  ON raspberry_daily_production FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to insert varieties"
  ON raspberry_varieties FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update varieties"
  ON raspberry_varieties FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to insert monthly summary"
  ON raspberry_monthly_summary FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update monthly summary"
  ON raspberry_monthly_summary FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to insert sync logs"
  ON excel_sync_log FOR INSERT
  TO authenticated
  WITH CHECK (true);
