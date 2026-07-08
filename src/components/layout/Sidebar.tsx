type Conversation = {
  id: string;
  title: string;
};

type SidebarProps = {
  conversations: Conversation[];
  currentConversationId: string;
  onNewChat: () => void;
  onSelectConversation: (conversationId: string) => void;
};

export default function Sidebar({
  conversations,
  currentConversationId,
  onNewChat,
  onSelectConversation,
}: SidebarProps) {
  return (
    <aside className="w-72 bg-gray-900 text-white flex flex-col">

      <div className="p-6 text-2xl font-bold border-b border-gray-700">
        AI Skripsi
      </div>

      <div className="p-4">
        <button
          onClick={onNewChat}
          className="w-full bg-blue-600 hover:bg-blue-700 rounded-lg py-3"
        >
          + Chat Baru
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-2">

        {conversations.length === 0 && (
          <div className="text-gray-400 text-sm">
            Belum ada percakapan
          </div>
        )}

        {conversations.map((chat) => (
          <div
            key={chat.id}
            onClick={() => onSelectConversation(chat.id)}
            className={`p-3 rounded cursor-pointer transition ${
              currentConversationId === chat.id
                ? "bg-blue-600"
                : "hover:bg-gray-800"
            }`}
          >
            {chat.title}
          </div>
        ))}

      </div>

    </aside>
  );
}