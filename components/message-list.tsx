"use client";

import { useEffect, useRef } from "react";
import { Code2, Copy, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Message } from "@/app/page";

type Props = {
  messages: Message[];
  isLoading?: boolean;
};

function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900/80 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <Code2 className="w-3.5 h-3.5 text-teal-400" />
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
            {lang || "code"}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-[11px] text-zinc-600 hover:text-zinc-300 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-teal-400" />
              <span className="text-teal-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[13px] font-mono leading-relaxed text-zinc-300">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function MessageContent({ content }: { content: string }) {
  // Simple markdown-like parsing for code blocks
  const parts = content.split(/(```[\w]*\n[\s\S]*?```)/g);

  return (
    <div className="space-y-1">
      {parts.map((part, i) => {
        if (part.startsWith("```")) {
          const lines = part.split("\n");
          const lang = lines[0].replace("```", "").trim();
          const code = lines.slice(1, -1).join("\n");
          return <CodeBlock key={i} code={code} lang={lang || undefined} />;
        }

        // Inline formatting
        const formatted = part.split(/(`[^`]+`)/g).map((chunk, j) => {
          if (chunk.startsWith("`") && chunk.endsWith("`")) {
            return (
              <code
                key={j}
                className="px-1.5 py-0.5 rounded-md bg-zinc-800 text-teal-300 font-mono text-[12px]"
              >
                {chunk.slice(1, -1)}
              </code>
            );
          }

          // Bold
          const boldParts = chunk.split(/(\*\*[^*]+\*\*)/g).map((b, k) => {
            if (b.startsWith("**") && b.endsWith("**")) {
              return (
                <strong key={k} className="font-semibold text-zinc-100">
                  {b.slice(2, -2)}
                </strong>
              );
            }
            return b;
          });

          return <span key={j}>{boldParts}</span>;
        });

        if (!part.trim()) return null;

        return (
          <div key={i} className="whitespace-pre-wrap leading-relaxed">
            {formatted}
          </div>
        );
      })}
    </div>
  );
}

export default function MessageList({ messages, isLoading }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-6 py-8 space-y-8">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex gap-4",
              msg.role === "user" ? "justify-end" : "justify-start",
            )}
          >
            {msg.role === "assistant" && (
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center shrink-0 mt-0.5 shadow-sm shadow-teal-900/30">
                <Code2 className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
              </div>
            )}

            <div
              className={cn(
                "max-w-[85%] text-sm",
                msg.role === "user"
                  ? "bg-zinc-800 text-zinc-100 px-4 py-3 rounded-2xl rounded-tr-sm"
                  : "text-zinc-300",
              )}
            >
              {msg.role === "user" ? (
                <p className="leading-relaxed">{msg.content}</p>
              ) : (
                <MessageContent content={msg.content} />
              )}
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex gap-4 justify-start">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center shrink-0 shadow-sm shadow-teal-900/30">
              <Code2 className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex items-center gap-1.5 py-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce"
                  style={{ animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
