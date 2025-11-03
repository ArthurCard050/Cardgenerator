-- Rollback: Remove template column from projects table
ALTER TABLE projects DROP COLUMN template;
