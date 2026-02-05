"use client";
import { useState } from "react";
import "./image-ai.css";

export default function ImageAIPage() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generateImage() {
    if (!prompt) return;
    setLoading(true);
    setImageUrl(null);
    setError(null);

    try {
      const res = await fetch("/api/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to generate image");
        return;
      }

      setImageUrl(data.image || data.url);
    } catch (err) {
      console.error(err);
      setError("Unexpected error occurred");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="image-ai-container">
      <div className="image-content">
        <header className="image-header">
          <h1 className="image-title">AI Image Generator</h1>
          <p className="image-subtitle">
            Create stunning images from text descriptions using advanced AI models
          </p>
        </header>

        <div>
          <input
            type="text"
            className="prompt-input"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the image you want to create..."
            onKeyDown={(e) => e.key === 'Enter' && !loading && generateImage()}
          />
          
          <button
            className="generate-button"
            onClick={generateImage}
            disabled={loading || !prompt.trim()}
          >
            {loading ? (
              <>
                <span className="loading-spinner"></span>
                Generating...
              </>
            ) : (
              "Generate Image"
            )}
          </button>

          {error && (
            <div className="image-error">
              {error}
            </div>
          )}

          {loading && !imageUrl && (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p className="loading-text">Creating your image... This may take a moment.</p>
            </div>
          )}

          {imageUrl && (
            <div className="image-display">
              <img
                src={imageUrl}
                alt="Generated"
                className="generated-image"
              />
              <div className="image-info">
                <p>Image generated from prompt: "{prompt}"</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}