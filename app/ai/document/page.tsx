"use client";
import { useState, useRef } from "react";
import "./document-qa.css";

export default function DocumentQAPage() {
  const [text, setText] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !question.trim()) {
      setError("Please provide both document text and a question");
      return;
    }

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const res = await fetch("/api/document", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, question }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to get answer");

      setAnswer(data.answer);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setText("");
    setQuestion("");
    setAnswer("");
    setError("");
    textAreaRef.current?.focus();
  };

  const handleExample = () => {
    setText(`The quick brown fox jumps over the lazy dog. This famous sentence contains every letter in the English alphabet. It is often used to display fonts or test typewriters. The fox is quick and brown, while the dog is lazy.`);
    setQuestion("What color is the fox and what does it jump over?");
    setAnswer("");
    setError("");
  };

  return (
    <div className="document-qa-container">
      <div className="document-content">
        <header className="document-header">
          <h1 className="document-title">Document Question & Answer</h1>
          <p className="document-subtitle">
            Paste or upload document text and ask questions about its content. The AI will respond based only on the provided document.
          </p>
        </header>

        <div className="document-grid">
          {/* Left Column: Input */}
          <div className="input-column">
            <div className="input-section">
              <label className="section-label">Document Text</label>
              <textarea
                ref={textAreaRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="document-textarea"
                placeholder="Paste your document text here..."
                rows={12}
              />
              <div className="char-counter">Character count: {text.length}</div>
            </div>

            <div className="input-section">
              <label className="section-label">Your Question</label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="question-textarea"
                placeholder="Ask a specific question about the document..."
                rows={4}
              />
            </div>

            <div className="action-buttons">
              <button
                onClick={handleSubmit}
                disabled={loading || !text.trim() || !question.trim()}
                className="action-button primary-button"
              >
                {loading ? (
                  <>
                    <span className="loading-spinner"></span>
                    Analyzing...
                  </>
                ) : (
                  "Ask Question"
                )}
              </button>

              <button
                onClick={handleExample}
                className="action-button secondary-button"
              >
                Load Example
              </button>

              <button
                onClick={handleClear}
                className="action-button danger-button"
              >
                Clear All
              </button>
            </div>

            {error && (
              <div className="error-message">
                <svg className="error-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                </svg>
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Right Column: Answer */}
          <div className="answer-column">
            <div className="input-section">
              <div className="answer-header">
                <label className="section-label">Answer</label>
                {answer && (
                  <button
                    onClick={() => navigator.clipboard.writeText(answer)}
                    className="copy-button"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                    </svg>
                    Copy Answer
                  </button>
                )}
              </div>

              <div className="answer-container">
                {answer ? (
                  <div className="answer-text">{answer}</div>
                ) : (
                  <div className="empty-answer">
                    <div className="empty-icon">📄</div>
                    <p>Submit a document and question to get an answer</p>
                  </div>
                )}
              </div>
            </div>

            <div className="tips-section">
              <h3 className="tips-title">Tips for better results:</h3>
              <ul className="tips-list">
                <li>Provide clear, complete document text</li>
                <li>Ask specific, focused questions</li>
                <li>The AI works best with well-structured text</li>
                <li>Maximum document length: ~10,000 characters</li>
                <li>Answers are based solely on provided text</li>
                <li>Use examples for complex queries</li>
              </ul>
            </div>
          </div>
        </div>

        <footer className="document-footer">
          <p>Document QA System • Powered by UseableAI Enterprise Assistant</p>
          <p>Your data is processed securely and not stored permanently</p>
        </footer>
      </div>
    </div>
  );
}