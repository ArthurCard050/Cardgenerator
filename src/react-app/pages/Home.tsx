import { useState, useEffect } from 'react';
import { Plus, Sparkles, Instagram, Settings, Palette } from 'lucide-react';
import { Link } from 'react-router';
import ProjectForm from '@/react-app/components/ProjectForm';
import ProjectList from '@/react-app/components/ProjectList';
import { useProjects } from '@/react-app/hooks/useProjects';
import { CreateProject } from '@/shared/types';

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { projects, loading, error, createProject, generateHTML, deleteProject } = useProjects();

  // Load custom font
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const handleCreateProject = async (projectData: CreateProject) => {
    setSubmitting(true);
    try {
      await createProject(projectData);
      setShowForm(false);
    } catch (err) {
      console.error('Error creating project:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Instagram className="w-7 h-7 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  CardCrafter Pro
                </h1>
                <p className="text-sm text-gray-500 font-medium">Crie cards profissionais em segundos</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Link
                to="/brand-settings"
                className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-gray-300 hover:shadow-md transition-all"
              >
                <Settings className="w-5 h-5" />
                <span className="hidden sm:inline">Configurações</span>
              </Link>
              
              <button
                onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Plus className="w-5 h-5" />
                <span>Novo Projeto</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        {!showForm && projects.length === 0 && !loading && (
          <div className="text-center py-16 mb-12">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-pulse" />
              </div>
            </div>
            
            <h2 className="text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Crie cards incríveis para o Instagram
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Gerador inteligente com dimensionamento automático de texto, CSS complexo e identidade visual profissional
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Instagram className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Dimensões Perfeitas</h3>
                <p className="text-gray-600 text-sm">Cards otimizados para 1080x1350px com dimensionamento inteligente de texto</p>
              </div>
              
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Palette className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Design Profissional</h3>
                <p className="text-gray-600 text-sm">CSS complexo com gradientes, sombras e animações sutis</p>
              </div>
              
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Sparkles className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Posts & Carrosséis</h3>
                <p className="text-gray-600 text-sm">Suporte completo para posts únicos e carrosséis com indicadores</p>
              </div>
            </div>
            
            <button
              onClick={() => setShowForm(true)}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg text-lg"
            >
              Criar Meu Primeiro Projeto
            </button>
          </div>
        )}

        {/* Project Form */}
        {showForm && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Novo Projeto</h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <Plus className="w-6 h-6 transform rotate-45" />
              </button>
            </div>
            
            <ProjectForm onSubmit={handleCreateProject} loading={submitting} />
          </div>
        )}

        {/* Projects Section */}
        {projects.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Meus Projetos</h2>
              <span className="text-sm text-gray-600">{projects.length} projeto{projects.length !== 1 ? 's' : ''}</span>
            </div>
            
            <ProjectList
              projects={projects}
              loading={loading}
              error={error}
              onGenerate={generateHTML}
              onDelete={deleteProject}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/70 backdrop-blur-md border-t border-gray-200/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Instagram className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">CardCrafter Pro</span>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              Feito com ❤️ para criadores de conteúdo que buscam excelência visual
            </p>
            <p className="text-xs text-gray-400">
              © 2025 CardCrafter Pro. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
