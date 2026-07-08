import { supabase } from "@/lib/supabase";

export async function saveMessage(
  conversationId: string,
  role: "user" | "assistant",
  message: string
) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  const { error } = await supabase.from("messages").insert({
    conversation_id: conversationId,
    user_id: user.id,
    role,
    message,
  });

  if (error) {
    console.error("Save Message Error:", error);
  }
}