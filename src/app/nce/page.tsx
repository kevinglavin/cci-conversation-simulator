"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Message } from "@/types";
import ChatInput from "@/components/ChatInput";
import FormattedMessage from "@/components/FormattedMessage";

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

export default function NCEChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const initializedRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming, scrollToBottom]);

  // Send initial greeting
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    sendToAPI([
      {
        role: "user" as const,
        content: "Hello, I'd like to study for the NCE exam.",
        id: generateId(),
        timestamp: Date.now(),
      },
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function sendToAPI(messagesToSend: Message[]) {
    setIsStreaming(true);

    const assistantMsg: Message = {
      id: generateId(),
      role: "assistant",
      content: "",
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, assistantMsg]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "nce",
          messages: messagesToSend.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No reader available");

      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") continue;
            try {
              const parsed = JSON.parse(data);
              fullText += parsed.text;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsg.id ? { ...m, content: fullText } : m
                )
              );
            } catch {
              // skip unparseable chunks
            }
          }
        }
      }
    } catch (error) {
      console.error("Stream error:", error);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsg.id
            ? {
                ...m,
                content:
                  "I apologize, but I'm having trouble connecting. Please try again.",
              }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
    }
  }

  function handleSend(content: string) {
    const userMsg: Message = {
      id: generateId(),
      role: "user",
      content,
      timestamp: Date.now(),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    sendToAPI(updatedMessages);
  }

  // Hide the initial trigger message
  const visibleMessages = messages.filter(
    (_, i) => !(i === 0 && messages[0]?.role === "user")
  );

  return (
    <div className="h-dvh flex flex-col bg-background">
      {/* Header */}
      <header className="bg-surface border-b border-border px-4 py-3 shrink-0">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-foreground">
              NCE Study Buddy
            </h1>
            <p className="text-xs text-muted">
              National Counselor Exam Prep
            </p>
          </div>
          <a
            href="/"
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            Home
          </a>
        </div>
      </header>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto chat-scroll px-4 py-6"
      >
        <div className="max-w-3xl mx-auto">
          {visibleMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "assistant" ? "justify-start" : "justify-end"} mb-5`}
            >
              <div
                className={`max-w-[90%] sm:max-w-[80%] rounded-2xl px-5 py-4 ${
                  msg.role === "assistant"
                    ? "bg-surface border border-border text-foreground"
                    : "bg-primary text-white"
                }`}
              >
                {msg.role === "assistant" && (
                  <p className="text-xs font-semibold text-primary mb-2 uppercase tracking-wide">
                    NCE Tutor
                  </p>
                )}
                <div className="text-base sm:text-lg">
                  {msg.role === "assistant" ? (
                    <FormattedMessage content={msg.content} />
                  ) : (
                    <p className="leading-relaxed whitespace-pre-wrap">
                      {msg.content}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
          {isStreaming &&
            visibleMessages[visibleMessages.length - 1]?.role !==
              "assistant" && (
              <div className="flex justify-start mb-5">
                <div className="bg-surface border border-border rounded-2xl px-5 py-4">
                  <p className="text-xs font-semibold text-primary mb-2 uppercase tracking-wide">
                    NCE Tutor
                  </p>
                  <div className="flex gap-1.5 items-center h-6">
                    <span className="typing-dot w-2.5 h-2.5 bg-muted rounded-full" />
                    <span className="typing-dot w-2.5 h-2.5 bg-muted rounded-full" />
                    <span className="typing-dot w-2.5 h-2.5 bg-muted rounded-full" />
                  </div>
                </div>
              </div>
            )}
        </div>
      </div>

      {/* Input */}
      <ChatInput onSend={handleSend} disabled={isStreaming} />
    </div>
  );
}
