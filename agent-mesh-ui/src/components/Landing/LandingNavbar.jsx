import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import InternsLogo from '../Common/InternsLogo';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' }
];

export default function LandingNavbar({
  isScrolled,
  onOpenLogin,
  onOpenSignup,
  onEnterWorkspace,
  onScrollToTop,
  user
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      className={`landing-navbar${isScrolled ? ' is-scrolled' : ''}`}
      aria-label="Primary"
    >
      <div className="landing-nav-inner">
        <button
          type="button"
          className="landing-nav-brand"
          onClick={onScrollToTop}
          aria-label="proxies — scroll to top"
        >
          <InternsLogo size={36} />
          <span className="landing-nav-brand-text">proxies</span>
        </button>

        <div className="landing-nav-center">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="landing-nav-link"
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="landing-nav-right">
          {user ? (
            <button
              type="button"
              className="landing-btn landing-btn-primary landing-btn-sm"
              onClick={onEnterWorkspace}
            >
              <span>Open Workspace</span>
              <ArrowRight size={14} strokeWidth={2} className="btn-arrow" />
            </button>
          ) : (
            <>
              <button
                type="button"
                className="landing-nav-login"
                onClick={onOpenLogin}
              >
                Log in
              </button>
              <button
                type="button"
                className="landing-btn landing-btn-primary landing-btn-sm"
                onClick={onOpenSignup}
              >
                <span>Get started</span>
                <ArrowRight size={14} strokeWidth={2} className="btn-arrow" />
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className="landing-mobile-menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {menuOpen && (
        <div className="landing-mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}

          {user ? (
            <button
              type="button"
              className="landing-btn landing-btn-primary landing-btn-sm mobile-auth-btn"
              onClick={() => {
                setMenuOpen(false);
                onEnterWorkspace?.();
              }}
            >
              <span>Open Workspace</span>
              <ArrowRight size={14} strokeWidth={2} className="btn-arrow" />
            </button>
          ) : (
            <div className="mobile-auth-actions">
              <button
                type="button"
                className="landing-btn landing-btn-secondary landing-btn-sm"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenLogin?.();
                }}
              >
                Log in
              </button>
              <button
                type="button"
                className="landing-btn landing-btn-primary landing-btn-sm"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenSignup?.();
                }}
              >
                <span>Get started</span>
                <ArrowRight size={14} strokeWidth={2} className="btn-arrow" />
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
