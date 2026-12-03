"use client";

import { useState, useEffect } from "react";
import { PanelLeft } from "lucide-react";
import MessageList from "./message-list";
import ChatInput from "./chat-input";
import type { Conversation, Message } from "@/app/page";

type Props = {
  conversation: Conversation;
  onUpdateMessages: (messages: Message[]) => void;
  onUpdateTitle: (title: string) => void;
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
};

export default function Chat({
  conversation,
  onUpdateMessages,
  onUpdateTitle,
  onToggleSidebar,
  sidebarOpen,
}: Props) {
  const [messages, setMessages] = useState<Message[]>(conversation.messages);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // If the conversation was just created with no messages, set the first message
  useEffect(() => {
    if (
      conversation.messages.length === 0 &&
      conversation.title !== "New conversation"
    ) {
      // This means it was started from a quick action or home input
      handleSend(conversation.title);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text.trim(),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    onUpdateMessages(updatedMessages);
    setInputValue("");
    setIsLoading(true);

    if (messages.length === 0) {
      const title = text.slice(0, 50) + (text.length > 50 ? "…" : "");
      onUpdateTitle(title);
    }

    try {
      const send = () =>
        fetch("/api/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-access-code": localStorage.getItem("accessCode") ?? "",
          },
          body: JSON.stringify({
            messages: updatedMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

      let response = await send();
      if (response.status === 401) {
        const code = window.prompt("Enter the access code to use the assistant:");
        if (code) {
          localStorage.setItem("accessCode", code.trim());
          response = await send();
        }
      }

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Full error:", errorData); // shows real error in browser console
        throw new Error(errorData.error || "API error");
      }

      const data = await response.json();

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          data.content || "Sorry, something went wrong. Please try again.",
      };

      const finalMessages = [...updatedMessages, assistantMsg];
      setMessages(finalMessages);
      onUpdateMessages(finalMessages);
    } catch (err) {
      console.error(err);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "⚠️ Failed to connect. Make sure your API key is set up correctly.",
      };
      const finalMessages = [...updatedMessages, errorMsg];
      setMessages(finalMessages);
      onUpdateMessages(finalMessages);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-800/40 shrink-0">
        <div className="flex items-center gap-3">
          {!sidebarOpen && (
            <button
              onClick={onToggleSidebar}
              className="text-zinc-500 hover:text-zinc-300 transition-colors p-1.5 rounded-lg hover:bg-zinc-800"
            >
              <PanelLeft className="w-4 h-4" />
            </button>
          )}
          <h2 className="text-sm font-medium text-zinc-300 truncate max-w-sm">
            {conversation.title}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors px-3 py-1.5 rounded-lg border border-zinc-800 hover:border-zinc-700">
            Share
          </button>
        </div>
      </div>

      {/* Messages */}
      <MessageList messages={messages} isLoading={isLoading} />

      {/* Input area */}
      <div className="shrink-0 border-t border-zinc-800/40 p-4">
        <div className="max-w-2xl mx-auto">
          <ChatInput
            onSend={handleSend}
            value={inputValue}
            onChange={setInputValue}
            isLoading={isLoading}
          />
          <p className="text-center text-[11px] text-zinc-700 mt-3">
            Frontend UI Assistant may make mistakes — always test your code in
            the browser.
          </p>
        </div>
      </div>
    </div>
  );
}
