import InternsLogo from '../Common/InternsLogo';

export default function LandingFooter({
  onOpenLogin,
  onScrollToTop,
  onEnterWorkspace,
  user
}) {
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="landing-footer-wrapper">
      <div className="landing-footer-inner">
        <div className="footer-brand-group">
          <button
            type="button"
            className="footer-brand"
            onClick={onScrollToTop}
            aria-label="proxies — back to top"
          >
            <InternsLogo size={28} />
            <span className="footer-brand-text">proxies</span>
          </button>
          <p className="footer-tagline">Intelligence, multiplied.</p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <a href="#about" onClick={(e) => scrollToSection(e, '#about')}>
            About
          </a>
          <a href="#features" onClick={(e) => scrollToSection(e, '#features')}>
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={(e) => scrollToSection(e, '#how-it-works')}
          >
            How it works
          </a>
          {user ? (
            <button
              type="button"
              onClick={onEnterWorkspace}
              className="footer-action-link"
            >
              Open Workspace
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="footer-action-link"
            >
              Log in
            </button>
          )}
        </nav>

        <p className="footer-copyright">
          © 2026 Proxies. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
