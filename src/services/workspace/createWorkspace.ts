import { supabase } from "@/lib/supabase";

export async function createWorkspace(name: string) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("workspaces")
    .insert({
      user_id: user.id,
      name,
    })
    .select()
    .single();

  if (error) {
    console.error("Create Workspace:", error);
    return null;
  }

  return data;
}