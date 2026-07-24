"use client";

import { useState } from "react";
import { Message } from "@/components/chat/ChatWindow";
import { saveMessage } from "@/services/messages";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(
    message: string,
    conversationId: string,
    conversationTitle: string,
    renameConversation: (
      conversationId: string,
      title: string
    ) => Promise<void>
  ) {
    if (!conversationId || !message.trim()) return;

    const userMessage: Message = { role: "user", message };
    
    // Tampilkan pesan user & buat slot kosong untuk AI yang akan mengetik
    setMessages((prev) => [
      ...prev, 
      userMessage, 
      { role: "assistant", message: "" }
    ]);
    setLoading(true);

    try {
      // 1. Simpan pesan user ke Supabase terlebih dahulu
      await saveMessage(conversationId, "user", message);

      // 2. Rename percakapan jika masih judul default
      if (!conversationTitle || conversationTitle === "Chat Baru" || conversationTitle === "Obrolan Baru") {
        const title = message.length > 30 ? message.substring(0, 30) + "..." : message;
        await renameConversation(conversationId, title);
      }

      // 3. Request Streaming ke API Chat
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, conversationId }),
      });

      if (!res.ok || !res.body) {
        throw new Error("Gagal menerima stream dari server.");
      }

      // 4. Baca Chunk Stream & Update UI secara Real-Time
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let fullReply = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const textChunk = decoder.decode(value, { stream: true });
        fullReply += textChunk;

        // Update teks AI di UI huruf demi huruf
        setMessages((prev) => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = {
            role: "assistant",
            message: fullReply,
          };
          return newMessages;
        });
      }

      // 5. Setelah selesai mengetik, simpan balasan AI utuh ke Supabase
      if (fullReply.trim()) {
        await saveMessage(conversationId, "assistant", fullReply);
      }

    } catch (err) {
      console.error("❌ Error di sendMessage:", err);
      setMessages((prev) => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = {
          role: "assistant",
          message: "Terjadi kesalahan koneksi saat menghubungi AI.",
        };
        return newMessages;
      });
    } finally {
      setLoading(false);
    }
  }

  return {
    messages,
    setMessages,
    loading,
    sendMessage,
  };
}