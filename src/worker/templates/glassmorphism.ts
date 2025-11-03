import { Project } from "@/shared/types";

interface DesignConfig {
  fontFamily: string;
  customFontUrl?: string;
  logoUrl?: string;
  logoIconUrl?: string;
  tagline?: string;
}

export function generateGlassmorphism(project: Project, designConfig: DesignConfig): string {
  const { content, logo_url, image_url } = project;
  const brand_colors = project.brand_colors || {
    primary: '#3B82F6',
    secondary: '#8B5CF6',
    text: '#FFFFFF',
    background: '#1F2937',
  };

  const { fontFamily, customFontUrl, logoUrl } = designConfig;
  const fontImport = customFontUrl || `https://fonts.googleapis.com/css2?family=${fontFamily.replace(' ', '+')}:wght@400;500;600;700;800&display=swap`;

  const cards = content.map((card, index) => {
    const hasImage = image_url && index === 0;
    
    return `
      <div class="card" data-card="${index + 1}">
        <div class="card-background">
          ${hasImage ? `
            <div class="bg-image" style="background-image: url('${image_url}');"></div>
          ` : ''}
          <div class="gradient-bg"></div>
          <div class="blur-circles">
            <div class="circle circle-1"></div>
            <div class="circle circle-2"></div>
            <div class="circle circle-3"></div>
          </div>
        </div>
        
        <div class="card-content">
          ${index > 0 ? `<div class="card-badge">${index}/${content.length}</div>` : ''}
          
          <div class="glass-container">
            <div class="content-wrapper">
              <h1 class="title">${card.title}</h1>
              ${card.content ? `<p class="description">${card.content}</p>` : ''}
            </div>
          </div>
          
          ${logoUrl || logo_url ? `
            <div class="logo-glass">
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
    <title>Glassmorphism Card</title>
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
        
        .bg-image {
            position: absolute;
            inset: 0;
            background-size: cover;
            background-position: center;
            filter: blur(40px) brightness(0.7);
            transform: scale(1.1);
        }
        
        .gradient-bg {
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, ${brand_colors.primary}40 0%, ${brand_colors.secondary}40 100%);
        }
        
        .blur-circles {
            position: absolute;
            inset: 0;
        }
        
        .circle {
            position: absolute;
            border-radius: 50%;
            filter: blur(80px);
            opacity: 0.6;
        }
        
        .circle-1 {
            width: 500px;
            height: 500px;
            background: ${brand_colors.primary};
            top: -100px;
            left: -100px;
        }
        
        .circle-2 {
            width: 600px;
            height: 600px;
            background: ${brand_colors.secondary};
            bottom: -150px;
            right: -150px;
        }
        
        .circle-3 {
            width: 400px;
            height: 400px;
            background: ${brand_colors.primary};
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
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
        
        .card-badge {
            position: absolute;
            top: 60px;
            right: 60px;
            padding: 16px 32px;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px) saturate(180%);
            border-radius: 50px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            font-size: 24px;
            font-weight: 700;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }
        
        .glass-container {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 60px;
            background: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(30px) saturate(180%);
            border-radius: 40px;
            border: 1px solid rgba(255, 255, 255, 0.15);
            box-shadow: 
                0 8px 32px rgba(0, 0, 0, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }
        
        .content-wrapper {
            text-align: center;
            display: flex;
            flex-direction: column;
            gap: 40px;
        }
        
        .title {
            font-size: 88px;
            font-weight: 800;
            line-height: 1.1;
            letter-spacing: -2px;
            text-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
        }
        
        .description {
            font-size: 32px;
            font-weight: 400;
            line-height: 1.6;
            opacity: 0.9;
            max-width: 800px;
            margin: 0 auto;
        }
        
        .logo-glass {
            padding: 30px 50px;
            background: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(20px) saturate(180%);
            border-radius: 30px;
            border: 1px solid rgba(255, 255, 255, 0.15);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            align-self: center;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }
        
        .logo {
            max-height: 70px;
            max-width: 250px;
            object-fit: contain;
        }
    </style>
</head>
<body>
    ${cards}
</body>
</html>
  `;
}
