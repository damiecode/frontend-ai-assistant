"use client";

import { useState } from "react";
import {
  LayoutGrid,
  MessageSquare,
  Plus,
  Settings,
  HelpCircle,
  ChevronLeft,
  Sparkles,
  Code2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Conversation } from "@/app/page";

type Props = {
  open: boolean;
  onToggle: () => void;
  conversations: Conversation[];
  activeId: string | null;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
};

export default function Sidebar({
  open,
  onToggle,
  conversations,
  activeId,
  onSelectConversation,
  onNewChat,
}: Props) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? conversations : conversations.slice(0, 6);

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-zinc-950 border-r border-zinc-800/60 transition-all duration-300 shrink-0 overflow-hidden",
        open ? "w-64" : "w-0",
      )}
    >
      <div className="flex flex-col h-full w-64">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-5 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center shadow-lg shadow-teal-900/30">
              <Code2 className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-sm font-semibold text-zinc-100 tracking-tight">
              UI Assistant
            </span>
          </div>
          <button
            onClick={onToggle}
            className="text-zinc-500 hover:text-zinc-300 transition-colors p-1 rounded-md hover:bg-zinc-800"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* New Chat */}
        <div className="px-3 mb-4">
          <button
            onClick={onNewChat}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700/80 border border-zinc-700/50 text-zinc-200 text-sm font-medium transition-all duration-150 group"
          >
            <Plus className="w-4 h-4 text-zinc-400 group-hover:text-teal-400 transition-colors" />
            New Chat
            <kbd className="ml-auto text-[10px] text-zinc-600 bg-zinc-900 px-1.5 py-0.5 rounded font-mono">
              ⌘N
            </kbd>
          </button>
        </div>

        {/* Recents */}
        <div className="flex-1 overflow-y-auto px-3 space-y-0.5 min-h-0">
          <p className="text-[10px] uppercase tracking-widest text-zinc-600 font-semibold px-2 mb-2">
            Recent
          </p>
          {visible.map((conv) => (
            <button
              key={conv.id}
              onClick={() => onSelectConversation(conv.id)}
              className={cn(
                "w-full flex items-start gap-2.5 px-2 py-2 rounded-lg text-left text-sm transition-all duration-150",
                activeId === conv.id
                  ? "bg-zinc-800 text-zinc-100"
                  : "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200",
              )}
            >
              <MessageSquare className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-60" />
              <span className="truncate leading-snug">{conv.title}</span>
            </button>
          ))}
          {conversations.length > 6 && (
            <button
              onClick={() => setShowAll((v) => !v)}
              className="w-full text-left text-xs text-zinc-600 hover:text-zinc-400 px-2 py-1.5 transition-colors"
            >
              {showAll ? "Show less" : `Show ${conversations.length - 6} more`}
            </button>
          )}
        </div>

        {/* Bottom nav */}
        <div className="px-3 pt-3 pb-4 border-t border-zinc-800/60 space-y-0.5">
          {[
            { icon: LayoutGrid, label: "Library" },
            { icon: HelpCircle, label: "Help" },
            { icon: Settings, label: "Settings" },
          ].map(({ icon: Icon, label }) => (
            <button
              key={label}
              className="w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/60 text-sm transition-all duration-150"
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Upgrade CTA */}
        <div className="mx-3 mb-4 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700/50 p-3.5">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            <span className="text-xs font-semibold text-zinc-200">
              Go unlimited
            </span>
          </div>
          <p className="text-[11px] text-zinc-500 mb-3 leading-relaxed">
            Upgrade for faster responses and no limits.
          </p>
          <button className="w-full py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-xs font-semibold text-zinc-950 transition-colors">
            Upgrade →
          </button>
        </div>
      </div>
    </aside>
  );
}
