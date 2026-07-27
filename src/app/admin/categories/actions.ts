"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  return { supabase, user };
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

type Table = "categories" | "occasions" | "color_tones";

export async function createTaxonomyItem(table: Table, name: string, extra: Record<string, unknown> = {}) {
  const { supabase, user } = await requireAdmin();
  const slug = slugify(name);

  const { error } = await supabase.from(table).insert({ name, slug, ...extra });
  if (error) return { error: error.message };

  await supabase.from("activity_logs").insert({
    actor_id: user.id,
    action: `${table}.create`,
    entity: table,
    diff: { name, slug, ...extra },
  });

  revalidatePath("/admin/categories");
  revalidatePath("/catalog");
  return { success: true };
}

export async function deleteTaxonomyItem(table: Table, id: string) {
  const { supabase, user } = await requireAdmin();
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) return { error: error.message };

  await supabase.from("activity_logs").insert({
    actor_id: user.id,
    action: `${table}.delete`,
    entity: table,
    entity_id: id,
  });

  revalidatePath("/admin/categories");
  revalidatePath("/catalog");
  return { success: true };
}
