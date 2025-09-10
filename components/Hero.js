import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-text">
                ✨ AI-Powered Form Generation
              </span>
            </div>
            <h1 className="hero-title">
              <span className="title-line">Speak. Generate.</span>
              <span className="title-line title-accent">Share.</span>
              <div className="title-subtitle">Forms built by voice.</div>
            </h1>
            <p className="hero-description">
              Transform your spoken requests into professional, customizable forms using advanced AI. 
              No coding, no templates, just your voice.
            </p>
            <div className="hero-actions">
              <a 
                className="btn-playstore" 
                href="https://play.google.com/store/apps" 
                target="_blank" 
                rel="noreferrer"
                aria-label="Download FormlyAI on Google Play"
              >
                <img 
                  src="/playstore-badge.png" 
                  alt="Get it on Google Play" 
                  className="playstore-badge"
                />
              </a>
              <Link href="/docs" className="btn btn-secondary">
                <span className="btn-content">
                  <span>Documentation</span>
                  <svg className="btn-arrow" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 1 1-1.06-1.06L11.44 8.5H2.75a.75.75 0 0 1 0-1.5h8.69L8.22 4.03a.75.75 0 0 1 0-1.06Z"/>
                  </svg>
                </span>
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/product.png" alt="FormlyAI App Interface" className="hero-image" />
          </div>
        </div>
      </div>
    </section>
  );
}
