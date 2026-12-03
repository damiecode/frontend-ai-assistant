"use client";

import { useState } from "react";
import { MessageSquare, PanelLeft } from "lucide-react";
import ChatInput from "./chat-input";
import type { Conversation } from "@/app/page";
import { cn } from "@/lib/utils";

const QUICK_ACTIONS = [
  {
    label: "🎨 Style a button",
    prompt: "How do I style a modern button with Tailwind CSS?",
  },
  {
    label: "📐 Flexbox help",
    prompt: "Explain flexbox with practical examples for a beginner.",
  },
  {
    label: "⚛️ React useState",
    prompt: "Explain the useState hook in React with examples.",
  },
  {
    label: "📱 Make it responsive",
    prompt: "How do I make a layout responsive with Tailwind CSS?",
  },
  {
    label: "🐛 Debug my CSS",
    prompt: "What are common CSS debugging techniques?",
  },
  {
    label: "🧩 Grid layout",
    prompt: "Show me how to create a responsive grid layout with CSS Grid.",
  },
];

type Props = {
  onStartChatAction: (msg?: string) => string;
  recentConversations: Conversation[];
  onSelectConversation: (id: string) => void;
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
};

export default function HomeView({
  onStartChatAction,
  recentConversations,
  onSelectConversation,
  onToggleSidebar,
  sidebarOpen,
}: Props) {
  const [inputValue, setInputValue] = useState("");
  const [now, setNow] = useState(() => Date.now());

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    onStartChatAction(text);
  };

  const handleQuickAction = (prompt: string) => {
    onStartChatAction(prompt);
  };

  const getTimeAgo = (date: Date, now: number) => {
    const diff = now - date.getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return "just now";
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950">
      <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800/40">
        <div className="flex items-center gap-3">
          {!sidebarOpen && (
            <button
              onClick={onToggleSidebar}
              className="text-zinc-500 hover:text-zinc-300 transition-colors p-1.5 rounded-lg hover:bg-zinc-800"
            >
              <PanelLeft className="w-4 h-4" />
            </button>
          )}
          <span className="text-sm font-medium text-zinc-400">
            Frontend UI Assistant
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors px-3 py-1.5 rounded-lg border border-zinc-800 hover:border-zinc-700">
            Share
          </button>
          <button className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors px-3 py-1.5 rounded-lg border border-zinc-800 hover:border-zinc-700">
            Help
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-6 py-16">
          {/* Greeting */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-800/60 border border-zinc-700/50 text-xs text-zinc-400 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              Free plan · Upgrade for more
            </div>
            <h1 className="text-3xl font-bold text-zinc-100 mb-3 tracking-tight">
              Hey there, dev 👋
            </h1>
            <p className="text-zinc-500 text-base leading-relaxed">
              Ask me anything about HTML, CSS, JavaScript, React, or any
              frontend topic.
            </p>
          </div>

          {/* Chat input */}
          <div className="mb-6">
            <ChatInput
              onSend={handleSend}
              value={inputValue}
              onChange={setInputValue}
              placeholder="Ask me about frontend dev..."
              isLoading={false}
            />
          </div>

          {/* Quick actions */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {QUICK_ACTIONS.map((action) => (
              <button
                key={action.label}
                onClick={() => handleQuickAction(action.prompt)}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 transition-all duration-150"
              >
                {action.label}
              </button>
            ))}
          </div>

          {/* Recent conversations */}
          {recentConversations.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-3.5 h-3.5 text-zinc-600" />
                <span className="text-xs font-semibold text-zinc-600 uppercase tracking-wider">
                  Recent chats
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {recentConversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => onSelectConversation(conv.id)}
                    className="flex flex-col items-start gap-2 p-4 rounded-xl bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800/60 hover:border-zinc-700/60 text-left transition-all duration-150 group"
                  >
                    <MessageSquare className="w-4 h-4 text-zinc-700 group-hover:text-zinc-500 transition-colors" />
                    <p className="text-sm text-zinc-300 font-medium leading-snug line-clamp-2">
                      {conv.title}
                    </p>
                    <span className="text-[11px] text-zinc-600">
                      {getTimeAgo(conv.createdAt, now)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-3 text-[11px] text-zinc-700 border-t border-zinc-800/40">
        Frontend UI Assistant may make mistakes — always test your code in the
        browser.
      </div>
    </div>
  );
}
