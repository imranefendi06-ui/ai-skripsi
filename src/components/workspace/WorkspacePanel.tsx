"use client";

import { Trash2, Plus } from "lucide-react";

interface Workspace {
  id: string;
  name: string;
}

interface Props {
  workspaces: Workspace[];
  onDeleteWorkspace: (id: string) => void;
  onSelectConversation: (id: string) => void;
  onSelectWorkspace: (id: string) => void;
}

// Menambahkan default value = [] untuk mencegah error jika data belum ada
export default function WorkspacePanel({ 
  workspaces = [], 
  onDeleteWorkspace, 
  onSelectConversation, 
  onSelectWorkspace 
}: Props) {
  
  return (
    <div className="w-64 bg-gray-900 text-white p-4 h-screen flex flex-col border-r border-gray-800">
      <h2 className="text-xl font-bold mb-6">Workspaces</h2>
      
      <div className="flex-1 overflow-y-auto space-y-2">
        {/* Menggunakan optional chaining ?. agar aman jika workspaces null */}
        {workspaces?.map((ws) => (
          <div
            key={ws.id}
            onClick={() => onSelectWorkspace(ws.id)}
            className="group flex items-center justify-between p-3 bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-700 transition"
          >
            <span className="truncate">{ws.name}</span>
            
            <button 
              onClick={(e) => {
                e.stopPropagation(); // Mencegah event klik ke div utama
                if (confirm(`Apakah Anda yakin ingin menghapus "${ws.name}"?`)) {
                  onDeleteWorkspace(ws.id);
                }
              }}
              className="text-gray-400 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      <button className="flex items-center gap-2 mt-4 p-3 bg-blue-600 rounded-lg hover:bg-blue-500 w-full justify-center transition">
        <Plus size={18} /> Tambah Workspace
      </button>
    </div>
  );
}