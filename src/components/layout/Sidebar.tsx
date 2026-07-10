type Conversation = {
  id: string;
  title: string;
};

type SidebarProps = {
  conversations: Conversation[];
  currentConversationId: string;
  onNewChat: () => void;
  onSelectConversation: (conversationId: string) => void;
  onDeleteConversation: (conversationId: string) => void;
  onRenameConversation: (
    conversationId: string,
    title: string
  ) => void;
};
export default function Sidebar({
  conversations,
  currentConversationId,
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
  onRenameConversation,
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
    className={`flex items-center justify-between p-3 rounded transition ${
      currentConversationId === chat.id
        ? "bg-blue-600"
        : "hover:bg-gray-800"
    }`}
  >
    <div
      className="flex-1 cursor-pointer"
      onClick={() => onSelectConversation(chat.id)}
    >
      {chat.title}
    </div>

    <div className="flex gap-2">

  <button
    onClick={() => {
      const title = prompt(
        "Nama percakapan baru",
        chat.title
      );

      if (!title) return;

      onRenameConversation(chat.id, title);
    }}
    className="text-yellow-400 hover:text-yellow-300"
  >
    ✏️
  </button>

  <button
    onClick={() => onDeleteConversation(chat.id)}
    className="text-red-400 hover:text-red-300"
  >
    🗑️
  </button>

</div>
  </div>
))}

      </div>

    </aside>
  );
}