
ALTER TABLE projects ADD COLUMN image_url TEXT;
ALTER TABLE projects ADD COLUMN image_format TEXT DEFAULT 'png';
ALTER TABLE projects ADD COLUMN use_image BOOLEAN DEFAULT false;
