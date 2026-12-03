"use client";

import { useState } from "react";
import Sidebar from "@/components/sidebar";
import Chat from "@/components/chat";
import HomeView from "@/components/home-view";

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export type Conversation = {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
};

const getInitialConversations = (): Conversation[] => [
  {
    id: "1",
    title: "How do I center a div?",
    messages: [],
    createdAt: new Date(Date.now() - 3600000),
  },
  {
    id: "2",
    title: "Flexbox vs Grid layout",
    messages: [],
    createdAt: new Date(Date.now() - 7200000),
  },
  {
    id: "3",
    title: "React useState hook explained",
    messages: [],
    createdAt: new Date(Date.now() - 86400000),
  },
  {
    id: "4",
    title: "Tailwind CSS responsive design",
    messages: [],
    createdAt: new Date(Date.now() - 172800000),
  },
];

export default function Home() {
  const [conversations, setConversations] = useState(getInitialConversations);

  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId,
  );

  const handleNewChat = () => {
    setActiveConversationId(null);
  };

  const handleStartChat = (initialMessage?: string) => {
    const newConv: Conversation = {
      id: Date.now().toString(),
      title: initialMessage
        ? initialMessage.slice(0, 40) + (initialMessage.length > 40 ? "…" : "")
        : "New conversation",
      messages: [],
      createdAt: new Date(),
    };
    setConversations((prev) => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
    return newConv.id;
  };

  const handleUpdateMessages = (convId: string, messages: Message[]) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === convId ? { ...c, messages } : c)),
    );
  };

  const handleUpdateTitle = (convId: string, title: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === convId ? { ...c, title } : c)),
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen((v) => !v)}
        conversations={conversations}
        activeId={activeConversationId}
        onSelectConversation={setActiveConversationId}
        onNewChat={handleNewChat}
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {activeConversation ? (
          <Chat
            key={activeConversation.id}
            conversation={activeConversation}
            onUpdateMessages={(msgs) =>
              handleUpdateMessages(activeConversation.id, msgs)
            }
            onUpdateTitle={(title) =>
              handleUpdateTitle(activeConversation.id, title)
            }
            onToggleSidebar={() => setSidebarOpen((v) => !v)}
            sidebarOpen={sidebarOpen}
          />
        ) : (
          <HomeView
            onStartChatAction={handleStartChat}
            recentConversations={conversations.slice(0, 3)}
            onSelectConversation={setActiveConversationId}
            onToggleSidebar={() => setSidebarOpen((v) => !v)}
            sidebarOpen={sidebarOpen}
          />
        )}
      </main>
    </div>
  );
}
