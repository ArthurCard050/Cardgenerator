export type TemplateStyle = 
  | 'modern-gradient'
  | 'minimal-dark'
  | 'glassmorphism'
  | 'bold-typography'
  | 'split-content'
  | 'image-overlay';

export interface Template {
  id: TemplateStyle;
  name: string;
  description: string;
  preview: string;
  category: 'modern' | 'minimal' | 'bold' | 'creative';
}

export const templates: Template[] = [
  {
    id: 'modern-gradient',
    name: 'Gradiente Moderno',
    description: 'Design vibrante com gradientes suaves e tipografia bold',
    preview: '🎨',
    category: 'modern',
  },
  {
    id: 'minimal-dark',
    name: 'Minimalista Escuro',
    description: 'Fundo escuro com elementos minimalistas e paleta de cores',
    preview: '🌑',
    category: 'minimal',
  },
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    description: 'Efeito de vidro fosco com blur e transparência',
    preview: '💎',
    category: 'modern',
  },
  {
    id: 'bold-typography',
    name: 'Tipografia Bold',
    description: 'Foco em tipografia grande e impactante',
    preview: '🔤',
    category: 'bold',
  },
  {
    id: 'split-content',
    name: 'Conteúdo Dividido',
    description: 'Layout dividido com imagem e texto',
    preview: '📐',
    category: 'creative',
  },
  {
    id: 'image-overlay',
    name: 'Overlay de Imagem',
    description: 'Imagem de fundo com overlay colorido',
    preview: '🖼️',
    category: 'creative',
  },
];
