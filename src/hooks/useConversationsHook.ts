import { useState, useEffect } from 'react';
import { getConversations, createConversation, deleteConversation } from '@/services/conversations';

export function useConversation(workspaceId: string) {
  const [conversations, setConversations] = useState<any[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState("");

  useEffect(() => {
    async function load() {
      if (!workspaceId) {
        setConversations([]);
        return;
      }
      const chats = await getConversations(workspaceId);
      setConversations(chats);
    }
    load();
  }, [workspaceId]);

  const newConversation = async (title: string) => {
    if (!workspaceId) return null;
    const chat = await createConversation(workspaceId, title);
    if (chat) {
      setConversations((prev) => [chat, ...prev]);
      setCurrentConversationId(chat.id);
      return chat;
    }
    return null;
  };

  const removeConversation = async (id: string) => {
    const success = await deleteConversation(id);
    if (success) {
      setConversations((prev) => prev.filter(c => c.id !== id));
      if (currentConversationId === id) setCurrentConversationId("");
    }
    return success;
  };

  return {
    conversations,
    currentConversationId,
    setCurrentConversationId,
    newConversation,
    removeConversation
  };
}