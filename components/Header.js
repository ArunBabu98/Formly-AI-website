import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Close mobile menu on route change or escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') closeMobileMenu();
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => document.body.style.overflow = 'unset';
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-content">
            <Link className="logo" href="/" onClick={closeMobileMenu}>
              <img src="/logo.png" alt="FormlyAI"/>
              <span>FormlyAI</span>
            </Link>
            
            <nav className="nav">
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/docs" className="nav-link">Docs</Link>
              <Link href="/privacy" className="nav-link">Privacy</Link>
              <Link href="/terms" className="nav-link">Terms</Link>
            </nav>
            
            <button 
              className={`mobile-menu-btn ${mobileMenuOpen ? 'active' : ''}`}
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <nav className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <Link href="/" className="nav-link" onClick={closeMobileMenu}>Home</Link>
        <Link href="/docs" className="nav-link" onClick={closeMobileMenu}>Docs</Link>
        <Link href="/privacy" className="nav-link" onClick={closeMobileMenu}>Privacy</Link>
        <Link href="/terms" className="nav-link" onClick={closeMobileMenu}>Terms</Link>
      </nav>
      
      {/* Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="mobile-menu-backdrop" 
          onClick={closeMobileMenu}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'transparent',
            zIndex: 98
          }}
        />
      )}
    </>
  );
}
