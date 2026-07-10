"use client";

import { useState } from "react";

type Props = {
  onSend: (message: string) => void;
  loading: boolean;
};

export default function ChatInput({
  onSend,
  loading,
}: Props) {
  const [text, setText] = useState("");

  function handleSend() {
  if (loading) return;

  if (!text.trim()) return;

  onSend(text);

  setText("");
}

  return (
    <div className="border-t bg-white p-4">
      <div className="flex gap-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
          placeholder="Tulis pertanyaan..."
          className="flex-1 border rounded-lg px-4 py-3"
        />

       <button
  onClick={handleSend}
  disabled={loading}
  className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
>
  {loading ? "Mengirim..." : "Kirim"}
</button>
      </div>
    </div>
  );
}