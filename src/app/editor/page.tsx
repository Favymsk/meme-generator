"use client";

import { Workspace } from "@/components/editor/Workspace";
import { Toolbar } from "@/components/editor/Toolbar";
import { LayerManager } from "@/components/editor/LayerManager";

export default function EditorPage() {
  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-3.5rem)] overflow-hidden">
      <aside className="w-full md:w-80 border-r bg-muted/20 flex flex-col overflow-y-auto">
        <Toolbar />
      </aside>
      <main className="flex-1 bg-muted/5 flex flex-col relative overflow-hidden">
        <Workspace />
      </main>
      <aside className="hidden lg:flex w-72 border-l bg-muted/20 flex-col overflow-y-auto">
        <LayerManager />
      </aside>
    </div>
  );
}
