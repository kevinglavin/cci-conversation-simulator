"use client";

import React from "react";

interface FormattedMessageProps {
  content: string;
}

export default function FormattedMessage({ content }: FormattedMessageProps) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let listItems: React.ReactNode[] = [];
  let listType: "ul" | "ol" | null = null;
  let key = 0;

  function flushList() {
    if (listItems.length > 0 && listType) {
      const Tag = listType;
      elements.push(
        <Tag
          key={key++}
          className={`${listType === "ol" ? "list-decimal" : "list-disc"} pl-5 space-y-1.5`}
        >
          {listItems}
        </Tag>
      );
      listItems = [];
      listType = null;
    }
  }

  function formatInline(text: string): React.ReactNode[] {
    const parts: React.ReactNode[] = [];
    // Match **bold**, then remaining text
    const regex = /\*\*(.+?)\*\*/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }
      parts.push(
        <strong key={`b-${match.index}`} className="font-semibold">
          {match[1]}
        </strong>
      );
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts;
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Blank line
    if (line.trim() === "") {
      flushList();
      elements.push(<div key={key++} className="h-3" />);
      continue;
    }

    // Numbered list: 1. item
    const olMatch = line.match(/^\d+\.\s+(.+)/);
    if (olMatch) {
      if (listType !== "ol") flushList();
      listType = "ol";
      listItems.push(<li key={key++}>{formatInline(olMatch[1])}</li>);
      continue;
    }

    // Bullet list: - item
    const ulMatch = line.match(/^[-*]\s+(.+)/);
    if (ulMatch) {
      if (listType !== "ul") flushList();
      listType = "ul";
      listItems.push(<li key={key++}>{formatInline(ulMatch[1])}</li>);
      continue;
    }

    // Regular paragraph line
    flushList();
    elements.push(
      <p key={key++} className="leading-relaxed">
        {formatInline(line)}
      </p>
    );
  }

  flushList();

  return <div className="space-y-1">{elements}</div>;
}
