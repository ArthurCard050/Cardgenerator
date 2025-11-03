import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { cors } from "hono/cors";
import { 
  CreateProjectSchema,
  CreateBrandSettingsSchema,
  type Project,
  type ProjectResponse,
  type BrandSettingsResponse 
} from "@/shared/types";
import { generateCardByTemplate } from "./templateManager";

interface UnsplashSearchResponse {
  results: Array<{
    id: string;
    urls: { regular: string; small: string; thumb: string };
    alt_description: string;
    user: { name: string; username: string };
    links: { download_location: string };
  }>;
  total: number;
}


const app = new Hono<{ Bindings: Env }>();

app.use("*", cors());

// ============= IMAGE ENDPOINTS =============

// Search Unsplash images
app.get("/api/images/search", async (c) => {
  try {
    const query = c.req.query("query");
    const perPage = c.req.query("per_page") || "12";
    
    if (!query) {
      return c.json({ error: "Query parameter is required" }, 400);
    }

    const accessKey = c.env.UNSPLASH_ACCESS_KEY;
    if (!accessKey) {
      return c.json({ error: "Unsplash API key not configured" }, 500);
    }

    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=${perPage}&orientation=portrait`,
      {
        headers: {
          Authorization: `Client-ID ${accessKey}`,
        },
      }
    );

    if (!response.ok) {
      return c.json({ error: "Failed to search images" }, 500);
    }

    const data = await response.json() as UnsplashSearchResponse;
    return c.json({
      results: data.results.map((photo) => ({
        id: photo.id,
        urls: {
          regular: photo.urls.regular,
          small: photo.urls.small,
          thumb: photo.urls.thumb,
        },
        alt_description: photo.alt_description,
        user: {
          name: photo.user.name,
          username: photo.user.username,
        },
        links: {
          download_location: photo.links.download_location,
        },
      })),
      total: data.total,
    });
  } catch (error) {
    console.error("Error searching images:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Upload image to R2
app.post("/api/images/upload", async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get("file") as File;
    
    if (!file) {
      return c.json({ error: "No file provided" }, 400);
    }

    const timestamp = Date.now();
    const fileName = `${timestamp}-${file.name}`;
    const key = `images/${fileName}`;

    await c.env.R2_BUCKET.put(key, file.stream(), {
      httpMetadata: {
        contentType: file.type,
      },
    });

    // Generate a URL for the uploaded image
    const url = `/api/images/${key}`;

    return c.json({ url, key });
  } catch (error) {
    console.error("Error uploading image:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Get image from R2
app.get("/api/images/*", async (c) => {
  try {
    const path = c.req.path.replace("/api/images/", "");
    
    const object = await c.env.R2_BUCKET.get(path);
    
    if (!object) {
      return c.json({ error: "Image not found" }, 404);
    }

    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set("etag", object.httpEtag);
    headers.set("cache-control", "public, max-age=31536000");

    return c.body(object.body, { headers });
  } catch (error) {
    console.error("Error getting image:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// ============= BRAND SETTINGS ENDPOINTS =============

// Get all brand settings
app.get("/api/brand-settings", async (c) => {
  try {
    const brands = await c.env.DB.prepare(`
      SELECT * FROM brand_settings ORDER BY is_active DESC, created_at DESC
    `).all();

    const response: BrandSettingsResponse[] = brands.results.map((brand: any) => ({
      id: brand.id,
      name: brand.name,
      primary_color: brand.primary_color,
      secondary_color: brand.secondary_color,
      text_color: brand.text_color,
      background_color: brand.background_color,
      font_family: brand.font_family,
      custom_font_url: brand.custom_font_url,
      logo_url: brand.logo_url,
      logo_icon_url: brand.logo_icon_url,
      tagline: brand.tagline,
      description: brand.description,
      website: brand.website,
      is_active: Boolean(brand.is_active),
      created_at: brand.created_at,
      updated_at: brand.updated_at,
    }));

    return c.json(response);
  } catch (error) {
    console.error("Error fetching brand settings:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Get active brand settings
app.get("/api/brand-settings/active", async (c) => {
  try {
    const brand = await c.env.DB.prepare(`
      SELECT * FROM brand_settings WHERE is_active = 1 LIMIT 1
    `).first();

    if (!brand) {
      return c.json({ error: "No active brand settings found" }, 404);
    }

    const response: BrandSettingsResponse = {
      id: brand.id as number,
      name: brand.name as string,
      primary_color: brand.primary_color as string,
      secondary_color: brand.secondary_color as string,
      text_color: brand.text_color as string,
      background_color: brand.background_color as string,
      font_family: brand.font_family as string,
      custom_font_url: brand.custom_font_url as string,
      logo_url: brand.logo_url as string,
      logo_icon_url: brand.logo_icon_url as string,
      tagline: brand.tagline as string,
      description: brand.description as string,
      website: brand.website as string,
      is_active: Boolean(brand.is_active),
      created_at: brand.created_at as string,
      updated_at: brand.updated_at as string,
    };

    return c.json(response);
  } catch (error) {
    console.error("Error fetching active brand:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Create new brand settings
app.post("/api/brand-settings", zValidator("json", CreateBrandSettingsSchema), async (c) => {
  try {
    const data = c.req.valid("json");
    
    // If setting as active, deactivate all other brands first
    if (data.is_active) {
      await c.env.DB.prepare(`
        UPDATE brand_settings SET is_active = 0
      `).run();
    }
    
    const result = await c.env.DB.prepare(`
      INSERT INTO brand_settings (
        name, primary_color, secondary_color, text_color, background_color,
        font_family, custom_font_url, logo_url, logo_icon_url,
        tagline, description, website, is_active
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      data.name,
      data.primary_color,
      data.secondary_color,
      data.text_color,
      data.background_color,
      data.font_family,
      data.custom_font_url || null,
      data.logo_url || null,
      data.logo_icon_url || null,
      data.tagline || null,
      data.description || null,
      data.website || null,
      data.is_active ? 1 : 0
    ).run();

    if (!result.success) {
      return c.json({ error: "Failed to create brand settings" }, 500);
    }

    const brand = await c.env.DB.prepare(`
      SELECT * FROM brand_settings WHERE id = ?
    `).bind(result.meta.last_row_id).first();

    if (!brand) {
      return c.json({ error: "Brand settings not found after creation" }, 500);
    }

    const response: BrandSettingsResponse = {
      id: brand.id as number,
      name: brand.name as string,
      primary_color: brand.primary_color as string,
      secondary_color: brand.secondary_color as string,
      text_color: brand.text_color as string,
      background_color: brand.background_color as string,
      font_family: brand.font_family as string,
      custom_font_url: brand.custom_font_url as string,
      logo_url: brand.logo_url as string,
      logo_icon_url: brand.logo_icon_url as string,
      tagline: brand.tagline as string,
      description: brand.description as string,
      website: brand.website as string,
      is_active: Boolean(brand.is_active),
      created_at: brand.created_at as string,
      updated_at: brand.updated_at as string,
    };

    return c.json(response);
  } catch (error) {
    console.error("Error creating brand settings:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Update brand settings
app.put("/api/brand-settings/:id", zValidator("json", CreateBrandSettingsSchema), async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    const data = c.req.valid("json");
    
    // If setting as active, deactivate all other brands first
    if (data.is_active) {
      await c.env.DB.prepare(`
        UPDATE brand_settings SET is_active = 0 WHERE id != ?
      `).bind(id).run();
    }
    
    const result = await c.env.DB.prepare(`
      UPDATE brand_settings SET
        name = ?, primary_color = ?, secondary_color = ?, text_color = ?, background_color = ?,
        font_family = ?, custom_font_url = ?, logo_url = ?, logo_icon_url = ?,
        tagline = ?, description = ?, website = ?, is_active = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).bind(
      data.name,
      data.primary_color,
      data.secondary_color,
      data.text_color,
      data.background_color,
      data.font_family,
      data.custom_font_url || null,
      data.logo_url || null,
      data.logo_icon_url || null,
      data.tagline || null,
      data.description || null,
      data.website || null,
      data.is_active ? 1 : 0,
      id
    ).run();

    if (!result.success) {
      return c.json({ error: "Failed to update brand settings" }, 500);
    }

    const brand = await c.env.DB.prepare(`
      SELECT * FROM brand_settings WHERE id = ?
    `).bind(id).first();

    if (!brand) {
      return c.json({ error: "Brand settings not found" }, 404);
    }

    const response: BrandSettingsResponse = {
      id: brand.id as number,
      name: brand.name as string,
      primary_color: brand.primary_color as string,
      secondary_color: brand.secondary_color as string,
      text_color: brand.text_color as string,
      background_color: brand.background_color as string,
      font_family: brand.font_family as string,
      custom_font_url: brand.custom_font_url as string,
      logo_url: brand.logo_url as string,
      logo_icon_url: brand.logo_icon_url as string,
      tagline: brand.tagline as string,
      description: brand.description as string,
      website: brand.website as string,
      is_active: Boolean(brand.is_active),
      created_at: brand.created_at as string,
      updated_at: brand.updated_at as string,
    };

    return c.json(response);
  } catch (error) {
    console.error("Error updating brand settings:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Activate a brand setting
app.post("/api/brand-settings/:id/activate", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    
    // Deactivate all brands
    await c.env.DB.prepare(`
      UPDATE brand_settings SET is_active = 0
    `).run();
    
    // Activate the selected brand
    const result = await c.env.DB.prepare(`
      UPDATE brand_settings SET is_active = 1, updated_at = CURRENT_TIMESTAMP WHERE id = ?
    `).bind(id).run();

    if (!result.success) {
      return c.json({ error: "Failed to activate brand settings" }, 500);
    }

    return c.json({ success: true });
  } catch (error) {
    console.error("Error activating brand:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Delete brand settings
app.delete("/api/brand-settings/:id", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    
    const result = await c.env.DB.prepare(`
      DELETE FROM brand_settings WHERE id = ?
    `).bind(id).run();

    if (!result.success) {
      return c.json({ error: "Failed to delete brand settings" }, 500);
    }

    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting brand settings:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// ============= PROJECT ENDPOINTS =============

// Create a new project
app.post("/api/projects", zValidator("json", CreateProjectSchema), async (c) => {
  try {
    const data = c.req.valid("json");
    
    // If no brand_settings_id provided, use the active brand
    let brandSettingsId = data.brand_settings_id;
    let brandColors = data.brand_colors;
    let logoUrl = data.logo_url;
    
    if (!brandSettingsId) {
      const activeBrand = await c.env.DB.prepare(`
        SELECT * FROM brand_settings WHERE is_active = 1 LIMIT 1
      `).first();
      
      if (activeBrand) {
        brandSettingsId = activeBrand.id as number;
        brandColors = {
          primary: activeBrand.primary_color as string,
          secondary: activeBrand.secondary_color as string,
          text: activeBrand.text_color as string,
          background: activeBrand.background_color as string,
        };
        logoUrl = activeBrand.logo_url as string || undefined;
      }
    }
    
    const result = await c.env.DB.prepare(`
      INSERT INTO projects (name, post_type, template, brand_colors, brand_settings_id, logo_url, include_icons, content, use_image, image_url, image_format)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      data.name,
      data.post_type,
      data.template || 'modern-gradient',
      JSON.stringify(brandColors),
      brandSettingsId || null,
      logoUrl || null,
      data.include_icons ? 1 : 0,
      JSON.stringify(data.content),
      data.use_image ? 1 : 0,
      data.image_url || null,
      data.image_format || 'png'
    ).run();

    if (!result.success) {
      return c.json({ error: "Failed to create project" }, 500);
    }

    const project = await c.env.DB.prepare(`
      SELECT * FROM projects WHERE id = ?
    `).bind(result.meta.last_row_id).first();

    if (!project) {
      return c.json({ error: "Project not found after creation" }, 500);
    }

    const response: ProjectResponse = {
      id: project.id as number,
      name: project.name as string,
      post_type: project.post_type as "single" | "carousel",
      template: (project.template as any) || "modern-gradient",
      brand_colors: JSON.parse(project.brand_colors as string),
      brand_settings_id: project.brand_settings_id as number | undefined,
      logo_url: project.logo_url as string | undefined,
      include_icons: Boolean(project.include_icons),
      content: JSON.parse(project.content as string),
      use_image: Boolean(project.use_image),
      image_url: project.image_url as string | undefined,
      image_format: (project.image_format as "png" | "jpeg") || "png",
      generated_html: project.generated_html as string | undefined,
      created_at: project.created_at as string,
      updated_at: project.updated_at as string,
    };

    return c.json(response);
  } catch (error) {
    console.error("Error creating project:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Get all projects
app.get("/api/projects", async (c) => {
  try {
    const projects = await c.env.DB.prepare(`
      SELECT * FROM projects ORDER BY created_at DESC
    `).all();

    const response: ProjectResponse[] = projects.results.map((project: any) => ({
      id: project.id,
      name: project.name,
      post_type: project.post_type,
      template: project.template || 'modern-gradient',
      brand_colors: JSON.parse(project.brand_colors),
      brand_settings_id: project.brand_settings_id,
      logo_url: project.logo_url,
      include_icons: Boolean(project.include_icons),
      content: JSON.parse(project.content),
      use_image: Boolean(project.use_image),
      image_url: project.image_url,
      image_format: project.image_format || 'png',
      generated_html: project.generated_html,
      created_at: project.created_at,
      updated_at: project.updated_at,
    }));

    return c.json(response);
  } catch (error) {
    console.error("Error fetching projects:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Get a specific project
app.get("/api/projects/:id", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    
    const project = await c.env.DB.prepare(`
      SELECT * FROM projects WHERE id = ?
    `).bind(id).first();

    if (!project) {
      return c.json({ error: "Project not found" }, 404);
    }

    const response: ProjectResponse = {
      id: project.id as number,
      name: project.name as string,
      post_type: project.post_type as "single" | "carousel",
      template: (project.template as any) || "modern-gradient",
      brand_colors: JSON.parse(project.brand_colors as string),
      brand_settings_id: project.brand_settings_id as number | undefined,
      logo_url: project.logo_url as string | undefined,
      include_icons: Boolean(project.include_icons),
      content: JSON.parse(project.content as string),
      use_image: Boolean(project.use_image),
      image_url: project.image_url as string | undefined,
      image_format: (project.image_format as "png" | "jpeg") || "png",
      generated_html: project.generated_html as string | undefined,
      created_at: project.created_at as string,
      updated_at: project.updated_at as string,
    };

    return c.json(response);
  } catch (error) {
    console.error("Error fetching project:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Delete a project
app.delete("/api/projects/:id", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    
    const result = await c.env.DB.prepare(`
      DELETE FROM projects WHERE id = ?
    `).bind(id).run();

    if (!result.success) {
      return c.json({ error: "Failed to delete project" }, 500);
    }

    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting project:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Generate HTML for a project
app.post("/api/projects/:id/generate", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    
    const project = await c.env.DB.prepare(`
      SELECT * FROM projects WHERE id = ?
    `).bind(id).first();

    if (!project) {
      return c.json({ error: "Project not found" }, 404);
    }

    // Get brand settings if available
    let brandSettings = null;
    if (project.brand_settings_id) {
      brandSettings = await c.env.DB.prepare(`
        SELECT * FROM brand_settings WHERE id = ?
      `).bind(project.brand_settings_id).first();
    }

    const projectData: Project = {
      name: project.name as string,
      post_type: project.post_type as "single" | "carousel",
      template: (project.template as any) || "modern-gradient",
      brand_colors: JSON.parse(project.brand_colors as string),
      logo_url: project.logo_url as string | undefined,
      include_icons: Boolean(project.include_icons),
      content: JSON.parse(project.content as string),
      use_image: Boolean(project.use_image),
      image_url: project.image_url as string | undefined,
      image_format: (project.image_format as "png" | "jpeg") || "png",
    };

    const designConfig = {
      fontFamily: brandSettings?.font_family as string || 'Inter',
      customFontUrl: brandSettings?.custom_font_url as string | undefined,
      logoUrl: brandSettings?.logo_url as string | undefined,
      logoIconUrl: brandSettings?.logo_icon_url as string | undefined,
      tagline: brandSettings?.tagline as string | undefined,
    };

    const generatedHtml = generateCardByTemplate(projectData, designConfig);

    // Update the project with generated HTML
    await c.env.DB.prepare(`
      UPDATE projects SET generated_html = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?
    `).bind(generatedHtml, id).run();

    return c.json({ html: generatedHtml });
  } catch (error) {
    console.error("Error generating HTML:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

export default app;
