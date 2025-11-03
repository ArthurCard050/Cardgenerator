import { Project } from "@/shared/types";
import { generateModernGradient } from "./templates/modernGradient";
import { generateMinimalDark } from "./templates/minimalDark";
import { generateGlassmorphism } from "./templates/glassmorphism";
import { generatePremiumCardHTML } from "./cardDesigner";

interface DesignConfig {
  fontFamily: string;
  customFontUrl?: string;
  logoUrl?: string;
  logoIconUrl?: string;
  tagline?: string;
}

export function generateCardByTemplate(
  project: Project,
  designConfig: DesignConfig
): string {
  const template = project.template || "modern-gradient";

  switch (template) {
    case "modern-gradient":
      return generateModernGradient(project, designConfig);
    
    case "minimal-dark":
      return generateMinimalDark(project, designConfig);
    
    case "glassmorphism":
      return generateGlassmorphism(project, designConfig);
    
    case "bold-typography":
    case "split-content":
    case "image-overlay":
      // Fallback to premium design for templates not yet implemented
      return generatePremiumCardHTML(project, designConfig);
    
    default:
      return generateModernGradient(project, designConfig);
  }
}
