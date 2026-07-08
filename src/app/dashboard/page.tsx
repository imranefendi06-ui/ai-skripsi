"use client";
import { getConversations, createConversation } from "@/services/conversations";
import AuthGuard from "@/components/AuthGuard";
import { useEffect, useState } from "react";
import { loadMessages } from "@/services/loadMessages";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import ChatWindow, {
  Message,
} from "@/components/chat/ChatWindow";
import ChatInput from "@/components/layout/ChatInput";
import { saveMessage } from "@/services/messages";
export default function DashboardPage() {
    const [conversations, setConversations] = useState<
  {
    id: string;
    title: string;
  }[]
>([]);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      message: "Halo 👋 Saya siap membantu skripsi Anda.",
    },
  ]);
useEffect(() => {
  async function fetchMessages() {
    const data = await loadMessages();

    if (data.length > 0) {
      setMessages(
        data.map((msg) => ({
          role: msg.role as "user" | "assistant",
          message: msg.message,
        }))
      );
    }
    const chats = await getConversations();
setConversations(chats);
  }

  fetchMessages();
}, []);
  async function handleSend(message: string) {
  const userMessage = {
    role: "user" as const,
    message,
  };
async function handleNewChat() {
  const chat = await createConversation("Chat Baru");

  if (!chat) return;

  setConversations((prev) => [chat, ...prev]);

  setMessages([
    {
      role: "assistant",
      message: "Halo 👋 Saya siap membantu skripsi Anda.",
    },
  ]);
}
  const loadingMessage = {
    role: "assistant" as const,
    message: "✍️ AI sedang mengetik...",
  };

  setMessages((prev) => [
    ...prev,
    userMessage,
    loadingMessage,
  ]);
await saveMessage("user", message);
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
      }),
    });

    const data = await res.json();

const aiReply = data.reply || data.error;

setMessages((prev) => {
  const copy = [...prev];

  copy.pop();

  copy.push({
    role: "assistant",
    message: aiReply,
  });

  return copy;
});

await saveMessage("assistant", aiReply);
  } catch {
    setMessages((prev) => {
      const copy = [...prev];

      copy.pop();

      copy.push({
        role: "assistant",
        message: "Terjadi kesalahan.",
      });

      return copy;
    });
  }
}

    return (
  <AuthGuard>
    <div className="flex h-screen">
      <Sidebar
  conversations={conversations}
  onNewChat={handleNewChat}
/>

      <div className="flex flex-col flex-1">
        <Navbar />

        <ChatWindow messages={messages} />

        <ChatInput onSend={handleSend} />
      </div>
    </div>
  </AuthGuard>
);
}