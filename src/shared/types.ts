import z from "zod";

export const BrandColorsSchema = z.object({
  primary: z.string(),
  secondary: z.string(),
  text: z.string(),
  background: z.string(),
});

export const BrandSettingsSchema = z.object({
  name: z.string().min(1, "Brand name is required"),
  primary_color: z.string(),
  secondary_color: z.string(),
  text_color: z.string(),
  background_color: z.string(),
  font_family: z.string(),
  custom_font_url: z.string().url().or(z.literal("")).optional(),
  logo_url: z.string().url().or(z.literal("")).optional(),
  logo_icon_url: z.string().url().or(z.literal("")).optional(),
  tagline: z.string().optional(),
  description: z.string().optional(),
  website: z.string().url().or(z.literal("")).optional(),
  is_active: z.boolean().default(false),
});

export const CreateBrandSettingsSchema = BrandSettingsSchema;

export const BrandSettingsResponseSchema = BrandSettingsSchema.extend({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const CardContentSchema = z.object({
  title: z.string(),
  content: z.string(),
  icon: z.string().optional(),
});

export const ProjectSchema = z.object({
  name: z.string().min(1, "Project name is required"),
  post_type: z.enum(["single", "carousel"]),
  template: z.enum(["modern-gradient", "minimal-dark", "glassmorphism", "bold-typography", "split-content", "image-overlay"]).default("modern-gradient"),
  brand_colors: BrandColorsSchema.optional(),
  brand_settings_id: z.number().optional(),
  logo_url: z.string().url().or(z.literal("")).optional(),
  include_icons: z.boolean().default(false),
  content: z.array(CardContentSchema).min(1, "At least one card is required"),
  use_image: z.boolean().default(false),
  image_url: z.string().url().or(z.literal("")).optional(),
  image_format: z.enum(["png", "jpeg"]).default("png"),
});

export const CreateProjectSchema = ProjectSchema;

export const ProjectResponseSchema = ProjectSchema.extend({
  id: z.number(),
  generated_html: z.string().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type BrandColors = z.infer<typeof BrandColorsSchema>;
export type BrandSettings = z.infer<typeof BrandSettingsSchema>;
export type CreateBrandSettings = z.infer<typeof CreateBrandSettingsSchema>;
export type BrandSettingsResponse = z.infer<typeof BrandSettingsResponseSchema>;
export type CardContent = z.infer<typeof CardContentSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type CreateProject = z.infer<typeof CreateProjectSchema>;
export type ProjectResponse = z.infer<typeof ProjectResponseSchema>;

export const GenerateCardSchema = z.object({
  projectId: z.number(),
});

export type GenerateCard = z.infer<typeof GenerateCardSchema>;
