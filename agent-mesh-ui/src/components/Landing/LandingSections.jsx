import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  FileCode2,
  Folder,
  GitBranch,
  Layers,
  Lock,
  MessageSquare,
  Palette,
  Send,
  Settings,
  Terminal,
  Users
} from 'lucide-react';
import InternsLogo from '../Common/InternsLogo';

const STEPS = [
  {
    number: '01',
    title: 'Assign',
    description: 'Share an idea, problem or task in plain language.',
    icon: MessageSquare
  },
  {
    number: '02',
    title: 'Delegate',
    description: 'Proxies breaks it down and picks the right agents.',
    icon: GitBranch
  },
  {
    number: '03',
    title: 'Collaborate',
    description: 'Agents share context and work towards one goal.',
    icon: Users
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'You get one consolidated result.',
    icon: Layers
  }
];

const FEATURES = [
  {
    title: 'Autonomy by design',
    description: 'Tasks reach the right expertise without constant direction.',
    icon: GitBranch
  },
  {
    title: 'Memory that matters',
    description: 'Relevant context carries across conversations.',
    icon: Database
  },
  {
    title: 'Tools, not just words',
    description: 'Agents can work with workspace files and perform supported actions.',
    icon: Terminal
  },
  {
    title: 'Your space, your data',
    description: 'Individual accounts, isolated conversations, dedicated workspaces.',
    icon: Lock
  }
];

const WORKSPACE_FILES = [
  { name: 'AiAgentController.java', active: true },
  { name: 'AgentManager.java', active: false },
  { name: 'FileSystem.java', active: false },
  { name: 'Execution.java', active: false }
];

const CODE_LINES = [
  { num: 1, text: '@RestController', kind: 'ann' },
  { num: 2, text: '@RequestMapping("/agent")', kind: 'ann' },
  { num: 3, text: 'public class AiAgentController {', kind: 'kw' },
  { num: 4, text: '  private final AiAgentService aiService;', kind: 'plain' },
  { num: 5, text: '  private final AgentIntercomm agentIntercomm;', kind: 'plain' },
  { num: 6, text: '', kind: 'plain' },
  { num: 7, text: '  @GetMapping("/ask")', kind: 'ann' },
  { num: 8, text: '  public String ask(@RequestParam String question) {', kind: 'kw' },
  { num: 9, text: '    return aiService.ask(question);', kind: 'accent' },
  { num: 10, text: '  }', kind: 'plain' },
  { num: 11, text: '}', kind: 'plain' }
];

