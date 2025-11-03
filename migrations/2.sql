
CREATE TABLE brand_settings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  primary_color TEXT NOT NULL,
  secondary_color TEXT NOT NULL,
  text_color TEXT NOT NULL,
  background_color TEXT NOT NULL,
  font_family TEXT NOT NULL,
  custom_font_url TEXT,
  logo_url TEXT,
  logo_icon_url TEXT,
  tagline TEXT,
  description TEXT,
  website TEXT,
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_brand_settings_is_active ON brand_settings(is_active);
