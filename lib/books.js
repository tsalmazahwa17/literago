import { supabase } from "@/lib/supabase/client";

export async function getBooks(query = "") {
  let request = supabase
    .from("books")
    .select("*")
    .order("created_at", { ascending: false });

  if (query) {
    request = request.or(
      `title.ilike.%${query}%,author.ilike.%${query}%,category.ilike.%${query}%`
    );
  }

  const { data, error } = await request;

  if (error) {
    console.error("Error fetching books:", error.message);
    return [];
  }

  return data;
}