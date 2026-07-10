import { supabase } from "@/lib/supabase";

export type Conversation = {
  id: string;
  user_id: string;
  title: string;
  created_at: string;
};

export async function createConversation(title: string) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("conversations")
    .insert({
      user_id: user.id,
      title,
    })
    .select()
    .single();

  if (error) {
    console.error("Create Conversation:", error);
    return null;
  }

  return data;
}

export async function getConversations() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("conversations")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Get Conversations:", error);
    return [];
  }

  return data;
}
export async function updateConversationTitle(
  conversationId: string,
  title: string
) {
  console.log("UPDATE TITLE");
  console.log(conversationId);
  console.log(title);

  const { data, error } = await supabase
    .from("conversations")
    .update({
      title: title,
    })
    .eq("id", conversationId)
    .select()
    .single();

  console.log("RESULT =", data);

  if (error) {
    console.error(error);
  }

  return data;
}