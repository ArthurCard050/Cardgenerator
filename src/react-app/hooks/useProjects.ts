import { useState, useEffect } from 'react';
import { ProjectResponse, CreateProject } from '@/shared/types';

export function useProjects() {
  const [projects, setProjects] = useState<ProjectResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/projects');
      if (!response.ok) {
        throw new Error('Failed to fetch projects');
      }
      const data = await response.json();
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const createProject = async (projectData: CreateProject): Promise<ProjectResponse> => {
    const response = await fetch('/api/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(projectData),
    });

    if (!response.ok) {
      throw new Error('Failed to create project');
    }

    const newProject = await response.json();
    setProjects(prev => [newProject, ...prev]);
    return newProject;
  };

  const generateHTML = async (projectId: number): Promise<string> => {
    const response = await fetch(`/api/projects/${projectId}/generate`, {
      method: 'POST',
    });

    if (!response.ok) {
      throw new Error('Failed to generate HTML');
    }

    const { html } = await response.json();
    
    // Update the project in the local state
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? { ...project, generated_html: html }
          : project
      )
    );

    return html;
  };

  const deleteProject = async (projectId: number): Promise<void> => {
    const response = await fetch(`/api/projects/${projectId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete project');
    }

    setProjects(prev => prev.filter(project => project.id !== projectId));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return {
    projects,
    loading,
    error,
    createProject,
    generateHTML,
    deleteProject,
    refetch: fetchProjects,
  };
}
