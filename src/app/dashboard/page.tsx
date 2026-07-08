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
  createConversation,
  getConversations,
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

  async function handleSend(message: string) {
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
          currentConversationId={currentConversationId}
        />

        <div className="flex flex-col flex-1">
          <Navbar />

          <ChatWindow messages={messages} />

          <ChatInput
            onSend={handleSend}
          />
        </div>
      </div>
    </AuthGuard>
  );
}