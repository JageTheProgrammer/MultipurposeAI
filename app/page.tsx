// app/page.tsx
"use client";

import Link from "next/link";
import "./home-page.css";

export default function HomePage() {
  const modules = [
    { 
      name: "Chat AI", 
      href: "/ai/chat", 
      description: "Professional enterprise chat assistant with advanced conversation capabilities and document analysis.",
      icon: "💬"
    },
    { 
      name: "Writing AI", 
      href: "/ai/writing", 
      description: "Generate professional content, emails, reports, and creative writing with AI assistance.",
      icon: "✍️"
    },
    { 
      name: "Image AI", 
      href: "/ai/image", 
      description: "Create stunning images, artwork, and designs from text descriptions using advanced AI models.",
      icon: "🎨"
    },
    { 
      name: "Agents", 
      href: "/ai/agents", 
      description: "Autonomous multi-agent workflows that can handle complex tasks and automate processes.",
      icon: "🤖"
    },
    { 
      name: "Search AI", 
      href: "/ai/search", 
      description: "Enterprise-grade AI-powered search with semantic understanding and intelligent results.",
      icon: "🔍"
    },
    { 
      name: "Dashboard", 
      href: "/error", 
      description: "Comprehensive analytics, user management, and performance insights for administrators.",
      icon: "📊"
    },
  ];

  const features = [
    {
      title: "Enterprise Security",
      text: "Bank-grade security with end-to-end encryption and compliance with industry standards.",
      icon: "🔒"
    },
    {
      title: "Scalable Infrastructure",
      text: "Built to handle millions of requests with high availability and reliable performance.",
      icon: "⚡"
    },
    {
      title: "Easy Integration",
      text: "Seamless integration with your existing tools and workflows through APIs and webhooks.",
      icon: "🔄"
    },
    {
      title: "24/7 Support",
      text: "Round-the-clock technical support and dedicated account management for enterprises.",
      icon: "🛟"
    }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-bg">
          <div className="hero-bg-element"></div>
          <div className="hero-bg-element"></div>
          <div className="hero-bg-element"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-badge">Enterprise Ready</div>
          
          <h1 className="hero-title">
            All-in-One Enterprise AI Platform
          </h1>
          
          <p className="hero-subtitle">
            Professional, secure, and scalable AI tools for chat, writing, images, 
            autonomous agents, search, and analytics — all in one unified platform. 
            Built for teams that demand excellence.
          </p>

          {/* Stats */}
          <div className="stats-section">
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100+</div>
              <div className="stat-label">Integrations</div>
            </div>
          </div>

          {/* Modules Grid */}
          <div className="modules-grid">
            {modules.map((mod) => (
              <Link
                key={mod.name}
                href={mod.href}
                className="module-card"
              >
                <div className="module-icon">
                  <span style={{ fontSize: '1.5rem' }}>{mod.icon}</span>
                </div>
                <h3 className="module-name">{mod.name}</h3>
                <p className="module-description">{mod.description}</p>
                <span className="module-cta">
                  Get Started
                  <span className="cta-arrow">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Why Choose Our Platform</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-item">
              <div className="feature-icon">
                <span style={{ fontSize: '1.5rem' }}>{feature.icon}</span>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-text">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-content">
          <p className="copyright">
            © {new Date().getFullYear()} UseableAI Enterprise. All rights reserved.
          </p>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Trusted by leading enterprises worldwide
          </p>
          <div className="footer-links">
            <Link href="/error" className="footer-link">Privacy Policy</Link>
            <Link href="/error" className="footer-link">Terms of Service</Link>
            <Link href="/error" className="footer-link">Security</Link>
            <Link href="/error" className="footer-link">Contact Us</Link>
            <Link href="/error" className="footer-link">Documentation</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}