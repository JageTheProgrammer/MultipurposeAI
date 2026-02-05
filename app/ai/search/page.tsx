"use client";

import { useState } from "react";
import "./search.css";

export default function SearchAIPage() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function search() {
    if (!query.trim()) return;
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();

      if (data.error) {
        setResult(`Error: ${data.error}`);
      } else {
        setResult(data.result || "No results found.");
      }
    } catch (err) {
      console.error(err);
      setResult("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      search();
    }
  };

  return (
    <div className="search-container">
      <div className="search-content">
        <header className="search-header">
          <h1 className="search-title">Enterprise AI Search</h1>
          <p className="search-subtitle">
            Intelligent search powered by AI. Get comprehensive, accurate answers to your questions.
          </p>
        </header>

        <div className="search-stats">
          <div className="stat-item">
            <div className="stat-number">99.9%</div>
            <div className="stat-label">Accuracy</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">1.2M+</div>
            <div className="stat-label">Sources</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">&lt;1s</div>
            <div className="stat-label">Response Time</div>
          </div>
        </div>

        <div className="search-input-section">
          <div className="search-input-group">
            <input
              type="text"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything... (e.g., What is machine learning?, How does AI work?)"
              disabled={loading}
            />
            <button
              onClick={search}
              className={`search-button ${loading ? "loading" : ""}`}
              disabled={loading || !query.trim()}
            >
              {loading ? "" : "Search"}
            </button>
          </div>
        </div>

        {loading && (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p className="loading-text">Searching for answers...</p>
            <p className="loading-subtext">Analyzing and synthesizing information</p>
          </div>
        )}

        {result && !loading && (
          <div className="results-section">
            <div className="result-content">{result}</div>
          </div>
        )}

        {!result && !loading && (
          <div className="results-section">
            <div className="empty-results">
              <div className="empty-icon">🔍</div>
              <p>Enter your search query above to get started</p>
              <p>Try asking questions about technology, business, science, or any topic you're curious about</p>
            </div>
          </div>
        )}

        <div className="search-features">
          <h3 className="features-title">Why Use AI Search?</h3>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
              </div>
              <span className="feature-text">Verified Information</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                </svg>
              </div>
              <span className="feature-text">Context-Aware Answers</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                </svg>
              </div>
              <span className="feature-text">Citation Ready</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                </svg>
              </div>
              <span className="feature-text">Enterprise Secure</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}