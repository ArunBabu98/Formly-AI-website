import Head from "next/head";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    const animateElements = document.querySelectorAll(".animate-on-scroll");
    animateElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <Head>
        <title>FormlyAI — Voice to Forms Powered by AI</title>
        <meta
          name="description"
          content="Turn your voice into intelligent, customizable forms instantly. FormlyAI uses advanced AI to create professional forms from natural speech."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a1828" />
      </Head>

      <Header />

      <main>
        <Hero />

        {/* Features Section */}
        <section className="section animate-on-scroll">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Powerful Features</h2>
              <p className="section-subtitle">
                Everything you need to create professional forms with just your
                voice
              </p>
            </div>
            <div className="grid-4">
              <div className="card">
                <span className="card-icon">🎤</span>
                <h3 className="card-title">Voice-First Design</h3>
                <p className="card-text">
                  Simply speak your form requirements naturally. No typing, no
                  templates needed.
                </p>
              </div>
              <div className="card">
                <span className="card-icon">🤖</span>
                <h3 className="card-title">AI-Powered</h3>
                <p className="card-text">
                  Advanced AI determines field types, validation, and optimal
                  layout automatically.
                </p>
              </div>
              <div className="card">
                <span className="card-icon">📤</span>
                <h3 className="card-title">Export & Share</h3>
                <p className="card-text">
                  Generate shareable links, PDFs, or integrate with your
                  favorite tools instantly.
                </p>
              </div>
              <div className="card">
                <span className="card-icon">💾</span>
                <h3 className="card-title">Offline-First</h3>
                <p className="card-text">
                  Work completely offline with local storage. Sync when online
                  for backup.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* User Types Section */}
        <section className="section animate-on-scroll">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Built for Every Professional</h2>
              <p className="section-subtitle">
                Whether you're in business, education, healthcare, or
                freelancing
              </p>
            </div>
            <div className="grid-2">
              <div className="card">
                <span className="card-icon">👔</span>
                <h3 className="card-title">Business Teams</h3>
                <p className="card-text">
                  Create customer surveys, employee feedback forms, and
                  registration pages instantly. Perfect for HR, marketing, and
                  operations teams.
                </p>
              </div>
              <div className="card">
                <span className="card-icon">🎓</span>
                <h3 className="card-title">Educators & Schools</h3>
                <p className="card-text">
                  Generate attendance sheets, quiz forms, and parent-teacher
                  communication forms. Ideal for busy teachers and
                  administrators.
                </p>
              </div>
              <div className="card">
                <span className="card-icon">🏥</span>
                <h3 className="card-title">Healthcare & Field Work</h3>
                <p className="card-text">
                  Build patient intake forms, checklists, and consent forms
                  hands-free. Secure, offline-capable, and HIPAA-compliant.
                </p>
              </div>
              <div className="card">
                <span className="card-icon">🚀</span>
                <h3 className="card-title">Freelancers & Creators</h3>
                <p className="card-text">
                  Create client onboarding forms, event RSVPs, and project
                  intake forms quickly. Perfect for solo entrepreneurs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* AI Process Section */}
        <section className="section animate-on-scroll">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">How FormlyAI Works</h2>
              <p className="section-subtitle">
                Advanced AI transforms your speech into professional forms
              </p>
            </div>
            <div className="process-grid">
              <div className="process-step">
                <div className="step-number">1</div>
                <h4 className="step-title">Speak</h4>
                <p className="step-text">
                  Describe your form requirements in natural language
                </p>
              </div>
              <div className="process-step">
                <div className="step-number">2</div>
                <h4 className="step-title">Analyze</h4>
                <p className="step-text">
                  AI understands context and form structure needed
                </p>
              </div>
              <div className="process-step">
                <div className="step-number">3</div>
                <h4 className="step-title">Generate</h4>
                <p className="step-text">
                  Smart algorithms create optimal form layout and fields
                </p>
              </div>
              <div className="process-step">
                <div className="step-number">4</div>
                <h4 className="step-title">Share</h4>
                <p className="step-text">
                  Get a professional, shareable form in seconds
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Advanced Features Section */}
        <section className="advanced-section">
          <div className="advanced-container">
            {/* Header */}
            <div className="advanced-header">
              <h2 className="advanced-title">Advanced Form Building</h2>
              <p className="advanced-subtitle">
                Go beyond basic forms with intelligent features and professional
                customization options
              </p>
            </div>

            {/* Main Content */}
            <div className="advanced-layout">
              {/* Features List */}
              <div className="advanced-features">
                <div className="feature-card">
                  <div className="feature-icon">AI</div>
                  <div className="feature-content">
                    <h3 className="feature-title">AI-Powered Templates</h3>
                    <p className="feature-description">
                      Get intelligent template suggestions based on your
                      industry and specific requirements
                    </p>
                  </div>
                </div>

                <div className="feature-card">
                  <div className="feature-icon">✓</div>
                  <div className="feature-content">
                    <h3 className="feature-title">Smart Validation</h3>
                    <p className="feature-description">
                      Advanced field validation and error handling to ensure
                      data accuracy
                    </p>
                  </div>
                </div>

                <div className="feature-card">
                  <div className="feature-icon">🎨</div>
                  <div className="feature-content">
                    <h3 className="feature-title">Custom Branding</h3>
                    <p className="feature-description">
                      Apply your brand colors, logos, and themes for a
                      professional appearance
                    </p>
                  </div>
                </div>

                <div className="feature-card">
                  <div className="feature-icon">📊</div>
                  <div className="feature-content">
                    <h3 className="feature-title">Advanced Analytics</h3>
                    <p className="feature-description">
                      Detailed response tracking and insights to optimize your
                      forms
                    </p>
                  </div>
                </div>
              </div>

              {/* Showcase */}
              <div className="advanced-showcase">
                <img
                  src="/product-2.png"
                  alt="FormlyAI Advanced Features"
                  className="showcase-image"
                />
              </div>
            </div>

            {/* Statistics */}
            <div className="advanced-stats">
              <div className="stat-card">
                <span className="stat-number">🤖 AI</span>
                <span className="stat-label">Based Templates</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">99%</span>
                <span className="stat-label">Accuracy</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>

            {/* CTA */}
            <div className="advanced-cta">
              <h3 className="cta-title">Ready to Build Advanced Forms?</h3>
              <p className="cta-description">
                Start creating professional, AI-powered forms in minutes with
                FormlyAI's advanced features
              </p>
              <a href="#" className="cta-button">
                <span>Get Started</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 1 1-1.06-1.06L11.44 8.5H2.75a.75.75 0 0 1 0-1.5h8.69L8.22 4.03a.75.75 0 0 1 0-1.06Z" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
