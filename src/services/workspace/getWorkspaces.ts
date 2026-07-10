import { supabase } from "@/lib/supabase";

export async function getWorkspaces() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("workspaces")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Get Workspaces:", error);
    return [];
  }

  return data;
}