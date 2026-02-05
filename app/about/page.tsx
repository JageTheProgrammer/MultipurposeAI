"use client";

import Link from "next/link";
import "./about.css";

export default function AboutPage() {
  const values = [
    {
      icon: "💼",
      title: "Professional Excellence",
      description: "Maintain formal, precise corporate communication with enterprise-grade reliability."
    },
    {
      icon: "🔒",
      title: "Security First",
      description: "Bank-grade security with end-to-end encryption and compliance with industry standards."
    },
    {
      icon: "🚀",
      title: "Innovation Driven",
      description: "Continuously evolving with cutting-edge AI technologies and research."
    },
    {
      icon: "🤝",
      title: "Customer Success",
      description: "Dedicated support and partnership to ensure your AI transformation succeeds."
    }
  ];

  const team = [
    {
      initials: "JS",
      name: "Jane Smith",
      role: "CEO & Founder",
      bio: "15+ years in AI research and enterprise software."
    },
    {
      initials: "AD",
      name: "Alex Johnson",
      role: "CTO",
      bio: "Expert in scalable AI infrastructure and machine learning."
    },
    {
      initials: "ML",
      name: "Maria Lee",
      role: "Head of Product",
      bio: "Specializes in AI product development and user experience."
    },
    {
      initials: "TB",
      name: "Thomas Brown",
      role: "Head of Security",
      bio: "Enterprise security expert with focus on AI compliance."
    }
  ];

  const stats = [
    { number: "500+", label: "Enterprise Clients" },
    { number: "99.9%", label: "Uptime" },
    { number: "24/7", label: "Support" },
    { number: "50+", label: "Countries Served" }
  ];

  return (
    <div className="about-container">
      <div className="about-content">
        {/* Hero Section */}
        <section className="about-hero">
          <h1 className="about-title">About UseableAI</h1>
          <p className="about-subtitle">
            UseableAI is a professional enterprise-grade AI platform that combines chat, 
            writing, image generation, autonomous agents, and search tools — all in one 
            secure, scalable solution.
          </p>
        </section>

        {/* Mission Section */}
        <section className="mission-section">
          <div className="section-header">
            <div className="section-icon">🎯</div>
            <h2 className="section-title">Our Mission & Vision</h2>
          </div>
          <div className="section-content">
            <p>
              Empower businesses with AI tools that are professional, safe, and reliable. 
              From generating content to autonomous agent workflows, UseableAI provides 
              the entire AI stack tailored for enterprise needs.
            </p>
            <p>
              We believe AI should be accessible, trustworthy, and transformative. Our 
              vision is to create an AI ecosystem where businesses can innovate with 
              confidence, backed by technology that understands and respects their unique 
              requirements.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section">
          <div className="section-header">
            <div className="section-icon">🌟</div>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <div className="section-header">
            <div className="section-icon">👥</div>
            <h2 className="section-title">Our Leadership Team</h2>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-member">
                <div className="member-avatar">{member.initials}</div>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <p className="member-bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <h2 className="stats-title">Our Impact in Numbers</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Enterprise Focus */}
        <section className="mission-section">
          <div className="section-header">
            <div className="section-icon">🏢</div>
            <h2 className="section-title">Enterprise Focus</h2>
          </div>
          <div className="section-content">
            <p>
              All AI modules are restricted by enterprise policy. Our system ensures 
              professionalism, safety, and compliance across every interaction. We 
              understand that enterprise AI requires:
            </p>
            <ul style={{ marginLeft: '2rem', marginBottom: '1.5rem', color: '#475569' }}>
              <li>Strict content moderation and safety protocols</li>
              <li>Data privacy and security compliance</li>
              <li>Scalable infrastructure for high-volume usage</li>
              <li>Customizable workflows and integration capabilities</li>
              <li>Comprehensive audit trails and reporting</li>
            </ul>
            <p>
              Every tool in our platform is designed with enterprise needs in mind, 
              ensuring you get the power of AI without compromising on security or 
              professional standards.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <h2 className="cta-title">Ready to Transform Your Business with AI?</h2>
          <p className="cta-subtitle">
            Join thousands of enterprises already using UseableAI to streamline operations, 
            enhance creativity, and drive innovation.
          </p>
          <Link href="/signup" className="cta-button">
            Get Started Free
          </Link>
          <p style={{ marginTop: '1.5rem', color: '#64748b', fontSize: '0.95rem' }}>
            No credit card required • 14-day free trial • Enterprise plans available
          </p>
        </section>
      </div>
    </div>
  );
}