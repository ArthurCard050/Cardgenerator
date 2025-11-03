import { ProjectResponse } from '@/shared/types';
import ProjectCard from './ProjectCard';
import { FolderOpen } from 'lucide-react';

interface ProjectListProps {
  projects: ProjectResponse[];
  loading: boolean;
  error: string | null;
  onGenerate: (projectId: number) => Promise<string>;
  onDelete: (projectId: number) => Promise<void>;
}

export default function ProjectList({ projects, loading, error, onGenerate, onDelete }: ProjectListProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">Erro ao carregar projetos</div>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="text-center py-12">
        <FolderOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhum projeto encontrado</h3>
        <p className="text-gray-600">Crie seu primeiro projeto para começar a gerar cards incríveis!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onGenerate={onGenerate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
