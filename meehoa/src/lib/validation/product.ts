import { z } from "zod";

export const productFormSchema = z.object({
  name: z.string().min(2, "Tên sản phẩm quá ngắn"),
  slug: z
    .string()
    .min(2, "Slug quá ngắn")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug chỉ gồm chữ thường, số và dấu gạch ngang"),
  price: z.coerce.number().min(0, "Giá không hợp lệ"),
  description: z.string().default(""),
  status: z.enum(["draft", "published", "archived"]),
  featured: z.boolean().default(false),
  sort_order: z.coerce.number().default(0),
  cover_image: z.string().url().optional().or(z.literal("")),
  gallery: z.array(z.string().url()).default([]),
  flower_types: z.array(z.string()).default([]),
  category_ids: z.array(z.string()).default([]),
  occasion_ids: z.array(z.string()).default([]),
  tone_ids: z.array(z.string()).default([]),
  seo_title: z.string().optional().or(z.literal("")),
  seo_description: z.string().optional().or(z.literal("")),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
