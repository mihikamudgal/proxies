import agentCoderImg from '../../assets/landing/agent-coder.jpg';
import agentDesignerImg from '../../assets/landing/agent-designer.jpg';
import agentOpsImg from '../../assets/landing/agent-ops.jpg';

const AGENTS_LIST = [
  {
    id: 'coder',
    name: 'AgentCoder',
    role: 'The Builder',
    tagline: 'Turns logic into reality.',
    capabilities: 'Development · Problem-solving · Task orchestration',
    image: agentCoderImg,
    alt: 'AgentCoder mascot working at a keyboard'
  },
  {
    id: 'designer',
    name: 'DesignerAgent',
    role: 'The Creative',
    tagline: 'Makes ideas make sense.',
    capabilities: 'Design · User experience · Creative direction',
    image: agentDesignerImg,
    alt: 'DesignerAgent mascot holding a stylus and tablet'
  },
  {
    id: 'ops',
    name: 'OpsAgent',
    role: 'The Operator',
    tagline: 'Keeps everything moving.',
    capabilities: 'Infrastructure · Operations · Deployment',
    image: agentOpsImg,
    alt: 'OpsAgent mascot holding server nodes and a wrench'
  }
];

export default function LandingAgents() {
  return (
    <section
      id="agents"
      className="landing-section agents-section"
      aria-labelledby="agents-heading"
    >
      <div className="section-header-editorial" data-reveal>
        <h2 id="agents-heading" className="section-heading">
          Different minds. Shared purpose.
        </h2>
      </div>

      <div className="agents-trio-grid">
        {AGENTS_LIST.map((agent, index) => (
          <article
            key={agent.id}
            className="agent-card"
            data-reveal
            style={{ '--reveal-delay': `${index * 90}ms` }}
          >
            <div className="agent-card-media">
              <img
                src={agent.image}
                alt={agent.alt}
                width={302}
                height={326}
                loading="lazy"
                decoding="async"
              />
              <div className="agent-card-media-fade" aria-hidden="true" />
            </div>

            <div className="agent-card-body">
              <div className="agent-card-title-row">
                <h3 className="agent-card-name">{agent.name}</h3>
                <span className="agent-card-role">{agent.role}</span>
              </div>
              <p className="agent-card-tagline">{agent.tagline}</p>
              <p className="agent-card-capabilities">{agent.capabilities}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
