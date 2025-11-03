import { templates, type TemplateStyle } from '@/shared/templates';
import { Card, CardContent } from '@/react-app/components/ui/card';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface TemplateSelectorProps {
  selected: TemplateStyle;
  onSelect: (template: TemplateStyle) => void;
}

export default function TemplateSelector({ selected, onSelect }: TemplateSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Escolha um Template</h3>
        <p className="text-sm text-gray-600">Selecione o estilo visual para seus cards</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {templates.map((template) => (
          <motion.div
            key={template.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card
              className={`cursor-pointer transition-all ${
                selected === template.id
                  ? 'ring-2 ring-blue-500 shadow-lg'
                  : 'hover:shadow-md'
              }`}
              onClick={() => onSelect(template.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="text-4xl">{template.preview}</div>
                  {selected === template.id && (
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                
                <h4 className="font-semibold text-gray-900 mb-1">{template.name}</h4>
                <p className="text-xs text-gray-600 line-clamp-2">{template.description}</p>
                
                <div className="mt-3">
                  <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                    {template.category}
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
