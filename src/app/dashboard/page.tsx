"use client";

import { useEffect, useState } from "react";

import AuthGuard from "@/components/AuthGuard";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import ChatInput from "@/components/layout/ChatInput";

import ChatWindow, {
  Message,
} from "@/components/chat/ChatWindow";

import {
  getConversations,
  createConversation,
  updateConversationTitle,
  deleteConversation,
} from "@/services/conversations";
import { loadMessages } from "@/services/loadMessages";
import { saveMessage } from "@/services/messages";

export default function DashboardPage() {
  const [messages, setMessages] = useState<Message[]>([]);

  const [conversations, setConversations] = useState<
    {
      id: string;
      title: string;
    }[]
  >([]);

  const [currentConversationId, setCurrentConversationId] =
    useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const chats = await getConversations();

      setConversations(chats);

      if (chats.length > 0) {
        setCurrentConversationId(chats[0].id);

        const data = await loadMessages(chats[0].id);

        if (data.length > 0) {
          setMessages(
            data.map((msg) => ({
              role: msg.role as "user" | "assistant",
              message: msg.message,
            }))
          );
        } else {
          setMessages([
            {
              role: "assistant",
              message:
                "Halo 👋 Saya siap membantu skripsi Anda.",
            },
          ]);
        }
      } else {
        setMessages([
          {
            role: "assistant",
            message:
              "Halo 👋 Saya siap membantu skripsi Anda.",
          },
        ]);
      }
    }

    fetchData();
  }, []);
   async function handleNewChat() {
  const chat = await createConversation("Chat Baru");

  if (!chat) return;

  console.log("CHAT BARU");
  console.log(chat);

  setConversations((prev) => [chat, ...prev]);

  setCurrentConversationId(chat.id);

  setMessages([
    {
      role: "assistant",
      message: "Halo 👋 Saya siap membantu skripsi Anda.",
    },
  ]);
}

  async function handleSelectConversation(
    conversationId: string
  ) {
    setCurrentConversationId(conversationId);

    const data = await loadMessages(conversationId);

    if (data.length > 0) {
      setMessages(
        data.map((msg) => ({
          role: msg.role as "user" | "assistant",
          message: msg.message,
        }))
      );
    } else {
      setMessages([
        {
          role: "assistant",
          message: "Halo 👋 Saya siap membantu skripsi Anda.",
        },
      ]);
    }
  }
async function handleDeleteConversation(
  conversationId: string
) {
  const ok = window.confirm(
    "Yakin ingin menghapus percakapan ini?"
  );

  if (!ok) return;

  const success = await deleteConversation(conversationId);

  if (!success) return;

  const updatedChats = conversations.filter(
    (chat) => chat.id !== conversationId
  );

  setConversations(updatedChats);

  // Jika chat yang dihapus sedang aktif
  if (currentConversationId === conversationId) {
    if (updatedChats.length > 0) {
      const firstChat = updatedChats[0];

      setCurrentConversationId(firstChat.id);

      const data = await loadMessages(firstChat.id);

      setMessages(
        data.length > 0
          ? data.map((msg) => ({
              role: msg.role as "user" | "assistant",
              message: msg.message,
            }))
          : [
              {
                role: "assistant",
                message:
                  "Halo 👋 Saya siap membantu skripsi Anda.",
              },
            ]
      );
    } else {
      setCurrentConversationId("");

      setMessages([
        {
          role: "assistant",
          message:
            "Halo 👋 Saya siap membantu skripsi Anda.",
        },
      ]);
    }
  }
}
async function handleRenameConversation(
  conversationId: string,
  title: string
) {
  const newTitle = title.trim();

  if (!newTitle) return;

  await updateConversationTitle(
    conversationId,
    newTitle
  );

  setConversations((prev) =>
    prev.map((chat) =>
      chat.id === conversationId
        ? {
            ...chat,
            title: newTitle,
          }
        : chat
    )
  );
}
  async function handleSend(message: string) { console.log("CURRENT ID:", currentConversationId);
    if (!currentConversationId) return;

    const userMessage = {
      role: "user" as const,
      message,
    };

    const loadingMessage = {
      role: "assistant" as const,
      message: "✍️ AI sedang mengetik...",
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      loadingMessage,
    ]);
await saveMessage(
  currentConversationId,
  "user",
  message
);

const currentChat = conversations.find(
  (chat) => chat.id === currentConversationId
);

console.log("===== CURRENT CHAT =====");
console.log(currentChat);

if (
  currentChat?.title === "Chat Baru" ||
  currentChat?.title === "Obrolan Baru"
) {
  console.log("MASUK UPDATE TITLE");

  const newTitle =
    message.length > 40
      ? message.substring(0, 40) + "..."
      : message;

  console.log("TITLE BARU:", newTitle);

  await updateConversationTitle(
    currentConversationId,
    newTitle
  );

  setConversations((prev) =>
    prev.map((chat) =>
      chat.id === currentConversationId
        ? { ...chat, title: newTitle }
        : chat
    )
  );
}

setLoading(true);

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

      const aiReply =
        data.reply || data.error || "Terjadi kesalahan.";

      setMessages((prev) => {
        const copy = [...prev];

        copy.pop();

        copy.push({
          role: "assistant",
          message: aiReply,
        });

        return copy;
      });

      await saveMessage(
        currentConversationId,
        "assistant",
        aiReply
      );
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
    } finally {
      setLoading(false);
    }
  }
    return (
    <AuthGuard>
      <div className="flex h-screen">
        <Sidebar
  conversations={conversations}
  onNewChat={handleNewChat}
  onSelectConversation={handleSelectConversation}
  onDeleteConversation={handleDeleteConversation}
  onRenameConversation={handleRenameConversation}
  currentConversationId={currentConversationId}
/>

        <div className="flex flex-col flex-1">
          <Navbar />

          <ChatWindow messages={messages} />

          <ChatInput
  onSend={handleSend}
  loading={loading}
/>
        </div>
      </div>
    </AuthGuard>
  );
}