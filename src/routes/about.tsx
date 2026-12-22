import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  HeartHandshake,
  MapPin,
  Sparkles,
  Target,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About us | Fazero International" },
      {
        name: "description",
        content:
          "Meet Fazero International: a people-first partner for employment, payroll, and CRM operations.",
      },
      { property: "og:title", content: "About us | Fazero International" },
      {
        property: "og:description",
        content:
          "Meet Fazero International: a people-first partner for employment, payroll, and CRM operations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    title: "Clarity",
    text: "We make the next step easier to understand, with straightforward conversations and practical guidance.",
    icon: Compass,
  },
  {
    title: "Care",
    text: "We keep people at the center of the processes, decisions, and systems we help put in place.",
    icon: HeartHandshake,
  },
  {
    title: "Follow-through",
    text: "We value steady communication and dependable support, from first conversation to everyday work.",
    icon: Target,
  },
];

function AboutPage() {
  return (
    <main>
      <section className="about-hero section-wrap">
        <div className="about-hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> About Fazero International
          </p>
          <h1>
            People-first thinking.
            <br />
            <em>Global perspective.</em>
          </h1>
          <p className="hero-lede">
            We help businesses take on the complexity of global people operations with a partner who
            brings clarity, care, and practical support.
          </p>
          <Link to="/" hash="contact" className="button button-dark">
            Get to know us <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="about-hero-art" aria-label="A connected set of people and operations">
          <div className="about-art-label">
            <span className="live-dot" /> MADE FOR THE WAY TEAMS GROW
          </div>
          <div className="about-art-circle circle-one" />
          <div className="about-art-circle circle-two" />
          <div className="about-art-core">
            <span className="core-symbol">
              <Sparkles size={29} />
            </span>
            <strong>
              People
              <br />
              in motion.
            </strong>
            <small>Support that keeps up.</small>
          </div>
          <span className="about-art-node about-node-one">EOR</span>
          <span className="about-art-node about-node-two">PAYROLL</span>
          <span className="about-art-node about-node-three">CRM</span>
          <div className="about-art-foot">
            <span>CHENNAI</span>
            <span>TRICHY</span>
            <ArrowRight size={15} />
          </div>
        </div>
      </section>

      <section className="about-story-section">
        <div className="container about-story-grid">
          <div className="story-label">
            <p className="eyebrow">Who we are</p>
            <span className="story-label-mark">
              01 <i /> OUR POINT OF VIEW
            </span>
          </div>
          <div className="story-copy">
            <h2>
              We make the complicated feel <em>more human.</em>
            </h2>
            <p>
              Fazero International supports businesses navigating employment, payroll, and the
              systems behind growing teams. We bring these moving parts into clearer view, so
              leaders can spend more energy on the work ahead and less on figuring out where to
              begin.
            </p>
            <p>
              Our work is grounded in partnership: listen closely, understand the local context, and
              help each client find a path that fits.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-wrap what-we-do-section">
        <div className="section-heading section-heading-centered">
          <p className="eyebrow">What we do</p>
          <h2>
            Make room for <em>momentum.</em>
          </h2>
          <p className="section-intro">
            We bring dependable people operations and useful systems together, so your team can move
            forward with fewer loose ends.
          </p>
        </div>
        <div className="about-pillars">
          <article>
            <span className="pillar-number">01</span>
            <div className="pillar-icon">
              <span className="pillar-dot" />
              <span className="pillar-dot" />
              <span className="pillar-dot" />
            </div>
            <h3>People operations</h3>
            <p>
              Support employment administration and employee journeys as your teams take shape
              across markets.
            </p>
          </article>
          <article>
            <span className="pillar-number">02</span>
            <div className="pillar-icon pillar-icon-lime">
              <span className="pillar-bar" />
              <span className="pillar-bar" />
              <span className="pillar-bar" />
            </div>
            <h3>Payroll rhythm</h3>
            <p>
              Help make monthly payroll processes more consistent, coordinated, and easier to
              follow.
            </p>
          </article>
          <article>
            <span className="pillar-number">03</span>
            <div className="pillar-icon pillar-icon-lilac">
              <span className="pillar-ring" />
              <span className="pillar-ring" />
            </div>
            <h3>Connected systems</h3>
            <p>
              Set up useful CRM workflows that support better visibility and more thoughtful
              follow-through.
            </p>
          </article>
        </div>
      </section>

      <section className="values-section">
        <div className="container values-layout">
          <div className="values-intro">
            <p className="eyebrow eyebrow-light">What guides us</p>
            <h2>
              Good work starts with <em>good values.</em>
            </h2>
            <p>How we work matters as much as what we deliver.</p>
          </div>
          <div className="values-list">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <article className="value-row" key={value.title}>
                  <span className="value-index">0{index + 1}</span>
                  <span className="value-icon">
                    <Icon size={19} />
                  </span>
                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </div>
                  <ArrowUpRight size={17} className="value-arrow" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-wrap offices-section">
        <div className="section-heading section-heading-split">
          <div>
            <p className="eyebrow">Rooted in India</p>
            <h2>
              Local roots.
              <br />
              <em>Connected outlook.</em>
            </h2>
          </div>
          <p className="section-intro">
            Our offices in Chennai and Trichy are the starting point for the people and operations
            support we bring to clients across regions.
          </p>
        </div>
        <div className="office-grid">
          <article className="office-card">
            <div className="office-card-top">
              <span className="office-map-icon">
                <MapPin size={17} />
              </span>
              <span className="caption-label">TAMIL NADU, INDIA</span>
              <span className="office-card-no">01</span>
            </div>
            <h3>Chennai</h3>
            <p>
              Chennai, Tamil Nadu
              <br />
              India
            </p>
            <div className="office-card-bottom">
              <span>FAZERO INTERNATIONAL</span>
              <span className="office-dot" />
            </div>
          </article>
          <article className="office-card office-card-alt">
            <div className="office-card-top">
              <span className="office-map-icon">
                <MapPin size={17} />
              </span>
              <span className="caption-label">TAMIL NADU, INDIA</span>
              <span className="office-card-no">02</span>
            </div>
            <h3>Trichy</h3>
            <p>
              Trichy, Tamil Nadu
              <br />
              India
            </p>
            <div className="office-card-bottom">
              <span>FAZERO INTERNATIONAL</span>
              <span className="office-dot" />
            </div>
          </article>
        </div>
      </section>

      <section className="why-section">
        <div className="container why-layout">
          <div>
            <p className="eyebrow eyebrow-light">Why teams choose Fazero</p>
            <h2>
              Thoughtful support.
              <br />
              <em>Clearer momentum.</em>
            </h2>
          </div>
          <div className="why-points">
            <p>
              <span>01</span> A connected view across employment, payroll, and CRM.
            </p>
            <p>
              <span>02</span> Practical guidance that starts with your goals and context.
            </p>
            <p>
              <span>03</span> A people-first partner focused on the details that matter.
            </p>
            <Link to="/services" className="text-link text-link-light">
              Explore our services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="closing-cta section-wrap about-closing-cta">
        <div className="closing-cta-mark">
          <Sparkles size={22} />
        </div>
        <div>
          <p className="eyebrow">A good partnership starts here</p>
          <h2>
            Let’s talk about <em>what’s next.</em>
          </h2>
        </div>
        <Link to="/" hash="contact" className="button button-dark">
          Start a conversation <ArrowUpRight size={16} />
        </Link>
      </section>
    </main>
  );
}
