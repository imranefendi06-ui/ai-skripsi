"use client";

import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

export type Message = {
  role: "user" | "assistant";
  message: string;
};

type Props = {
  messages: Message[];
};

export default function ChatWindow({ messages }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
      {messages.map((msg, index) => (
        <MessageBubble
          key={index}
          role={msg.role}
          message={msg.message}
        />
      ))}

      <div ref={bottomRef} />
    </div>
  );
}