import { Project } from "@/shared/types";

interface DesignConfig {
  fontFamily: string;
  customFontUrl?: string;
  logoUrl?: string;
  logoIconUrl?: string;
  tagline?: string;
}

export function generatePremiumCardHTML(project: Project, designConfig: DesignConfig): string {
  const { post_type, logo_url, include_icons, content, use_image, image_url, image_format } = project;
  
  const brand_colors = project.brand_colors || {
    primary: '#3B82F6',
    secondary: '#8B5CF6',
    text: '#FFFFFF',
    background: '#1F2937',
  };
  
  const { fontFamily, customFontUrl, logoUrl, logoIconUrl, tagline } = designConfig;
  const fontImport = customFontUrl || `https://fonts.googleapis.com/css2?family=${fontFamily.replace(' ', '+')}:wght@300;400;500;600;700;800;900&display=swap`;
  
  const calculateTextStyles = (text: string, isTitle: boolean = false) => {
    const charCount = text.length;
    
    if (isTitle) {
      if (charCount > 80) return { size: 48, weight: 800, lineHeight: 1.05, spacing: -2 };
      if (charCount > 50) return { size: 64, weight: 800, lineHeight: 1.1, spacing: -2 };
      if (charCount > 30) return { size: 80, weight: 800, lineHeight: 1.1, spacing: -2 };
      return { size: 96, weight: 900, lineHeight: 1, spacing: -3 };
    } else {
      if (charCount > 300) return { size: 24, weight: 400, lineHeight: 1.5, spacing: 0 };
      if (charCount > 200) return { size: 28, weight: 400, lineHeight: 1.5, spacing: 0 };
      if (charCount > 100) return { size: 32, weight: 500, lineHeight: 1.5, spacing: 0 };
      return { size: 36, weight: 500, lineHeight: 1.6, spacing: 0 };
    }
  };

  const iconLibrary = include_icons ? 
    '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" crossorigin="anonymous" />' : '';
  
  const cards = content.map((card, index) => {
    const titleStyles = calculateTextStyles(card.title, true);
    const contentStyles = calculateTextStyles(card.content, false);
    const isCarousel = post_type === "carousel";
    const cardNumber = isCarousel ? `${index + 1}/${content.length}` : '';
    const isCoverCard = index === 0;
    const isLastCard = index === content.length - 1;
    
    const cardIcon = card.icon ? `<i class="${card.icon} card-icon"></i>` : '';
    
    let backgroundStyle = '';
    if (use_image && image_url && index === 0) {
      const overlayOpacity = image_format === 'png' ? 0.75 : 0.85;
      backgroundStyle = `
        background-image: linear-gradient(135deg, ${brand_colors.primary}${Math.round(overlayOpacity * 255).toString(16)}, ${brand_colors.secondary}${Math.round(overlayOpacity * 255).toString(16)}), url('${image_url}');
        background-size: cover;
        background-position: center;
        background-blend-mode: overlay;
      `;
    }
    
    return `
      <div class="card ${isCoverCard ? 'cover-card' : ''} ${isLastCard && isCarousel ? 'cta-card' : ''}" data-card="${index + 1}">
        <div class="card-background" style="${backgroundStyle}">
          <div class="pattern-overlay"></div>
          <div class="gradient-overlay"></div>
          <div class="noise-overlay"></div>
        </div>
        
        <div class="card-content">
          ${isCarousel && !isCoverCard ? `<div class="card-number">${cardNumber}</div>` : ''}
          
          <div class="content-area ${isCoverCard ? 'cover-content' : ''}">
            ${cardIcon}
            <h1 class="card-title" style="
              font-size: ${titleStyles.size}px;
              font-weight: ${titleStyles.weight};
              line-height: ${titleStyles.lineHeight};
              letter-spacing: ${titleStyles.spacing}px;
            ">${card.title}</h1>
            
            ${card.content ? `
              <div class="card-text-wrapper">
                <p class="card-text" style="
                  font-size: ${contentStyles.size}px;
                  font-weight: ${contentStyles.weight};
                  line-height: ${contentStyles.lineHeight};
                  letter-spacing: ${contentStyles.spacing}px;
                ">${card.content}</p>
              </div>
            ` : ''}
            
            ${isLastCard && isCarousel ? `
              <div class="cta-buttons">
                <div class="cta-button">
                  <i class="fas fa-bookmark"></i>
                  <span>Salvar</span>
                </div>
                <div class="cta-button">
                  <i class="fas fa-share-nodes"></i>
                  <span>Compartilhar</span>
                </div>
              </div>
            ` : ''}
          </div>
          
          ${isCoverCard && tagline ? `<div class="tagline">${tagline}</div>` : ''}
          
          <div class="logo-area">
            ${logoIconUrl ? `<img src="${logoIconUrl}" alt="Icon" class="logo-icon">` : ''}
            ${logoUrl || logo_url ? `<img src="${logoUrl || logo_url}" alt="Logo" class="logo">` : ''}
          </div>
          
          ${isCoverCard && isCarousel ? '<div class="swipe-indicator"><i class="fas fa-chevron-right"></i> Arraste para ver mais</div>' : ''}
        </div>
        
        ${isCoverCard ? '<div class="decorative-elements"><div class="deco-circle"></div><div class="deco-square"></div><div class="deco-triangle"></div></div>' : ''}
      </div>
    `;
  }).join('');

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Instagram Cards - Premium Design</title>
    ${iconLibrary}
    <style>
        @import url('${fontImport}');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: '${fontFamily}', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
            background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%);
            padding: 40px 20px;
            display: flex;
            flex-wrap: wrap;
            gap: 40px;
            justify-content: center;
            min-height: 100vh;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }
        
        .card {
            width: 1080px;
            height: 1350px;
            position: relative;
            overflow: hidden;
            border-radius: 0;
            box-shadow: 
                0 50px 100px rgba(0, 0, 0, 0.5),
                0 0 0 1px rgba(255, 255, 255, 0.05);
        }
        
        .card-background {
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, ${brand_colors.primary} 0%, ${brand_colors.secondary} 100%);
        }
        
        .pattern-overlay {
            position: absolute;
            inset: 0;
            background-image: 
                radial-gradient(circle at 25% 25%, ${brand_colors.primary}40 0%, transparent 50%),
                radial-gradient(circle at 75% 75%, ${brand_colors.secondary}40 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, ${brand_colors.primary}20 0%, transparent 60%);
            opacity: 0.6;
            mix-blend-mode: overlay;
        }
        
        .gradient-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(
                180deg,
                ${brand_colors.background}15 0%,
                transparent 30%,
                transparent 70%,
                ${brand_colors.background}25 100%
            );
        }
        
        .noise-overlay {
            position: absolute;
            inset: 0;
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
            opacity: 0.03;
            mix-blend-mode: overlay;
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
        
        .cover-card .card-content {
            padding: 100px 80px 80px;
        }
        
        .card-number {
            position: absolute;
            top: 50px;
            right: 50px;
            background: ${brand_colors.background}95;
            backdrop-filter: blur(20px) saturate(180%);
            color: ${brand_colors.text};
            padding: 16px 28px;
            border-radius: 50px;
            font-weight: 700;
            font-size: 22px;
            box-shadow: 
                0 8px 32px rgba(0, 0, 0, 0.3),
                0 0 0 1px rgba(255, 255, 255, 0.1);
        }
        
        .content-area {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 40px;
            text-align: center;
        }
        
        .cover-content {
            justify-content: flex-start;
            padding-top: 60px;
        }
        
        .card-icon {
            font-size: 120px;
            margin-bottom: 30px;
            opacity: 0.95;
            text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            background: linear-gradient(135deg, ${brand_colors.text} 0%, ${brand_colors.text}cc 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .card-title {
            text-shadow: 
                0 4px 30px rgba(0, 0, 0, 0.4),
                0 2px 10px rgba(0, 0, 0, 0.3);
            text-transform: uppercase;
            word-wrap: break-word;
            hyphens: auto;
        }
        
        .cover-card .card-title {
            text-align: left;
            background: linear-gradient(135deg, ${brand_colors.text} 0%, ${brand_colors.text}dd 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .card-text-wrapper {
            max-width: 900px;
            margin: 0 auto;
        }
        
        .card-text {
            text-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
            opacity: 0.96;
            word-wrap: break-word;
            hyphens: auto;
        }
        
        .tagline {
            position: absolute;
            top: 50px;
            left: 80px;
            font-size: 18px;
            font-weight: 600;
            letter-spacing: 3px;
            text-transform: uppercase;
            opacity: 0.7;
            text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }
        
        .logo-area {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            margin-top: auto;
        }
        
        .logo-icon {
            max-height: 60px;
            max-width: 60px;
            object-fit: contain;
            filter: drop-shadow(0 4px 15px rgba(0, 0, 0, 0.3));
        }
        
        .logo {
            max-height: 70px;
            max-width: 250px;
            object-fit: contain;
            filter: drop-shadow(0 4px 15px rgba(0, 0, 0, 0.3));
        }
        
        .swipe-indicator {
            position: absolute;
            bottom: 60px;
            left: 50%;
            transform: translateX(-50%);
            background: ${brand_colors.background}95;
            backdrop-filter: blur(20px) saturate(180%);
            color: ${brand_colors.text};
            padding: 20px 40px;
            border-radius: 50px;
            font-weight: 700;
            font-size: 20px;
            display: flex;
            align-items: center;
            gap: 12px;
            box-shadow: 
                0 8px 32px rgba(0, 0, 0, 0.3),
                0 0 0 1px rgba(255, 255, 255, 0.1);
            animation: swipePulse 2s ease-in-out infinite;
        }
        
        .swipe-indicator i {
            animation: swipeArrow 1.5s ease-in-out infinite;
        }
        
        .cta-buttons {
            display: flex;
            gap: 30px;
            justify-content: center;
            margin-top: 50px;
        }
        
        .cta-button {
            background: ${brand_colors.background}95;
            backdrop-filter: blur(20px) saturate(180%);
            color: ${brand_colors.text};
            padding: 24px 48px;
            border-radius: 50px;
            font-weight: 700;
            font-size: 24px;
            display: flex;
            align-items: center;
            gap: 15px;
            box-shadow: 
                0 8px 32px rgba(0, 0, 0, 0.3),
                0 0 0 1px rgba(255, 255, 255, 0.1);
            transition: transform 0.3s ease;
            cursor: pointer;
        }
        
        .cta-button:hover {
            transform: translateY(-2px) scale(1.02);
        }
        
        .decorative-elements {
            position: absolute;
            inset: 0;
            pointer-events: none;
            overflow: hidden;
        }
        
        .deco-circle,
        .deco-square,
        .deco-triangle {
            position: absolute;
            opacity: 0.1;
        }
        
        .deco-circle {
            width: 400px;
            height: 400px;
            border-radius: 50%;
            border: 3px solid ${brand_colors.text};
            top: -100px;
            right: -100px;
        }
        
        .deco-square {
            width: 300px;
            height: 300px;
            border: 3px solid ${brand_colors.text};
            bottom: -80px;
            left: -80px;
            transform: rotate(45deg);
        }
        
        .deco-triangle {
            width: 0;
            height: 0;
            border-left: 200px solid transparent;
            border-right: 200px solid transparent;
            border-bottom: 350px solid ${brand_colors.text};
            opacity: 0.05;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(15deg);
        }
        
        @keyframes swipePulse {
            0%, 100% { 
                transform: translateX(-50%) scale(1);
                opacity: 1;
            }
            50% { 
                transform: translateX(-50%) scale(1.03);
                opacity: 0.9;
            }
        }
        
        @keyframes swipeArrow {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(5px); }
        }
        
        @media (max-width: 1200px) {
            .card {
                transform: scale(0.75);
                margin: -168px -135px;
            }
        }
        
        @media (max-width: 900px) {
            .card {
                transform: scale(0.5);
                margin: -337px -270px;
            }
        }
    </style>
</head>
<body>
    ${cards}
</body>
</html>
  `;
}
