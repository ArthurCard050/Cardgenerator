import { Project } from "@/shared/types";

interface DesignConfig {
  fontFamily: string;
  customFontUrl?: string;
  logoUrl?: string;
  logoIconUrl?: string;
  tagline?: string;
}

export function generateMinimalDark(project: Project, designConfig: DesignConfig): string {
  const { content, logo_url, image_url } = project;
  const brand_colors = project.brand_colors || {
    primary: '#3B82F6',
    secondary: '#8B5CF6',
    text: '#FFFFFF',
    background: '#0A0A0A',
  };

  const { fontFamily, customFontUrl, logoUrl } = designConfig;
  const fontImport = customFontUrl || `https://fonts.googleapis.com/css2?family=${fontFamily.replace(' ', '+')}:wght@300;400;500;600;700&display=swap`;

  const cards = content.map((card, index) => {
    const hasImage = image_url && index === 0;
    
    return `
      <div class="card" data-card="${index + 1}">
        <div class="card-background">
          ${hasImage ? `
            <div class="image-section" style="background-image: url('${image_url}');"></div>
          ` : ''}
        </div>
        
        <div class="card-content">
          ${index > 0 ? `<div class="card-indicator">${index}</div>` : ''}
          
          <div class="content-area">
            <div class="color-palette">
              <div class="color-swatch" style="background: ${brand_colors.primary};"></div>
              <div class="color-swatch" style="background: ${brand_colors.secondary};"></div>
              <div class="color-swatch" style="background: #64748B;"></div>
              <div class="color-swatch" style="background: #475569;"></div>
            </div>
            
            <h1 class="title">${card.title}</h1>
            
            ${card.content ? `<p class="description">${card.content}</p>` : ''}
            
            <div class="color-codes">
              <div class="code-item">
                <div class="code-dot" style="background: ${brand_colors.primary};"></div>
                <span>${brand_colors.primary}</span>
              </div>
              <div class="code-item">
                <div class="code-dot" style="background: ${brand_colors.secondary};"></div>
                <span>${brand_colors.secondary}</span>
              </div>
            </div>
          </div>
          
          ${logoUrl || logo_url ? `
            <div class="footer">
              <img src="${logoUrl || logo_url}" alt="Logo" class="logo">
              <div class="footer-text">Save for later</div>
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
    <title>Minimal Dark Card</title>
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
            background: ${brand_colors.background};
            box-shadow: 0 50px 100px rgba(0, 0, 0, 0.8);
        }
        
        .card-background {
            position: absolute;
            inset: 0;
        }
        
        .image-section {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 40%;
            background-size: cover;
            background-position: center;
            opacity: 0.3;
        }
        
        .card-content {
            position: relative;
            z-index: 2;
            height: 100%;
            padding: 100px 80px 80px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            color: ${brand_colors.text};
        }
        
        .card-indicator {
            position: absolute;
            top: 80px;
            right: 80px;
            width: 80px;
            height: 80px;
            border-radius: 50%;
            border: 3px solid ${brand_colors.text};
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 36px;
            font-weight: 700;
            opacity: 0.8;
        }
        
        .content-area {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 60px;
        }
        
        .color-palette {
            display: flex;
            gap: 20px;
            justify-content: center;
        }
        
        .color-swatch {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
        }
        
        .title {
            font-size: 72px;
            font-weight: 700;
            line-height: 1.1;
            text-align: center;
            letter-spacing: -1px;
        }
        
        .description {
            font-size: 28px;
            font-weight: 300;
            line-height: 1.6;
            text-align: center;
            opacity: 0.8;
            max-width: 800px;
            margin: 0 auto;
        }
        
        .color-codes {
            display: flex;
            gap: 40px;
            justify-content: center;
            margin-top: 20px;
        }
        
        .code-item {
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 20px;
            font-weight: 500;
            font-family: 'Courier New', monospace;
            opacity: 0.7;
        }
        
        .code-dot {
            width: 24px;
            height: 24px;
            border-radius: 50%;
        }
        
        .footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 40px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .logo {
            max-height: 60px;
            max-width: 200px;
            object-fit: contain;
        }
        
        .footer-text {
            font-size: 18px;
            font-weight: 500;
            opacity: 0.6;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        .footer-text::before {
            content: '◼';
            font-size: 12px;
        }
    </style>
</head>
<body>
    ${cards}
</body>
</html>
  `;
}
