import type { Migration } from './migration';

/** v1 schema (§12.2). Shipped: never edit, add a new migration instead. */
export const initialSchema: Migration = {
  version: 1,
  sql: `
CREATE TABLE IF NOT EXISTS foods (
  id TEXT PRIMARY KEY,
  source TEXT NOT NULL CHECK (source IN ('seed','custom','usda','off')),
  source_ref TEXT,
  name_ar TEXT,
  name_en TEXT,
  category TEXT NOT NULL,
  meal_times TEXT,
  kcal_100g REAL NOT NULL,
  protein_100g REAL NOT NULL,
  carbs_100g REAL NOT NULL,
  fat_100g REAL NOT NULL,
  serving_g REAL NOT NULL DEFAULT 100,
  serving_label_ar TEXT,
  serving_label_en TEXT,
  keywords TEXT,
  search_text TEXT NOT NULL,
  is_estimate INTEGER NOT NULL DEFAULT 0,
  is_favorite INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_foods_search ON foods(search_text);
CREATE INDEX IF NOT EXISTS idx_foods_category ON foods(category);

CREATE TABLE IF NOT EXISTS food_logs (
  id TEXT PRIMARY KEY,
  food_id TEXT REFERENCES foods(id) ON DELETE SET NULL,
  food_name_ar TEXT,
  food_name_en TEXT,
  date TEXT NOT NULL,
  meal_time TEXT NOT NULL CHECK (meal_time IN ('breakfast','lunch','dinner','snack')),
  grams REAL NOT NULL,
  kcal REAL NOT NULL,
  protein REAL NOT NULL,
  carbs REAL NOT NULL,
  fat REAL NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_logs_date ON food_logs(date);

CREATE TABLE IF NOT EXISTS weight_logs (
  date TEXT PRIMARY KEY,
  weight_kg REAL NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS water_logs (
  id TEXT PRIMARY KEY,
  date TEXT NOT NULL,
  ml INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_water_date ON water_logs(date);

CREATE TABLE IF NOT EXISTS online_search_cache (
  provider TEXT NOT NULL,
  query TEXT NOT NULL,
  payload TEXT NOT NULL,
  fetched_at INTEGER NOT NULL,
  PRIMARY KEY (provider, query)
);
`,
};
