import { useEffect, useState } from 'react';
import LandingNavbar from './LandingNavbar';
import LandingHero from './LandingHero';
import LandingSections from './LandingSections';
import LandingAgents from './LandingAgents';
import LandingFooter from './LandingFooter';
import './Landing.css';

export default function LandingPage({
  onOpenLogin,
  onOpenSignup,
  onStartBuilding,
  user
}) {
  const [isScrolled, setIsScrolled] = useState(false);

  const scrollToTop = () => {
    const container = document.getElementById('landing-scroll-root');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const container = document.getElementById('landing-scroll-root');
    if (!container) return undefined;

    const handleScroll = () => {
      setIsScrolled(container.scrollTop > 24);
    };

    handleScroll();
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const container = document.getElementById('landing-scroll-root');
    if (!container) return undefined;

    const revealTargets = container.querySelectorAll('[data-reveal]');
    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: container,
        threshold: 0.05,
        rootMargin: '0px 0px -12px 0px'
      }
    );

    revealTargets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div id="landing-scroll-root" className="landing-root">
      <div className="landing-atmosphere" aria-hidden="true">
        <div className="atmosphere-copper" />
        <div className="atmosphere-silver" />
      </div>

      <LandingNavbar
        isScrolled={isScrolled}
        onOpenLogin={onOpenLogin}
        onOpenSignup={onOpenSignup}
        onEnterWorkspace={onStartBuilding}
        onScrollToTop={scrollToTop}
        user={user}
      />

      <main className="landing-main-content">
        <LandingHero />

        <LandingSections
          mode="intro"
          onOpenSignup={onOpenSignup}
          onEnterWorkspace={onStartBuilding}
          user={user}
        />

        <LandingAgents />

        <LandingSections
          mode="rest"
          onOpenSignup={onOpenSignup}
          onEnterWorkspace={onStartBuilding}
          user={user}
        />
      </main>

      <LandingFooter
        onOpenLogin={onOpenLogin}
        onScrollToTop={scrollToTop}
        user={user}
        onEnterWorkspace={onStartBuilding}
      />
    </div>
  );
}
