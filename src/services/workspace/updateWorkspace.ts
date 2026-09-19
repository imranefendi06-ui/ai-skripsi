import { createClient } from "@/lib/supabase";

export async function updateWorkspace(id: string, name: string) {
  const supabase = createClient();
  const { error } = await supabase.from("workspaces").update({ name }).eq("id", id);
  return !error;
}