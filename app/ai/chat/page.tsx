"use client";
import { useState, useRef, useEffect } from "react";
import { Message as MarkdownMessage } from "./ChatMessage";
import "./chat.css";

type Message = { 
  role: "user" | "assistant"; 
  content: string;
  timestamp?: Date;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm your AI assistant. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, [input]);

  async function send() {
    if (!input.trim() || loading) return;

    const userMsg: Message = { 
      role: "user", 
      content: input,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Add empty assistant message for streaming
    const assistantMsg: Message = { 
      role: "assistant", 
      content: "",
      timestamp: new Date()
    };
    setMessages(prev => [...prev, assistantMsg]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          messages: [...messages, userMsg], 
          userId: "demo" 
        }),
      });

      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assistantText += decoder.decode(value, { stream: true });

        setMessages(prev => {
          const updated = [...prev];
          const lastMsg = updated[updated.length - 1];
          if (lastMsg.role === "assistant") {
            lastMsg.content = assistantText;
          }
          return updated;
        });
      }
    } catch (error) {
      console.error("Error:", error);
      // Add error message
      setMessages(prev => [
        ...prev.slice(0, -1),
        {
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <div className="chat-container chat-layout">
      {/* Main content */}
      <main className="main-content">
    

        {/* Messages */}
        <div className="messages-container">
          {messages.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🤖</div>
              <h3>Start a conversation</h3>
              <p>Ask me anything about your enterprise needs. I'm here to help with analysis, planning, and decision-making.</p>
            </div>
          ) : (
            messages.map((m, i) => (
              <div
                key={i}
                className={`message-bubble ${m.role} ${
                  loading && i === messages.length - 1 && m.role === "assistant"
                    ? "thinking"
                    : ""
                }`}
              >
                <div className="message-content">
                  <MarkdownMessage content={m.content} />
                  {loading && i === messages.length - 1 && m.role === "assistant" && (
                    <div className="typing-indicator">
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                    </div>
                  )}
                </div>
                {m.timestamp && (
                  <span className="message-timestamp">
                    {m.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                )}
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="input-container">
          <div className="input-wrapper">
            <textarea
              ref={textareaRef}
              className="input-textarea"
              placeholder="Type your message here... (Shift + Enter for new line)"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              rows={1}
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              className={`send-button ${loading ? "loading" : ""}`}
            >
              {loading ? "" : "Send"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}