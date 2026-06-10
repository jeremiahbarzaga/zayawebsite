import { FaFacebookMessenger } from "react-icons/fa";
const services = [
  {
    icon: "▣",
    title: "Website Development",
    copy: "We create fast, responsive, and conversion-focused websites that represent your brand and turn visitors into customers.",
    bullets: ["Modern & Responsive Design", "SEO Friendly", "Fast & Secure", "Built for Results"],
  },
  {
    icon: "●●",
    title: "AI Chatbots",
    copy: "Engage your customers 24/7 with smart AI chatbots that answer questions, capture leads, and boost customer satisfaction.",
    bullets: ["Trained on Your Business", "Lead Generation", "Instant Customer Support", "Works 24/7"],
  },
  {
    icon: "⌘",
    title: "AI Automation",
    copy: "Automate repetitive tasks and workflows so you can save time, reduce errors, and focus on what truly matters.",
    bullets: ["Workflow Automation", "Integrations", "Save Time & Reduce Costs", "Scale Your Business"],
  },
];

const benefits = [
  ["⚡", "Fast Delivery", "We respect your time and deliver on schedule."],
  ["⬟", "Reliable & Secure", "We build stable, secure, and scalable solutions."],
  ["▥", "Results Driven", "Everything we build is focused on business goals."],
  ["◖", "Ongoing Support", "We stay close after launch to support your growth."],
];

const process = [
  ["01", "Discover", "We learn about your business and goals."],
  ["02", "Plan & Build", "We design and build the right solution for you."],
  ["03", "Launch", "We test, optimize, and launch your solution."],
  ["04", "Grow", "We help you grow with automation and support."],
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="nav">
        <a className="brand" href="#top" aria-label="Zaya home">
          <span className="brand-mark">
          <img src="/images/zayalogo.png" alt="Zaya Logo"></img>

          </span>
          
          <span>
            <strong>ZAYA</strong>
            <small>Digital Solutions</small>
          </span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#top">Home</a>
          <a href="#services">Services</a>
          {/* <a href="#solutions">Solutions</a> */}
          <a href="#about">About</a>
          {/* <a href="#process">Process</a> */}
          {/* <a href="#portfolio">Portfolio</a> */}
          <a href="#contact">Contact</a>
        </nav>
        <a className="gold-button nav-cta" href="#contact">
          Book a Free Call <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section id="top" className="hero section-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow">Digital solutions that drive growth <span>◆</span></p>
          <h1>
            We Build <em>Websites.</em>
            <br />
            Intelligent <em>Chatbots.</em>
            <br />
            Powerful <em>Automations.</em>
          </h1>
          <p className="lead">
            Zaya helps businesses grow with modern websites, AI chatbots, and
            automation solutions that save time, engage customers, and increase revenue.
          </p>
          <div className="hero-actions">
            <a className="gold-button" href="#contact">Book a Free Call <span>↗</span></a>
            <a className="ghost-button" href="#services">Explore Services <span>↓</span></a>
          </div>
          {/* <div className="trusted">
            <span>Trusted by businesses ready to grow</span>
            <div className="logo-row" aria-label="Client logos">
              {["logopipsum", "logopipsum", "logopipsum", "logopipsum", "logopipsum"].map((logo, index) => (
                <b key={index}>◉ {logo}</b>
              ))}
            </div>
          </div> */}
        </div>

        <div className="hero-visual reveal delay-1" aria-hidden="true">
          <div className="laptop">
            <div className="screen">
              <div className="mini-nav"></div>
              <p>Smart Solutions,</p>
              <p>Real Results.</p>
              <small>We design, build, and automate digital experiences.</small>
              <button>Get Started</button>
              <div className="orbit-logo">
                 <img src="/images/zayalogo.png" alt="Zaya Logo"></img>
              </div>
            </div>
            <div className="keyboard"></div>
          </div>
          <div className="chat-card">👋 Hi! I'm your AI assistant.<br />How can I help you today?<span>● ● ●</span></div>
          <div className="floating-icon icon-one">☁</div>
          <div className="floating-icon icon-two">⚡</div>
          <div className="floating-icon icon-three">✓</div>
        </div>
      </section>

      <section id="services" className="services section">
        <p className="section-kicker">What We Do</p>
        <h2>Solutions that help your business <br />work <em>smarter</em> and <em>grow faster.</em></h2>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card reveal" style={{ "--delay": `${index * 120}ms` }} key={service.title}>
              <div className="card-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <ul>
                {service.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
              <a href="#contact">Learn More <span>→</span></a>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="why section">
        <p className="section-kicker">Why Choose Zaya</p>
        <h2>We combine creativity, technology, <br />and intelligence to <em>deliver results.</em></h2>
        <div className="benefit-grid">
          {benefits.map(([icon, title, copy]) => (
            <article className="benefit" key={title}>
              <span>{icon}</span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className="process section">
        <p className="section-kicker">How It Works</p>
        <h2>Simple process. <em>Powerful results.</em></h2>
        <div className="timeline">
          {process.map(([number, title, copy]) => (
            <article className="step" key={title}>
              <span className="step-number">{number}</span>
              <div className="step-icon">{title === "Discover" ? "☰" : title === "Plan & Build" ? "✣" : title === "Launch" ? "◢" : "▥"}</div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="portfolio" className="proof section">
        <blockquote>
          <span>“</span>
          Zaya transformed our workflows and customer experience. Highly recommended!
          <cite>Jasmine Dela Cruz ★★★★★</cite>
        </blockquote>
        <div className="stats">
          <div><strong>50+</strong><span>Happy Clients</span></div>
          <div><strong>120+</strong><span>Projects Delivered</span></div>
          <div><strong>98%</strong><span>Client Satisfaction</span></div>
        </div>
      </section>

      <section id="contact" className="cta section">
        <div>
          <h2>Ready to grow your business <br />with <em>AI and automation?</em></h2>
          <p>Let’s build your website, automate your workflow, and create better customer experiences together.</p>
          <div className="hero-actions">
            <a className="gold-button" href="mailto:zayadigitalsolutions@gmail.com">Book a Free Call <span>↘</span></a>
            <a className="ghost-button"   target="_blank" href="https://m.me/1065973866608649"> <FaFacebookMessenger size={20} /> Message Us</a>
          </div>
        </div>
        <div className="cta-mark" aria-hidden="true">
           <img src="/images/zayalogo.png" alt="Zaya Logo"></img>
        </div>
      </section>
    </main>
  );
}
