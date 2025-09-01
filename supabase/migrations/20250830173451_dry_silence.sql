/*
  # Create cultivation management tables

  1. New Tables
    - `tents`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `name` (text)
      - `type` (text)
      - `size` (text)
      - `temperature` (integer)
      - `humidity` (integer)
      - `light_schedule` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `plants`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `name` (text)
      - `strain` (text)
      - `stage` (text)
      - `tent_id` (uuid, foreign key to tents)
      - `planted_date` (date)
      - `expected_harvest_date` (date, nullable)
      - `photos` (jsonb)
      - `notes` (text)
      - `health` (text)
      - `height` (integer)
      - `last_watered` (date, nullable)
      - `last_fed` (date, nullable)
      - `days_in_stage` (integer)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `tasks`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `title` (text)
      - `description` (text)
      - `type` (text)
      - `priority` (text)
      - `status` (text)
      - `due_date` (date)
      - `plant_id` (uuid, foreign key to plants, nullable)
      - `tent_id` (uuid, foreign key to tents, nullable)
      - `assigned_to` (text)
      - `created_at` (timestamp)
      - `completed_at` (timestamp, nullable)
    
    - `feed_schedules`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `plant_id` (uuid, foreign key to plants)
      - `week` (integer)
      - `gaia_green_mix` (jsonb)
      - `supplements` (jsonb)
      - `ph` (decimal)
      - `ec` (decimal)
      - `scheduled_date` (date)
      - `completed` (boolean)
      - `created_at` (timestamp)
    
    - `grow_events`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `plant_id` (uuid, foreign key to plants)
      - `type` (text)
      - `description` (text)
      - `date` (timestamp)
      - `photos` (jsonb, nullable)
      - `data` (jsonb, nullable)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
*/

-- Create tents table
CREATE TABLE IF NOT EXISTS tents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  type text NOT NULL DEFAULT 'indoor',
  size text NOT NULL,
  temperature integer DEFAULT 70,
  humidity integer DEFAULT 50,
  light_schedule text DEFAULT '18/6',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create plants table
CREATE TABLE IF NOT EXISTS plants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  strain text NOT NULL,
  stage text NOT NULL DEFAULT 'seedling',
  tent_id uuid REFERENCES tents(id) ON DELETE SET NULL,
  planted_date date NOT NULL DEFAULT CURRENT_DATE,
  expected_harvest_date date,
  photos jsonb DEFAULT '[]'::jsonb,
  notes text DEFAULT '',
  health text DEFAULT 'excellent',
  height integer DEFAULT 0,
  last_watered date,
  last_fed date,
  days_in_stage integer DEFAULT 1,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text DEFAULT '',
  type text NOT NULL DEFAULT 'monitoring',
  priority text DEFAULT 'medium',
  status text DEFAULT 'pending',
  due_date date NOT NULL,
  plant_id uuid REFERENCES plants(id) ON DELETE CASCADE,
  tent_id uuid REFERENCES tents(id) ON DELETE SET NULL,
  assigned_to text DEFAULT 'You',
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

-- Create feed_schedules table
CREATE TABLE IF NOT EXISTS feed_schedules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  plant_id uuid REFERENCES plants(id) ON DELETE CASCADE NOT NULL,
  week integer NOT NULL,
  gaia_green_mix jsonb NOT NULL DEFAULT '{}'::jsonb,
  supplements jsonb DEFAULT '[]'::jsonb,
  ph decimal(3,1) DEFAULT 6.2,
  ec decimal(3,1) DEFAULT 1.2,
  scheduled_date date NOT NULL,
  completed boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create grow_events table
CREATE TABLE IF NOT EXISTS grow_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  plant_id uuid REFERENCES plants(id) ON DELETE CASCADE NOT NULL,
  type text NOT NULL,
  description text NOT NULL,
  date timestamptz NOT NULL DEFAULT now(),
  photos jsonb DEFAULT '[]'::jsonb,
  data jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE tents ENABLE ROW LEVEL SECURITY;
ALTER TABLE plants ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE feed_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE grow_events ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for tents
CREATE POLICY "Users can manage their own tents"
  ON tents
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for plants
CREATE POLICY "Users can manage their own plants"
  ON plants
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for tasks
CREATE POLICY "Users can manage their own tasks"
  ON tasks
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for feed_schedules
CREATE POLICY "Users can manage their own feed schedules"
  ON feed_schedules
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for grow_events
CREATE POLICY "Users can manage their own grow events"
  ON grow_events
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_plants_user_id ON plants(user_id);
CREATE INDEX IF NOT EXISTS idx_plants_tent_id ON plants(tent_id);
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_plant_id ON tasks(plant_id);
CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON tasks(due_date);
CREATE INDEX IF NOT EXISTS idx_feed_schedules_user_id ON feed_schedules(user_id);
CREATE INDEX IF NOT EXISTS idx_feed_schedules_plant_id ON feed_schedules(plant_id);
CREATE INDEX IF NOT EXISTS idx_grow_events_user_id ON grow_events(user_id);
CREATE INDEX IF NOT EXISTS idx_grow_events_plant_id ON grow_events(plant_id);
CREATE INDEX IF NOT EXISTS idx_tents_user_id ON tents(user_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_tents_updated_at BEFORE UPDATE ON tents FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_plants_updated_at BEFORE UPDATE ON plants FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
