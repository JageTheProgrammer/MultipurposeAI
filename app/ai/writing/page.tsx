"use client";
import { useState } from "react";
import "./writing.css";

export default function WritingPage() {
  const [topic, setTopic] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    if (!topic.trim()) {
      setError("Please enter a topic to generate text.");
      return;
    }

    setLoading(true);
    setText("");
    setError(null);

    try {
      const res = await fetch("/api/writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to generate text.");
        return;
      }

      setText(data.text || data.content);
    } catch (err) {
      console.error(err);
      setError("Unexpected error occurred while generating text.");
    } finally {
      setLoading(false);
    }
  }

  const handleClear = () => {
    setTopic("");
    setText("");
    setError(null);
  };

  return (
    <div className="writing-container">
      <div className="writing-content">
        <header className="writing-header">
          <h1 className="writing-title">AI Writing Assistant</h1>
          <p className="writing-subtitle">
            Generate professional content, articles, emails, and creative writing with AI assistance
          </p>
        </header>

        <div className="input-group">
          <label className="input-label">Enter your topic:</label>
          <input
            type="text"
            className="topic-input"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., The future of artificial intelligence, Marketing email for product launch, Short story about space exploration..."
            onKeyDown={(e) => e.key === 'Enter' && !loading && generate()}
          />
          
          <div className="button-group">
            <button
              onClick={generate}
              disabled={loading || !topic.trim()}
              className="generate-button"
            >
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Generating...
                </>
              ) : (
                "Generate Text"
              )}
            </button>
            <button
              onClick={handleClear}
              className="clear-button"
            >
              Clear All
            </button>
          </div>

          {error && (
            <div className="writing-error">
              {error}
            </div>
          )}
        </div>

        {text && (
          <div className="output-section">
            <label className="input-label">Generated Text:</label>
            <div className="generated-text">
              {text}
            </div>
          </div>
        )}

        {!text && !loading && (
          <div className="output-section">
            <div className="empty-output">
              <div className="empty-icon">✍️</div>
              <p>Enter a topic and click "Generate Text" to get started</p>
            </div>
          </div>
        )}

        <div className="writing-tips">
          <h3 className="tips-title">Writing Tips:</h3>
          <ul className="tips-list">
            <li>Be specific about the type of content you want</li>
            <li>Include key points or structure preferences</li>
            <li>Specify tone (professional, casual, creative)</li>
            <li>Provide context for better results</li>
            <li>Use clear, concise topic descriptions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}