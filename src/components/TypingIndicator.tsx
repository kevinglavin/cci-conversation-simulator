"use client";

export default function TypingIndicator() {
  return (
    <div className="flex justify-start mb-4">
      <div className="bg-surface border border-border rounded-2xl px-4 py-3">
        <p className="text-xs font-medium text-primary mb-1">Dr. Savickas</p>
        <div className="flex gap-1.5 items-center h-5">
          <span className="typing-dot w-2 h-2 bg-muted rounded-full" />
          <span className="typing-dot w-2 h-2 bg-muted rounded-full" />
          <span className="typing-dot w-2 h-2 bg-muted rounded-full" />
        </div>
      </div>
    </div>
  );
}
