"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import "./navbar.css";

export default function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const aiTools = [
    { name: "Chat Assistant", href: "/ai/chat" },
    { name: "Document AI", href: "/ai/document" },
    { name: "AI Search", href: "/ai/search" },
    { name: "AI Writing", href: "/ai/writing" },
    { name: "AI Image & Media", href: "/ai/image" },
    { name: "Autonomous Agents", href: "/ai/agents" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <Link href="/" className="logo-link">
            AI Tools Platform
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navigation Links */}
        <div className={`navbar-links ${isMobileMenuOpen ? "active" : ""}`}>
          <div className="nav-item">
            <Link href="/" className="nav-link">
              Home
            </Link>
          </div>
          
          <div className="nav-item">
            <Link href="/about" className="nav-link">
              About
            </Link>
          </div>

          {/* AI Tools Dropdown */}
          <div 
            className="dropdown-container"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button 
              className="dropdown-trigger"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              aria-expanded={isDropdownOpen}
            >
              AI Tools
              <ChevronDown 
                size={16} 
                className={`dropdown-icon ${isDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>
            
            <div className={`dropdown-menu ${isDropdownOpen ? "active" : ""}`}>
              {aiTools.map((tool) => (
                <Link 
                  key={tool.name}
                  href={tool.href}
                  className="dropdown-item"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  {tool.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="nav-item">
            <Link href="/error" className="nav-link">
              Pricing
            </Link>
          </div>
          
          <div className="nav-item">
            <Link href="/error" className="nav-link">
              Contact
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="navbar-actions">
            <Link href="/error" className="btn btn-secondary">
              Sign In
            </Link>
            <Link href="/error" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}