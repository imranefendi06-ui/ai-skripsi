"use client";

import { useEffect, useState } from "react";
import { Workspace } from "@/types/workspace";
import { getWorkspaces } from "@/services/workspace/getWorkspaces";

export function useWorkspace() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getWorkspaces();
      setWorkspaces(data);
      setLoading(false);
    }

    load();
  }, []);

  return {
    workspaces,
    setWorkspaces,
    loading,
  };
}