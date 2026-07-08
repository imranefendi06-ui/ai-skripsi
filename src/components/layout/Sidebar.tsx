type Conversation = {
  id: string;
  title: string;
};

type SidebarProps = {
  conversations: Conversation[];
  onNewChat: () => void;
};

export default function Sidebar({
  conversations,
  onNewChat,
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
        {conversations.map((chat) => (
          <div
            key={chat.id}
            className="p-3 rounded hover:bg-gray-800 cursor-pointer"
          >
            {chat.title}
          </div>
        ))}
      </div>
    </aside>
  );
}