import { Project } from "@/shared/types";

interface DesignConfig {
  fontFamily: string;
  customFontUrl?: string;
  logoUrl?: string;
  logoIconUrl?: string;
  tagline?: string;
}

export function generateModernGradient(project: Project, designConfig: DesignConfig): string {
  const { content, logo_url, image_url } = project;
  const brand_colors = project.brand_colors || {
    primary: '#3B82F6',
    secondary: '#8B5CF6',
    text: '#FFFFFF',
    background: '#1F2937',
  };

  const { fontFamily, customFontUrl, logoUrl } = designConfig;
  const fontImport = customFontUrl || `https://fonts.googleapis.com/css2?family=${fontFamily.replace(' ', '+')}:wght@400;600;700;800;900&display=swap`;

  const cards = content.map((card, index) => {
    const hasImage = image_url && index === 0;
    
    return `
      <div class="card" data-card="${index + 1}">
        <div class="card-background">
          ${hasImage ? `
            <div class="image-layer" style="background-image: url('${image_url}');"></div>
            <div class="gradient-overlay"></div>
          ` : `
            <div class="gradient-base"></div>
          `}
          <div class="mesh-gradient"></div>
        </div>
        
        <div class="card-content">
          ${index > 0 ? `<div class="card-number">${index + 1}</div>` : ''}
          
          <div class="content-wrapper">
            <h1 class="title">${card.title}</h1>
            ${card.content ? `<p class="description">${card.content}</p>` : ''}
          </div>
          
          ${logoUrl || logo_url ? `
            <div class="logo-container">
              <img src="${logoUrl || logo_url}" alt="Logo" class="logo">
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modern Gradient Card</title>
    <style>
        @import url('${fontImport}');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: '${fontFamily}', sans-serif;
            background: #0a0a0a;
            padding: 40px 20px;
            display: flex;
            flex-wrap: wrap;
            gap: 40px;
            justify-content: center;
            min-height: 100vh;
        }
        
        .card {
            width: 1080px;
            height: 1350px;
            position: relative;
            overflow: hidden;
            box-shadow: 0 50px 100px rgba(0, 0, 0, 0.8);
        }
        
        .card-background {
            position: absolute;
            inset: 0;
        }
        
        .gradient-base {
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, ${brand_colors.primary} 0%, ${brand_colors.secondary} 100%);
        }
        
        .image-layer {
            position: absolute;
            inset: 0;
            background-size: cover;
            background-position: center;
        }
        
        .gradient-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, ${brand_colors.primary}E6 0%, ${brand_colors.secondary}E6 100%);
            mix-blend-mode: multiply;
        }
        
        .mesh-gradient {
            position: absolute;
            inset: 0;
            background: 
                radial-gradient(at 20% 30%, ${brand_colors.primary}80 0px, transparent 50%),
                radial-gradient(at 80% 70%, ${brand_colors.secondary}80 0px, transparent 50%),
                radial-gradient(at 50% 50%, ${brand_colors.primary}40 0px, transparent 60%);
            opacity: 0.8;
        }
        
        .card-content {
            position: relative;
            z-index: 2;
            height: 100%;
            padding: 80px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            color: ${brand_colors.text};
        }
        
        .card-number {
            position: absolute;
            top: 60px;
            right: 60px;
            width: 70px;
            height: 70px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(20px);
            border: 2px solid rgba(255, 255, 255, 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 32px;
            font-weight: 800;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
        
        .content-wrapper {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 40px;
            text-align: center;
        }
        
        .title {
            font-size: 96px;
            font-weight: 900;
            line-height: 1;
            letter-spacing: -3px;
            text-transform: uppercase;
            text-shadow: 0 4px 40px rgba(0, 0, 0, 0.5);
        }
        
        .description {
            font-size: 36px;
            font-weight: 400;
            line-height: 1.5;
            opacity: 0.95;
            max-width: 900px;
            margin: 0 auto;
            text-shadow: 0 2px 20px rgba(0, 0, 0, 0.4);
        }
        
        .logo-container {
            display: flex;
            justify-content: center;
            align-items: center;
        }
        
        .logo {
            max-height: 80px;
            max-width: 300px;
            object-fit: contain;
            filter: drop-shadow(0 4px 20px rgba(0, 0, 0, 0.4));
        }
    </style>
</head>
<body>
    ${cards}
</body>
</html>
  `;
}
