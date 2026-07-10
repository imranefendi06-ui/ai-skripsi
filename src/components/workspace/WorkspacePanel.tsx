"use client";

import { Workspace } from "@/types/workspace";

type Props = {
  workspaces: Workspace[];
  onCreateWorkspace: () => void;
};

export default function WorkspacePanel({
  workspaces,
  onCreateWorkspace,
}: Props) {
  return (
    <div className="border-b border-gray-700 p-4">
      <button
        onClick={onCreateWorkspace}
        className="w-full rounded-lg bg-green-600 py-2 hover:bg-green-700"
      >
        + Workspace Baru
      </button>

      <div className="mt-4 space-y-2">
        {workspaces.length === 0 ? (
          <p className="text-sm text-gray-400">
            Belum ada workspace
          </p>
        ) : (
          workspaces.map((workspace) => (
            <div
              key={workspace.id}
              className="cursor-pointer rounded-lg p-2 hover:bg-gray-800"
            >
              📁 {workspace.name}
            </div>
          ))
        )}
      </div>
    </div>
  );
}