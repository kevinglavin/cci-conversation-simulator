"use client";

import { useState, useEffect, useRef, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Message } from "@/types";
import MessageBubble from "@/components/MessageBubble";
import TypingIndicator from "@/components/TypingIndicator";
import ChatInput from "@/components/ChatInput";
import ProgressBar from "@/components/ProgressBar";

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

function extractPhase(text: string): string | null {
  const match = text.match(/\[PHASE:\s*(\S+)\]/);
  return match ? match[1] : null;
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="h-dvh flex items-center justify-center bg-background"><p className="text-muted">Loading...</p></div>}>
      <ChatPageInner />
    </Suspense>
  );
}

function ChatPageInner() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "client";

  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [currentPhase, setCurrentPhase] = useState("entry");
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

  // Send initial message to kick off conversation
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const roleContext =
      role === "student"
        ? "The user is a student learning about the CCI process. Conduct the interview normally but feel free to briefly explain what each question is designed to explore after asking it."
        : role === "practitioner"
          ? "The user is a career practitioner learning to administer the CCI. Conduct the interview normally but feel free to briefly note the clinical rationale behind each question and transition."
          : "";

    const initMessage = roleContext
      ? `[System: ${roleContext}]\n\nHello, I'm here to begin the Career Construction Interview.`
      : "Hello, I'm here to begin the Career Construction Interview.";

    sendToAPI([{ role: "user" as const, content: initMessage, id: generateId(), timestamp: Date.now() }]);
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
          messages: messagesToSend.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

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

      // Extract phase from completed message
      const phase = extractPhase(fullText);
      if (phase) {
        setCurrentPhase(phase);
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

  // Don't show the initial system/trigger message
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
              Career Construction Interview
            </h1>
            <p className="text-xs text-muted">with Dr. Mark Savickas</p>
          </div>
          <a
            href="/"
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            Start Over
          </a>
        </div>
      </header>

      {/* Progress */}
      <ProgressBar currentPhaseId={currentPhase} />

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto chat-scroll px-4 py-6">
        <div className="max-w-3xl mx-auto">
          {visibleMessages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {isStreaming &&
            visibleMessages[visibleMessages.length - 1]?.role !== "assistant" && (
              <TypingIndicator />
            )}
        </div>
      </div>

      {/* Input */}
      <ChatInput onSend={handleSend} disabled={isStreaming} />
    </div>
  );
}
