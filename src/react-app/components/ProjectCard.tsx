import { useState } from 'react';
import { Calendar, Eye, Code, Download, Loader2, Trash2, MoreVertical } from 'lucide-react';
import { ProjectResponse } from '@/shared/types';
import { Card, CardContent } from '@/react-app/components/ui/card';
import { Button } from '@/react-app/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/react-app/components/ui/alert-dialog';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  project: ProjectResponse;
  onGenerate: (projectId: number) => Promise<string>;
  onDelete: (projectId: number) => Promise<void>;
}

export default function ProjectCard({ project, onGenerate, onDelete }: ProjectCardProps) {
  const [generating, setGenerating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const handleGenerate = async () => {
    if (generating) return;
    
    setGenerating(true);
    try {
      await onGenerate(project.id);
    } catch (error) {
      console.error('Error generating HTML:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(project.id);
      setShowDeleteDialog(false);
    } catch (error) {
      console.error('Error deleting project:', error);
    } finally {
      setDeleting(false);
    }
  };

  const downloadHTML = () => {
    if (!project.generated_html) return;
    
    const blob = new Blob([project.generated_html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2 }}
      >
        <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
          
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {project.name}
                </h3>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(project.created_at)}</span>
                  </div>
                  <span className="px-3 py-1 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-full text-xs font-semibold border border-blue-200">
                    {project.post_type === 'single' ? '📄 Post Único' : '🎠 Carrossel'}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {project.brand_colors && (
                  <div 
                    className="w-10 h-10 rounded-lg shadow-md ring-2 ring-white"
                    style={{ 
                      background: `linear-gradient(135deg, ${project.brand_colors.primary}, ${project.brand_colors.secondary})`
                    }}
                  />
                )}
                
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowActions(!showActions)}
                    className="hover:bg-gray-100"
                  >
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                  
                  {showActions && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-10"
                    >
                      <button
                        onClick={() => {
                          setShowDeleteDialog(true);
                          setShowActions(false);
                        }}
                        className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        Excluir Projeto
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
                <span className="font-semibold">{project.content.length}</span>
                <span>card{project.content.length > 1 ? 's' : ''} no projeto</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                onClick={handleGenerate}
                disabled={generating}
                size="sm"
                className="flex-1"
              >
                {generating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Code className="w-4 h-4" />
                )}
                <span>{generating ? 'Gerando...' : 'Gerar HTML'}</span>
              </Button>

              {project.generated_html && (
                <>
                  <Button
                    onClick={() => setShowPreview(true)}
                    variant="outline"
                    size="sm"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>

                  <Button
                    onClick={() => setShowCode(true)}
                    variant="outline"
                    size="sm"
                  >
                    <Code className="w-4 h-4" />
                  </Button>

                  <Button
                    onClick={downloadHTML}
                    variant="outline"
                    size="sm"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. O projeto "{project.name}" será permanentemente excluído.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleting}
              className="bg-red-600 hover:bg-red-700"
            >
              {deleting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Excluindo...
                </>
              ) : (
                'Excluir'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Preview Modal */}
      {showPreview && project.generated_html && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-6xl max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Preview - {project.name}</h3>
              <button
                onClick={() => setShowPreview(false)}
                className="text-gray-500 hover:text-gray-700 text-xl font-bold"
              >
                ×
              </button>
            </div>
            <div className="p-6 overflow-auto max-h-[calc(90vh-120px)]">
              <iframe
                srcDoc={project.generated_html}
                className="w-full h-96 border border-gray-200 rounded-lg"
                title={`Preview of ${project.name}`}
              />
            </div>
          </div>
        </div>
      )}

      {/* Code Modal */}
      {showCode && project.generated_html && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-6xl max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Código HTML - {project.name}</h3>
              <button
                onClick={() => setShowCode(false)}
                className="text-gray-500 hover:text-gray-700 text-xl font-bold"
              >
                ×
              </button>
            </div>
            <div className="p-6 overflow-auto max-h-[calc(90vh-120px)]">
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-auto text-sm">
                <code>{project.generated_html}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
