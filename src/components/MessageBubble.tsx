"use client";

import { Message } from "@/types";

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isAssistant = message.role === "assistant";

  // Strip the [PHASE:...] tag from displayed content
  const displayContent = message.content.replace(/\n?\[PHASE:\s*\S+\]/g, "").trim();

  return (
    <div
      className={`flex ${isAssistant ? "justify-start" : "justify-end"} mb-4`}
    >
      <div
        className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 ${
          isAssistant
            ? "bg-surface border border-border text-foreground"
            : "bg-primary text-white"
        }`}
      >
        {isAssistant && (
          <p className="text-xs font-medium text-primary mb-1">Dr. Savickas</p>
        )}
        <div className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
          {displayContent}
        </div>
      </div>
    </div>
  );
}
