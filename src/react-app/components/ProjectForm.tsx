import { useState, useEffect } from 'react';
import { Plus, Trash2, Palette, Globe, Image as ImageIcon, Sparkles } from 'lucide-react';
import { CreateProject, BrandColors, CardContent } from '@/shared/types';
import { useBrandSettings } from '@/react-app/hooks/useBrandSettings';
import ImageSelector from './ImageSelector';
import IconPicker from './IconPicker';
import TemplateSelector from './TemplateSelector';
import type { TemplateStyle } from '@/shared/templates';

interface ProjectFormProps {
  onSubmit: (project: CreateProject) => Promise<void>;
  loading?: boolean;
}

export default function ProjectForm({ onSubmit, loading = false }: ProjectFormProps) {
  const { activeBrand } = useBrandSettings();
  const [showImageSelector, setShowImageSelector] = useState(false);
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [selectedCardIndex, setSelectedCardIndex] = useState(0);
  
  const [formData, setFormData] = useState<CreateProject>({
    name: '',
    post_type: 'single',
    template: 'modern-gradient',
    brand_colors: {
      primary: '#3B82F6',
      secondary: '#8B5CF6',
      text: '#FFFFFF',
      background: '#1F2937',
    },
    logo_url: '',
    include_icons: true,
    content: [{ title: '', content: '', icon: '' }],
    use_image: false,
    image_url: '',
    image_format: 'png',
  });

  // Update form data when active brand changes
  useEffect(() => {
    if (activeBrand) {
      setFormData(prev => ({
        ...prev,
        brand_colors: {
          primary: activeBrand.primary_color,
          secondary: activeBrand.secondary_color,
          text: activeBrand.text_color,
          background: activeBrand.background_color,
        } as BrandColors,
        logo_url: activeBrand.logo_url || '',
        brand_settings_id: activeBrand.id,
      }));
    }
  }, [activeBrand]);

  const addCard = () => {
    setFormData(prev => ({
      ...prev,
      content: [...prev.content, { title: '', content: '', icon: '' }],
    }));
  };

  const removeCard = (index: number) => {
    if (formData.content.length > 1) {
      setFormData(prev => ({
        ...prev,
        content: prev.content.filter((_, i) => i !== index),
      }));
    }
  };

  const updateCard = (index: number, field: keyof CardContent, value: string) => {
    setFormData(prev => ({
      ...prev,
      content: prev.content.map((card, i) =>
        i === index ? { ...card, [field]: value } : card
      ),
    }));
  };

  const updateBrandColor = (field: keyof BrandColors, value: string) => {
    setFormData(prev => ({
      ...prev,
      brand_colors: {
        primary: prev.brand_colors?.primary || '#3B82F6',
        secondary: prev.brand_colors?.secondary || '#8B5CF6',
        text: prev.brand_colors?.text || '#FFFFFF',
        background: prev.brand_colors?.background || '#1F2937',
        [field]: value,
      },
    }));
  };

  const handleSelectImage = (url: string) => {
    setFormData(prev => ({ ...prev, image_url: url }));
    setShowImageSelector(false);
  };

  const handleSelectIcon = (icon: string) => {
    updateCard(selectedCardIndex, 'icon', icon);
    setShowIconPicker(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Project Basic Info */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Informações do Projeto</h3>
          
          <div className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Nome do Projeto
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Meu projeto incrível"
                required
              />
            </div>

            <div>
              <label htmlFor="post_type" className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Post
              </label>
              <select
                id="post_type"
                value={formData.post_type}
                onChange={(e) => setFormData(prev => ({ ...prev, post_type: e.target.value as 'single' | 'carousel' }))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="single">Post Único</option>
                <option value="carousel">Carrossel</option>
              </select>
            </div>
          </div>
        </div>

        {/* Template Selection */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <TemplateSelector
            selected={formData.template}
            onSelect={(template: TemplateStyle) => setFormData(prev => ({ ...prev, template }))}
          />
        </div>

        {/* Logo and Settings */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Configurações Visuais</h3>
          
          <div className="space-y-6">
            <div>
              <label htmlFor="logo_url" className="block text-sm font-medium text-gray-700 mb-2">
                URL da Logo (opcional)
              </label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="url"
                  id="logo_url"
                  value={formData.logo_url}
                  onChange={(e) => setFormData(prev => ({ ...prev, logo_url: e.target.value }))}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="https://exemplo.com/logo.png"
                />
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="include_icons"
                checked={formData.include_icons}
                onChange={(e) => setFormData(prev => ({ ...prev, include_icons: e.target.checked }))}
                className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-200 rounded focus:ring-blue-500"
              />
              <label htmlFor="include_icons" className="text-sm font-medium text-gray-700">
                Incluir biblioteca de ícones (Font Awesome)
              </label>
            </div>
          </div>
        </div>

        {/* Image Settings */}
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 shadow-sm border border-purple-100">
          <div className="flex items-center space-x-3 mb-6">
            <ImageIcon className="w-6 h-6 text-purple-600" />
            <h3 className="text-xl font-semibold text-gray-900">Imagem de Fundo</h3>
          </div>

          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="use_image"
                checked={formData.use_image}
                onChange={(e) => setFormData(prev => ({ ...prev, use_image: e.target.checked }))}
                className="w-5 h-5 text-purple-600 bg-gray-100 border-gray-200 rounded focus:ring-purple-500"
              />
              <label htmlFor="use_image" className="text-sm font-medium text-gray-700">
                Usar imagem de fundo no primeiro card
              </label>
            </div>

            {formData.use_image && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Formato da Imagem
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="image_format"
                        value="png"
                        checked={formData.image_format === 'png'}
                        onChange={(e) => setFormData(prev => ({ ...prev, image_format: e.target.value as 'png' | 'jpeg' }))}
                        className="w-4 h-4 text-purple-600"
                      />
                      <span className="text-sm font-medium text-gray-700">PNG (sem fundo)</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="image_format"
                        value="jpeg"
                        checked={formData.image_format === 'jpeg'}
                        onChange={(e) => setFormData(prev => ({ ...prev, image_format: e.target.value as 'png' | 'jpeg' }))}
                        className="w-4 h-4 text-purple-600"
                      />
                      <span className="text-sm font-medium text-gray-700">JPEG (com fundo)</span>
                    </label>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowImageSelector(true)}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  {formData.image_url ? 'Alterar Imagem' : 'Selecionar ou Enviar Imagem'}
                </button>

                {formData.image_url && (
                  <div className="relative rounded-xl overflow-hidden">
                    <img
                      src={formData.image_url}
                      alt="Selected"
                      className="w-full h-48 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, image_url: '' }))}
                      className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Brand Colors */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Palette className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-900">Cores da Marca</h3>
            </div>
            {activeBrand && (
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-lg">
                Usando: {activeBrand.name}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {formData.brand_colors && Object.entries(formData.brand_colors).map(([key, value]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                  {key === 'primary' && 'Primária'}
                  {key === 'secondary' && 'Secundária'}
                  {key === 'text' && 'Texto'}
                  {key === 'background' && 'Fundo'}
                </label>
                <div className="relative">
                  <input
                    type="color"
                    value={value}
                    onChange={(e) => updateBrandColor(key as keyof BrandColors, e.target.value)}
                    className="w-full h-12 rounded-xl border border-gray-200 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => updateBrandColor(key as keyof BrandColors, e.target.value)}
                    className="mt-2 w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Card Content */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Conteúdo dos Cards</h3>
            <button
              type="button"
              onClick={addCard}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Adicionar Card</span>
            </button>
          </div>

          <div className="space-y-6">
            {formData.content.map((card, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6 relative">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium text-gray-900">Card {index + 1}</h4>
                  {formData.content.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeCard(index)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ícone (opcional)
                    </label>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCardIndex(index);
                          setShowIconPicker(true);
                        }}
                        className="flex-1 px-4 py-3 border border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
                      >
                        {card.icon ? (
                          <>
                            <i className={`${card.icon} text-2xl text-blue-600`}></i>
                            <span className="text-sm text-gray-600">Alterar ícone</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-5 h-5 text-gray-400" />
                            <span className="text-sm text-gray-600">Selecionar ícone</span>
                          </>
                        )}
                      </button>
                      {card.icon && (
                        <button
                          type="button"
                          onClick={() => updateCard(index, 'icon', '')}
                          className="px-4 py-3 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-all"
                        >
                          Remover
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Título
                    </label>
                    <input
                      type="text"
                      value={card.title}
                      onChange={(e) => updateCard(index, 'title', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Título do card..."
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Conteúdo
                    </label>
                    <textarea
                      value={card.content}
                      onChange={(e) => updateCard(index, 'content', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all h-32 resize-none"
                      placeholder="Conteúdo do card..."
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
        >
          {loading ? 'Criando projeto...' : 'Criar Projeto'}
        </button>
      </form>

      {showImageSelector && (
        <ImageSelector
          onSelectImage={handleSelectImage}
          onClose={() => setShowImageSelector(false)}
        />
      )}

      {showIconPicker && (
        <IconPicker
          onSelectIcon={handleSelectIcon}
          onClose={() => setShowIconPicker(false)}
        />
      )}
    </>
  );
}
