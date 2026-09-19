import { supabase } from "@/lib/supabase";

export type Conversation = {
  id: string;
  user_id: string;
  workspace_id: string;
  title: string;
  created_at: string;
};

export async function getConversations(workspaceId: string) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from("conversations")
    .select("*")
    .eq("user_id", user.id)
    .eq("workspace_id", workspaceId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Get Conversations Error:", error);
    return [];
  }
  return data || [];
}

export async function createConversation(workspaceId: string, title: string) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("conversations")
    .insert({
      user_id: user.id,
      workspace_id: workspaceId,
      title,
    })
    .select()
    .single();

  if (error) {
    console.error("Create Conversation Error:", error);
    return null;
  }
  return data;
}

export async function updateConversationTitle(conversationId: string, title: string) {
  const { data, error } = await supabase
    .from("conversations")
    .update({ title })
    .eq("id", conversationId)
    .select()
    .single();
  return data;
}

export async function deleteConversation(conversationId: string) {
  const { error } = await supabase
    .from("conversations")
    .delete()
    .eq("id", conversationId);
  return !error;
}