"use client";

import { useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import ChatInput from "@/components/layout/ChatInput";
import ChatWindow, { Message } from "@/components/chat/ChatWindow";
import WorkspacePanel from "@/components/workspace/WorkspacePanel";
import { useConversation } from "@/hooks/useConversationsHook";
import { loadMessages } from "@/services/loadMessages";

export default function DashboardPage() {
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const {
    conversations,
    currentConversationId,
    setCurrentConversationId,
    newConversation,
    removeConversation,
  } = useConversation(selectedWorkspaceId);

  async function handleSelectConversation(conversationId: string) {
    setCurrentConversationId(conversationId);
    const data = await loadMessages(conversationId);
    
    // Jika data kosong, tampilkan sapaan awal
    setMessages(
      data.length > 0
        ? data.map((msg: any) => ({ role: msg.role, message: msg.message }))
        : [{ role: "assistant", message: "Halo 👋 Bagaimana saya bisa membantu skripsi Anda hari ini?" }]
    );
  }

  async function handleNewChat() {
    if (!selectedWorkspaceId) {
      alert("Pilih workspace terlebih dahulu!");
      return;
    }
    const chat = await newConversation("Chat Baru");
    if (chat) {
      setMessages([{ role: "assistant", message: "Halo 👋 Saya siap membantu skripsi Anda." }]);
    }
  }

  // Fungsi handleSend yang baru terhubung ke API
  async function handleSend(userMessage: string) {
    if (!currentConversationId) return;

    // 1. Tambahkan pesan user ke UI
    setMessages((prev) => [...prev, { role: "user", message: userMessage }]);
    setLoading(true);

    try {
      // 2. Kirim ke API backend kita
      const response = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({
          message: userMessage,
          // Mengirim riwayat agar AI punya memori
          history: messages.map((m) => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: m.message }],
          })),
        }),
      });

      const data = await response.json();

      // 3. Update UI dengan jawaban AI
      if (data.reply) {
        setMessages((prev) => [...prev, { role: "assistant", message: data.reply }]);
      } else if (data.error) {
        setMessages((prev) => [...prev, { role: "assistant", message: "Error: " + data.error }]);
      }
    } catch (err) {
      console.error("Gagal mengirim pesan:", err);
      setMessages((prev) => [...prev, { role: "assistant", message: "Maaf, terjadi kesalahan saat menghubungi AI." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthGuard>
      <div className="flex h-screen bg-white">
        <WorkspacePanel
          onSelectConversation={handleSelectConversation}
          onSelectWorkspace={setSelectedWorkspaceId}
        />

        <Sidebar
          conversations={conversations}
          onNewChat={handleNewChat}
          onSelectConversation={handleSelectConversation}
          onDeleteConversation={removeConversation}
          currentConversationId={currentConversationId}
        />

        <div className="flex flex-col flex-1">
          <Navbar />
          <ChatWindow messages={messages} />
          <ChatInput onSend={handleSend} loading={loading} />
        </div>
      </div>
    </AuthGuard>
  );
}