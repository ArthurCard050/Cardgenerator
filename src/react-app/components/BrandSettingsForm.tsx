import { useState } from 'react';
import { Palette, Type, Image, Globe, Info } from 'lucide-react';
import { CreateBrandSettings } from '@/shared/types';

interface BrandSettingsFormProps {
  onSubmit: (data: CreateBrandSettings) => Promise<void>;
  loading?: boolean;
  initialData?: Partial<CreateBrandSettings>;
  isEditing?: boolean;
}

const FONT_OPTIONS = [
  'Inter',
  'Poppins',
  'Roboto',
  'Open Sans',
  'Montserrat',
  'Lato',
  'Raleway',
  'Playfair Display',
  'Bebas Neue',
  'Oswald',
];

export default function BrandSettingsForm({ onSubmit, loading = false, initialData, isEditing = false }: BrandSettingsFormProps) {
  const [formData, setFormData] = useState<CreateBrandSettings>({
    name: initialData?.name || '',
    primary_color: initialData?.primary_color || '#3B82F6',
    secondary_color: initialData?.secondary_color || '#8B5CF6',
    text_color: initialData?.text_color || '#FFFFFF',
    background_color: initialData?.background_color || '#000000',
    font_family: initialData?.font_family || 'Inter',
    custom_font_url: initialData?.custom_font_url || '',
    logo_url: initialData?.logo_url || '',
    logo_icon_url: initialData?.logo_icon_url || '',
    tagline: initialData?.tagline || '',
    description: initialData?.description || '',
    website: initialData?.website || '',
    is_active: initialData?.is_active || false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Information */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <Info className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-900">Informações Básicas</h3>
        </div>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome da Marca *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Minha Empresa"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Slogan
            </label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) => setFormData(prev => ({ ...prev, tagline: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Inovação que transforma"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descrição
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all h-24 resize-none"
              placeholder="Conte mais sobre sua marca..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Website
            </label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="url"
                value={formData.website}
                onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="https://minhaempresa.com"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Brand Colors */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <Palette className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-900">Paleta de Cores</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cor Primária
            </label>
            <div className="relative">
              <input
                type="color"
                value={formData.primary_color}
                onChange={(e) => setFormData(prev => ({ ...prev, primary_color: e.target.value }))}
                className="w-full h-12 rounded-xl border border-gray-200 cursor-pointer"
              />
              <input
                type="text"
                value={formData.primary_color}
                onChange={(e) => setFormData(prev => ({ ...prev, primary_color: e.target.value }))}
                className="mt-2 w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cor Secundária
            </label>
            <div className="relative">
              <input
                type="color"
                value={formData.secondary_color}
                onChange={(e) => setFormData(prev => ({ ...prev, secondary_color: e.target.value }))}
                className="w-full h-12 rounded-xl border border-gray-200 cursor-pointer"
              />
              <input
                type="text"
                value={formData.secondary_color}
                onChange={(e) => setFormData(prev => ({ ...prev, secondary_color: e.target.value }))}
                className="mt-2 w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cor do Texto
            </label>
            <div className="relative">
              <input
                type="color"
                value={formData.text_color}
                onChange={(e) => setFormData(prev => ({ ...prev, text_color: e.target.value }))}
                className="w-full h-12 rounded-xl border border-gray-200 cursor-pointer"
              />
              <input
                type="text"
                value={formData.text_color}
                onChange={(e) => setFormData(prev => ({ ...prev, text_color: e.target.value }))}
                className="mt-2 w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cor de Fundo
            </label>
            <div className="relative">
              <input
                type="color"
                value={formData.background_color}
                onChange={(e) => setFormData(prev => ({ ...prev, background_color: e.target.value }))}
                className="w-full h-12 rounded-xl border border-gray-200 cursor-pointer"
              />
              <input
                type="text"
                value={formData.background_color}
                onChange={(e) => setFormData(prev => ({ ...prev, background_color: e.target.value }))}
                className="mt-2 w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Typography */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <Type className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-900">Tipografia</h3>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fonte Principal
            </label>
            <select
              value={formData.font_family}
              onChange={(e) => setFormData(prev => ({ ...prev, font_family: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              {FONT_OPTIONS.map(font => (
                <option key={font} value={font}>{font}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL de Fonte Customizada (Google Fonts)
            </label>
            <input
              type="url"
              value={formData.custom_font_url}
              onChange={(e) => setFormData(prev => ({ ...prev, custom_font_url: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="https://fonts.googleapis.com/css2?family=..."
            />
            <p className="text-sm text-gray-500 mt-2">
              Cole a URL do Google Fonts para usar uma fonte personalizada
            </p>
          </div>
        </div>
      </div>

      {/* Logos */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <Image className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-900">Identidade Visual</h3>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL da Logo Principal
            </label>
            <input
              type="url"
              value={formData.logo_url}
              onChange={(e) => setFormData(prev => ({ ...prev, logo_url: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="https://exemplo.com/logo.png"
            />
            {formData.logo_url && (
              <div className="mt-3 flex justify-center p-4 bg-gray-50 rounded-xl">
                <img src={formData.logo_url} alt="Logo preview" className="max-h-20 object-contain" />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL do Ícone da Logo
            </label>
            <input
              type="url"
              value={formData.logo_icon_url}
              onChange={(e) => setFormData(prev => ({ ...prev, logo_icon_url: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="https://exemplo.com/icon.png"
            />
            {formData.logo_icon_url && (
              <div className="mt-3 flex justify-center p-4 bg-gray-50 rounded-xl">
                <img src={formData.logo_icon_url} alt="Icon preview" className="max-h-16 object-contain" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Active Toggle */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            id="is_active"
            checked={formData.is_active}
            onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
            className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-200 rounded focus:ring-blue-500"
          />
          <label htmlFor="is_active" className="text-sm font-medium text-gray-700">
            Definir como marca ativa (será usada por padrão em novos projetos)
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
      >
        {loading ? (isEditing ? 'Atualizando...' : 'Criando...') : (isEditing ? 'Atualizar Configurações' : 'Criar Configurações')}
      </button>
    </form>
  );
}
