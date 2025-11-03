-- Migration: Add template column to projects table
ALTER TABLE projects ADD COLUMN template TEXT DEFAULT 'modern-gradient';
