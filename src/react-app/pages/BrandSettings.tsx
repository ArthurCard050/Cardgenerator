import { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Palette, Check, Trash2, Edit } from 'lucide-react';
import { Link } from 'react-router';
import BrandSettingsForm from '@/react-app/components/BrandSettingsForm';
import { useBrandSettings } from '@/react-app/hooks/useBrandSettings';
import { CreateBrandSettings, BrandSettingsResponse } from '@/shared/types';

export default function BrandSettings() {
  const [showForm, setShowForm] = useState(false);
  const [editingBrand, setEditingBrand] = useState<BrandSettingsResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const {
    brandSettings,
    loading,
    error,
    createBrandSettings,
    updateBrandSettings,
    setActiveBrandSettings,
    deleteBrandSettings,
  } = useBrandSettings();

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

  const handleCreateOrUpdate = async (data: CreateBrandSettings) => {
    setSubmitting(true);
    try {
      if (editingBrand) {
        await updateBrandSettings(editingBrand.id, data);
      } else {
        await createBrandSettings(data);
      }
      setShowForm(false);
      setEditingBrand(null);
    } catch (err) {
      console.error('Error saving brand settings:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (brand: BrandSettingsResponse) => {
    setEditingBrand(brand);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta configuração de marca?')) {
      try {
        await deleteBrandSettings(id);
      } catch (err) {
        console.error('Error deleting brand settings:', err);
      }
    }
  };

  const handleSetActive = async (id: number) => {
    try {
      await setActiveBrandSettings(id);
    } catch (err) {
      console.error('Error setting active brand:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Voltar</span>
              </Link>
              <div className="w-px h-6 bg-gray-300" />
              <div className="flex items-center space-x-3">
                <Palette className="w-8 h-8 text-blue-600" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    Configurações de Marca
                  </h1>
                  <p className="text-sm text-gray-600">Gerencie as identidades visuais</p>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => {
                setEditingBrand(null);
                setShowForm(!showForm);
              }}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <Plus className="w-5 h-5" />
              <span>Nova Marca</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Brand Settings Form */}
        {showForm && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingBrand ? 'Editar Marca' : 'Nova Marca'}
              </h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingBrand(null);
                }}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <Plus className="w-6 h-6 transform rotate-45" />
              </button>
            </div>
            
            <BrandSettingsForm
              onSubmit={handleCreateOrUpdate}
              loading={submitting}
              initialData={editingBrand || undefined}
              isEditing={!!editingBrand}
            />
          </div>
        )}

        {/* Brand Settings List */}
        {!showForm && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Marcas Cadastradas</h2>
              <span className="text-sm text-gray-600">
                {brandSettings.length} marca{brandSettings.length !== 1 ? 's' : ''}
              </span>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <div className="text-red-600 mb-4">Erro ao carregar marcas</div>
                <p className="text-gray-600">{error}</p>
              </div>
            ) : brandSettings.length === 0 ? (
              <div className="text-center py-12">
                <Palette className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhuma marca cadastrada</h3>
                <p className="text-gray-600 mb-6">Crie sua primeira configuração de marca para começar</p>
                <button
                  onClick={() => setShowForm(true)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105"
                >
                  Criar Primeira Marca
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {brandSettings.map((brand) => (
                  <div
                    key={brand.id}
                    className={`bg-white rounded-2xl p-6 shadow-sm border-2 transition-all ${
                      brand.is_active
                        ? 'border-blue-500 shadow-lg'
                        : 'border-gray-100 hover:shadow-lg'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{brand.name}</h3>
                          {brand.is_active && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-lg flex items-center space-x-1">
                              <Check className="w-3 h-3" />
                              <span>Ativa</span>
                            </span>
                          )}
                        </div>
                        {brand.tagline && (
                          <p className="text-sm text-gray-600 mb-2">{brand.tagline}</p>
                        )}
                        {brand.website && (
                          <a
                            href={brand.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-blue-600 hover:underline"
                          >
                            {brand.website}
                          </a>
                        )}
                      </div>

                      {brand.logo_icon_url && (
                        <img
                          src={brand.logo_icon_url}
                          alt={`${brand.name} icon`}
                          className="w-12 h-12 object-contain"
                        />
                      )}
                    </div>

                    {/* Color Palette */}
                    <div className="mb-4">
                      <p className="text-xs text-gray-500 mb-2">Paleta de Cores</p>
                      <div className="grid grid-cols-4 gap-2">
                        <div
                          className="h-8 rounded-lg border border-gray-200"
                          style={{ backgroundColor: brand.primary_color }}
                          title={`Primária: ${brand.primary_color}`}
                        />
                        <div
                          className="h-8 rounded-lg border border-gray-200"
                          style={{ backgroundColor: brand.secondary_color }}
                          title={`Secundária: ${brand.secondary_color}`}
                        />
                        <div
                          className="h-8 rounded-lg border border-gray-200"
                          style={{ backgroundColor: brand.text_color }}
                          title={`Texto: ${brand.text_color}`}
                        />
                        <div
                          className="h-8 rounded-lg border border-gray-200"
                          style={{ backgroundColor: brand.background_color }}
                          title={`Fundo: ${brand.background_color}`}
                        />
                      </div>
                    </div>

                    {/* Font Family */}
                    <div className="mb-4">
                      <p className="text-xs text-gray-500 mb-1">Fonte</p>
                      <p className="text-sm font-medium text-gray-900">{brand.font_family}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      {!brand.is_active && (
                        <button
                          onClick={() => handleSetActive(brand.id)}
                          className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <Check className="w-4 h-4" />
                          <span>Ativar</span>
                        </button>
                      )}
                      <button
                        onClick={() => handleEdit(brand)}
                        className="flex items-center space-x-1 px-3 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                        <span>Editar</span>
                      </button>
                      <button
                        onClick={() => handleDelete(brand.id)}
                        className="flex items-center space-x-1 px-3 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Excluir</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
