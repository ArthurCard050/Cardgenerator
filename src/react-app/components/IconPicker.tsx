import { useState } from 'react';
import { X, Search } from 'lucide-react';

interface IconPickerProps {
  onSelectIcon: (icon: string) => void;
  onClose: () => void;
}

const POPULAR_ICONS = [
  // Business & Finance
  { name: 'Dinheiro', icon: 'fas fa-dollar-sign' },
  { name: 'Gráfico', icon: 'fas fa-chart-line' },
  { name: 'Alvo', icon: 'fas fa-bullseye' },
  { name: 'Troféu', icon: 'fas fa-trophy' },
  { name: 'Estrela', icon: 'fas fa-star' },
  { name: 'Foguete', icon: 'fas fa-rocket' },
  
  // Communication
  { name: 'Megafone', icon: 'fas fa-bullhorn' },
  { name: 'Comentário', icon: 'fas fa-comment' },
  { name: 'Mensagem', icon: 'fas fa-envelope' },
  { name: 'Telefone', icon: 'fas fa-phone' },
  
  // Technology
  { name: 'Lâmpada', icon: 'fas fa-lightbulb' },
  { name: 'Celular', icon: 'fas fa-mobile-alt' },
  { name: 'Laptop', icon: 'fas fa-laptop' },
  { name: 'Código', icon: 'fas fa-code' },
  
  // Social
  { name: 'Coração', icon: 'fas fa-heart' },
  { name: 'Curtir', icon: 'fas fa-thumbs-up' },
  { name: 'Usuário', icon: 'fas fa-user' },
  { name: 'Usuários', icon: 'fas fa-users' },
  
  // Education
  { name: 'Livro', icon: 'fas fa-book' },
  { name: 'Graduação', icon: 'fas fa-graduation-cap' },
  { name: 'Certificado', icon: 'fas fa-certificate' },
  
  // Health & Fitness
  { name: 'Coração Saúde', icon: 'fas fa-heartbeat' },
  { name: 'Corrida', icon: 'fas fa-running' },
  { name: 'Maçã', icon: 'fas fa-apple-alt' },
  
  // Shopping
  { name: 'Carrinho', icon: 'fas fa-shopping-cart' },
  { name: 'Sacola', icon: 'fas fa-shopping-bag' },
  { name: 'Tag', icon: 'fas fa-tag' },
  { name: 'Presente', icon: 'fas fa-gift' },
  
  // Navigation
  { name: 'Casa', icon: 'fas fa-home' },
  { name: 'Localização', icon: 'fas fa-map-marker-alt' },
  { name: 'Mapa', icon: 'fas fa-map' },
  
  // Weather
  { name: 'Sol', icon: 'fas fa-sun' },
  { name: 'Lua', icon: 'fas fa-moon' },
  { name: 'Nuvem', icon: 'fas fa-cloud' },
  
  // Tools
  { name: 'Ferramentas', icon: 'fas fa-tools' },
  { name: 'Engrenagem', icon: 'fas fa-cog' },
  { name: 'Chave', icon: 'fas fa-key' },
  
  // Media
  { name: 'Foto', icon: 'fas fa-camera' },
  { name: 'Vídeo', icon: 'fas fa-video' },
  { name: 'Música', icon: 'fas fa-music' },
  
  // Time
  { name: 'Relógio', icon: 'fas fa-clock' },
  { name: 'Calendário', icon: 'fas fa-calendar' },
  
  // Action
  { name: 'Check', icon: 'fas fa-check' },
  { name: 'Mais', icon: 'fas fa-plus' },
  { name: 'Atenção', icon: 'fas fa-exclamation-triangle' },
  { name: 'Info', icon: 'fas fa-info-circle' },
];

export default function IconPicker({ onSelectIcon, onClose }: IconPickerProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredIcons = POPULAR_ICONS.filter(icon =>
    icon.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Selecionar Ícone</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Search */}
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar ícones..."
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Icons Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
            {filteredIcons.map((icon) => (
              <button
                key={icon.icon}
                onClick={() => onSelectIcon(icon.icon)}
                className="group flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-blue-50 hover:ring-2 hover:ring-blue-500 transition-all"
                title={icon.name}
              >
                <i className={`${icon.icon} text-3xl text-gray-700 group-hover:text-blue-600 transition-colors`}></i>
                <span className="text-xs text-gray-600 text-center">{icon.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
