/*
  # Add yield tracking to plants table

  1. Schema Changes
    - Add `final_yield` column to plants table (numeric, nullable)
    - Add `yield_unit` column to plants table (text, default 'grams')
    - Add `harvest_date` column to plants table (date, nullable)

  2. Security
    - No changes to RLS policies needed (existing policies cover new columns)

  3. Notes
    - Yield tracking only applies to harvested plants
    - Default unit is grams but can be changed to ounces
    - Harvest date separate from expected harvest date for actual tracking
*/

-- Add yield tracking columns to plants table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'plants' AND column_name = 'final_yield'
  ) THEN
    ALTER TABLE plants ADD COLUMN final_yield numeric(8,2);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'plants' AND column_name = 'yield_unit'
  ) THEN
    ALTER TABLE plants ADD COLUMN yield_unit text DEFAULT 'grams';
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'plants' AND column_name = 'harvest_date'
  ) THEN
    ALTER TABLE plants ADD COLUMN harvest_date date;
  END IF;
END $$;
