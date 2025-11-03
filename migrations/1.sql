
CREATE TABLE projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  post_type TEXT NOT NULL, -- 'single' or 'carousel'
  brand_colors TEXT NOT NULL, -- JSON string with color palette
  logo_url TEXT,
  include_icons BOOLEAN DEFAULT false,
  content TEXT NOT NULL, -- JSON string with card content
  generated_html TEXT, -- The generated HTML output
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_projects_created_at ON projects(created_at);
CREATE INDEX idx_projects_post_type ON projects(post_type);