function WorkspaceMockup() {
  return (
    <div
      className="workspace-mockup"
      role="img"
      aria-label="Proxies workspace interface showing AgentCoder, DesignerAgent, and OpsAgent working with AiAgentController.java"
    >
      <div className="wm-topbar">
        <div className="wm-brand">
          <InternsLogo size={16} />
          <span>proxies.</span>
        </div>
        <div className="wm-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="wm-body">
        <aside className="wm-sidebar">
          <p className="wm-label">Agents</p>
          <div className="wm-agent is-active">
            <span className="wm-agent-icon">
              <Code2 size={13} strokeWidth={1.8} />
            </span>
            <div>
              <strong>AgentCoder</strong>
              <span>The Builder</span>
            </div>
          </div>
          <div className="wm-agent">
            <span className="wm-agent-icon is-silver">
              <Palette size={13} strokeWidth={1.8} />
            </span>
            <div>
              <strong>DesignerAgent</strong>
              <span>The Creative</span>
            </div>
          </div>
          <div className="wm-agent">
            <span className="wm-agent-icon is-cream">
              <Settings size={13} strokeWidth={1.8} />
            </span>
            <div>
              <strong>OpsAgent</strong>
              <span>The Operator</span>
            </div>
          </div>

          <p className="wm-label wm-label-spaced">Workspace</p>
          <div className="wm-folder">
            <Folder size={12} strokeWidth={1.7} />
            <span>agent-mesh</span>
          </div>
          <ul className="wm-file-list">
            {WORKSPACE_FILES.map((file) => (
              <li
                key={file.name}
                className={file.active ? 'wm-file is-active' : 'wm-file'}
              >
                <FileCode2 size={12} strokeWidth={1.7} />
                <span>{file.name}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="wm-chat">
          <div className="wm-msg wm-msg-user">
            <span className="wm-msg-sender">You</span>
            <p>Add CORS headers and route /agent/ask cleanly.</p>
          </div>
          <div className="wm-msg wm-msg-agent">
            <div className="wm-msg-head">
              <span className="wm-msg-dot" />
              <span className="wm-msg-sender">AgentCoder</span>
            </div>
            <p>Updated AiAgentController.java and shared context with OpsAgent.</p>
            <div className="wm-tool-row">
              <Terminal size={12} strokeWidth={1.8} />
              <span>FileSystem.readFile · AiAgentController.java</span>
            </div>
          </div>
          <div className="wm-composer" aria-hidden="true">
            <span>Assign a task...</span>
            <Send size={13} strokeWidth={1.8} />
          </div>
        </div>

        <div className="wm-code">
          <div className="wm-code-tab">
            <FileCode2 size={12} strokeWidth={1.7} />
            <span>AiAgentController.java</span>
          </div>
          <div className="wm-code-lines">
            {CODE_LINES.map((line) => (
              <div key={line.num} className="wm-code-line">
                <span className="wm-line-num">{line.num}</span>
                <span className={`wm-line-text is-${line.kind}`}>
                  {line.text || '\u00A0'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingSections({
  mode,
  onOpenSignup,
  onEnterWorkspace,
  user
}) {
  if (mode === 'intro') {
    return (
      <section
        id="about"
        className="landing-section about-section"
        aria-labelledby="about-heading"
      >
        <div className="about-grid">
          <div className="about-copy" data-reveal>
            <h2 id="about-heading" className="section-heading">
              Not just another chatbot.
            </h2>
            <p className="section-lead">
              Proxies brings together specialised AI agents that understand your
              goals, divide responsibilities and work towards one outcome.
            </p>
          </div>

          <div className="comparison-shell" data-reveal>
            <div className="comparison-card is-muted">
              <span className="comparison-icon" aria-hidden="true">
                <MessageSquare size={18} strokeWidth={1.6} />
              </span>
              <h3>Chatbot</h3>
              <p>one intelligence</p>
            </div>

            <span className="comparison-vs" aria-hidden="true">
              vs
            </span>

            <div className="comparison-card is-accent">
              <span className="comparison-icon is-accent" aria-hidden="true">
                <Users size={18} strokeWidth={1.6} />
              </span>
              <h3>Proxies</h3>
              <p>a whole team behind one conversation</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="landing-section-divider" aria-hidden="true" />

      {/* 5. From thought to action */}
      <section
        id="how-it-works"
        className="landing-section"
        aria-labelledby="how-heading"
      >
        <div className="section-header-editorial" data-reveal>
          <h2 id="how-heading" className="section-heading">
            From thought to action.
          </h2>
        </div>

        <div className="steps-grid">
          {STEPS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="step-card"
                data-reveal
                style={{ '--reveal-delay': `${index * 80}ms` }}
              >
                <div className="step-card-top">
                  <span className="step-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                  <span className="step-number">{item.number}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {index < STEPS.length - 1 && (
                  <span className="step-connector" aria-hidden="true">
                    <ArrowRight size={14} strokeWidth={1.8} />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="landing-section-divider" aria-hidden="true" />

      {/* 6. Intelligence with intention */}
      <section
        id="features"
        className="landing-section"
        aria-labelledby="features-heading"
      >
        <div className="features-split-layout">
          <div className="features-left">
            <div className="section-header-editorial" data-reveal>
              <h2 id="features-heading" className="section-heading">
                Intelligence with intention.
              </h2>
            </div>

            <div className="features-grid">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="feature-card"
                    data-reveal
                    style={{ '--reveal-delay': `${index * 70}ms` }}
                  >
                    <span className="feature-icon" aria-hidden="true">
                      <Icon size={16} strokeWidth={1.7} />
                    </span>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="features-showcase" data-reveal>
            <div className="showcase-preview-card">
              <div className="showcase-preview-head">
                <div className="wm-brand">
                  <InternsLogo size={16} />
                  <span>proxies.</span>
                </div>
                <span className="showcase-status-dot" aria-hidden="true" />
              </div>

              <div className="showcase-flow">
                <div className="showcase-node is-origin">
                  <span className="showcase-node-icon">
                    <InternsLogo size={18} />
                  </span>
                  <span>Orchestrator</span>
                </div>

                <svg
                  className="showcase-branches-svg"
                  viewBox="0 0 44 132"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 66 H14 C22 66 22 20 30 20 H44"
                    stroke="#313648"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M0 66 H44"
                    stroke="#E8743B"
                    strokeOpacity="0.65"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M0 66 H14 C22 66 22 112 30 112 H44"
                    stroke="#313648"
                    strokeWidth="1.4"
                  />
                </svg>

                <div className="showcase-agents-col">
                  <div className="showcase-node is-coder">
                    <Code2 size={14} strokeWidth={1.7} />
                    <span>AgentCoder</span>
                  </div>
                  <div className="showcase-node is-designer">
                    <Palette size={14} strokeWidth={1.7} />
                    <span>DesignerAgent</span>
                  </div>
                  <div className="showcase-node is-ops">
                    <Settings size={14} strokeWidth={1.7} />
                    <span>OpsAgent</span>
                  </div>
                </div>
              </div>

              <div className="showcase-file-bar">
                <FileCode2 size={13} strokeWidth={1.7} />
                <span>AiAgentController.java</span>
                <span className="showcase-file-divider" aria-hidden="true" />
                <span>AgentManager.java</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="landing-section-divider" aria-hidden="true" />

      {/* 7. One interface. An entire workforce. */}
      <section
        id="workspace"
        className="landing-section workspace-showcase-section"
        aria-labelledby="workspace-heading"
      >
        <div className="section-header-editorial centered" data-reveal>
          <h2 id="workspace-heading" className="section-heading">
            One interface. An entire workforce.
          </h2>
          <p className="section-lead">
            Assign a task and follow which agents are working on what.
          </p>
        </div>

        <div className="workspace-mockup-wrap" data-reveal>
          <WorkspaceMockup />
        </div>

        <div className="workspace-cta-wrap" data-reveal>
          <button
            type="button"
            className="landing-btn landing-btn-primary"
            onClick={onEnterWorkspace}
          >
            <span>Explore the workspace</span>
            <ArrowUpRight size={16} strokeWidth={2} className="btn-arrow" />
          </button>
        </div>
      </section>

      <div className="landing-section-divider" aria-hidden="true" />

      {/* 8. Brand Philosophy */}
      <section
        className="landing-section philosophy-section"
        aria-labelledby="philosophy-heading"
      >
        <div className="philosophy-inner" data-reveal>
          <h2 id="philosophy-heading" className="philosophy-heading">
            Intelligence was never meant to work alone.
          </h2>
          <p className="philosophy-text">
            We believe the future of AI is about having better counterparts.
          </p>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section
        className="landing-section final-cta-section"
        aria-labelledby="final-cta-heading"
      >
        <div className="final-cta-card" data-reveal>
          <h2 id="final-cta-heading" className="final-cta-heading">
            Your next big idea has a team now.
          </h2>
          <button
            type="button"
            className="landing-btn landing-btn-primary"
            onClick={user ? onEnterWorkspace : onOpenSignup}
          >
            <span>Meet your proxies</span>
            <ArrowUpRight size={16} strokeWidth={2} className="btn-arrow" />
          </button>
        </div>
      </section>
    </>
  );
}
