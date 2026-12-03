"use client";

import { useRef, useEffect, KeyboardEvent } from "react";
import { ArrowUp, Image, FileCode, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  onSend: (text: string) => void;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  isLoading?: boolean;
};

export default function ChatInput({
  onSend,
  value,
  onChange,
  placeholder = "Ask a frontend question...",
  isLoading = false,
}: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [value]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    if (!value.trim() || isLoading) return;
    onSend(value.trim());
    onChange("");
  };

  return (
    <div className="relative rounded-2xl bg-zinc-900 border border-zinc-700/60 focus-within:border-zinc-600 transition-colors shadow-lg shadow-black/20">
      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={1}
        disabled={isLoading}
        className="w-full resize-none bg-transparent px-4 pt-4 pb-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none disabled:opacity-50 leading-relaxed min-h-[52px]"
      />

      {/* Bottom bar */}
      <div className="flex items-center justify-between px-3 pb-3 pt-1">
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-600 hover:text-zinc-400 hover:bg-zinc-800 text-xs transition-all duration-150"
            title="Attach image"
          >
            <Image className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-600 hover:text-zinc-400 hover:bg-zinc-800 text-xs transition-all duration-150"
            title="Share code"
          >
            <FileCode className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-600 hover:text-zinc-400 hover:bg-zinc-800 text-xs transition-all duration-150"
            title="AI suggestions"
          >
            <Sparkles className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={!value.trim() || isLoading}
          className={cn(
            "flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-150",
            value.trim() && !isLoading
              ? "bg-teal-500 hover:bg-teal-400 text-zinc-950 shadow-sm shadow-teal-900/30"
              : "bg-zinc-800 text-zinc-600 cursor-not-allowed",
          )}
        >
          {isLoading ? (
            <div className="w-3.5 h-3.5 border-2 border-zinc-600 border-t-zinc-400 rounded-full animate-spin" />
          ) : (
            <ArrowUp className="w-4 h-4" strokeWidth={2.5} />
          )}
        </button>
      </div>

      {/* Bottom hint */}
      <div className="px-4 pb-3 -mt-1">
        <p className="text-[10px] text-zinc-700">
          Collaborate with Frontend UI Assistant using code, images and more
        </p>
      </div>
    </div>
  );
}
