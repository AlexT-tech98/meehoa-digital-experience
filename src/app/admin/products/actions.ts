"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { productFormSchema, type ProductFormValues } from "@/lib/validation/product";

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  return { supabase, user };
}

async function syncTaxonomy(
  supabase: Awaited<ReturnType<typeof createClient>>,
  productId: string,
  values: ProductFormValues
) {
  await Promise.all([
    supabase.from("product_categories").delete().eq("product_id", productId),
    supabase.from("product_occasions").delete().eq("product_id", productId),
    supabase.from("product_tones").delete().eq("product_id", productId),
  ]);

  const inserts: Promise<unknown>[] = [];
  if (values.category_ids.length) {
    inserts.push(
      supabase
        .from("product_categories")
        .insert(values.category_ids.map((category_id) => ({ product_id: productId, category_id })))
    );
  }
  if (values.occasion_ids.length) {
    inserts.push(
      supabase
        .from("product_occasions")
        .insert(values.occasion_ids.map((occasion_id) => ({ product_id: productId, occasion_id })))
    );
  }
  if (values.tone_ids.length) {
    inserts.push(
      supabase.from("product_tones").insert(values.tone_ids.map((tone_id) => ({ product_id: productId, tone_id })))
    );
  }
  await Promise.all(inserts);
}

function logActivity(
  supabase: Awaited<ReturnType<typeof createClient>>,
  actorId: string,
  action: string,
  entityId: string,
  diff: unknown
) {
  return supabase.from("activity_logs").insert({
    actor_id: actorId,
    action,
    entity: "product",
    entity_id: entityId,
    diff,
  });
}

export async function createProduct(raw: ProductFormValues) {
  const { supabase, user } = await requireAdmin();
  const values = productFormSchema.parse(raw);

  const { data, error } = await supabase
    .from("products")
    .insert({
      name: values.name,
      slug: values.slug,
      price: values.price,
      description: values.description,
      status: values.status,
      featured: values.featured,
      sort_order: values.sort_order,
      cover_image: values.cover_image || null,
      gallery: values.gallery,
      flower_types: values.flower_types,
      seo_title: values.seo_title || null,
      seo_description: values.seo_description || null,
    })
    .select("id")
    .single();

  if (error) return { error: error.message };

  await syncTaxonomy(supabase, data.id, values);
  await logActivity(supabase, user.id, "product.create", data.id, values);

  revalidatePath("/admin/products");
  revalidatePath("/catalog");
  redirect("/admin/products");
}

export async function updateProduct(id: string, raw: ProductFormValues) {
  const { supabase, user } = await requireAdmin();
  const values = productFormSchema.parse(raw);

  const { error } = await supabase
    .from("products")
    .update({
      name: values.name,
      slug: values.slug,
      price: values.price,
      description: values.description,
      status: values.status,
      featured: values.featured,
      sort_order: values.sort_order,
      cover_image: values.cover_image || null,
      gallery: values.gallery,
      flower_types: values.flower_types,
      seo_title: values.seo_title || null,
      seo_description: values.seo_description || null,
    })
    .eq("id", id);

  if (error) return { error: error.message };

  await syncTaxonomy(supabase, id, values);
  await logActivity(supabase, user.id, "product.update", id, values);

  revalidatePath("/admin/products");
  revalidatePath("/catalog");
  revalidatePath(`/product/${values.slug}`);
  redirect("/admin/products");
}

export async function deleteProduct(id: string) {
  const { supabase, user } = await requireAdmin();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return { error: error.message };

  await logActivity(supabase, user.id, "product.delete", id, null);

  revalidatePath("/admin/products");
  revalidatePath("/catalog");
  return { success: true };
}
