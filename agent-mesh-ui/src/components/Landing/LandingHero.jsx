import heroDashboard from '../../assets/landing/hero-dashboard.jpg';

export default function LandingHero() {
  return (
    <header className="landing-hero-section">
      <div className="hero-content">
        <div className="hero-text-glow" aria-hidden="true" />

        <p className="hero-brand-wordmark" aria-label="proxies">
          proxies.
        </p>

        <p className="hero-eyebrow-tagline">Your team that never clocks out</p>

        <div className="hero-divider" aria-hidden="true" />

        <h1 className="hero-big-title">
          You assign. <em>They figure it out.</em>
        </h1>

        <p className="hero-description">
          Big ideas deserve more than one brain.
        </p>
      </div>

      <div className="hero-visual-wrap">
        <div className="hero-visual-glow" aria-hidden="true" />
        <img
          src={heroDashboard}
          alt="Proxies workspace showing active multi-agent pipelines"
          width={1024}
          height={335}
          className="hero-visual-img"
          fetchPriority="high"
          decoding="sync"
        />
      </div>
    </header>
  );
}
