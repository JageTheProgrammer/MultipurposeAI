"use client";
import { useEffect, useState } from "react";

export default function ChatSidebar({ onSelect }: { onSelect: (id: string) => void }) {
  const [threads, setThreads] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/chat/threads")
      .then(res => res.json())
      .then(setThreads);
  }, []);

  return (
    <div className="sidebar">
      <button onClick={() => onSelect("new")} className="new-chat">+ New Chat</button>

      {threads.map(t => (
        <div key={t.id} className="thread" onClick={() => onSelect(t.id)}>
          {t.title || "New Chat"}
        </div>
      ))}
    </div>
  );
}
