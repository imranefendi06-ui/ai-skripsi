import { supabase } from "../lib/supabase";

export async function getWorkspaces() {
  // ascending: false akan menampilkan workspace paling baru di atas
  const { data, error } = await supabase
    .from("workspaces")
    .select("*")
    .order("created_at", { ascending: false }); 

  if (error) {
    console.error("Error fetching workspaces:", error);
    return [];
  }
  return data || [];
}

export async function createWorkspace(name: string) {
  // 1. Dapatkan user yang sedang login agar kita bisa mengambil user.id
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    console.error("User tidak terautentikasi");
    return null;
  }

  // 2. Kirim name dan user_id ke database
  const { data, error } = await supabase
    .from("workspaces")
    .insert([{ 
      name, 
      user_id: user.id 
    }])
    .select()
    .single();

  if (error) {
    console.error("Error creating workspace:", error);
    return null;
  }
  return data;
}