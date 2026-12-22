import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CircleDollarSign,
  Globe2,
  Layers3,
  MoveUpRight,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { useState } from "react";

import { ContactForm } from "../components/contact-form";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fazero International | People operations without borders" },
      {
        name: "description",
        content:
          "Employer of Record, payroll, and CRM support for teams expanding across the United States, Australia, and Europe.",
      },
      {
        property: "og:title",
        content: "Fazero International | People operations without borders",
      },
      {
        property: "og:description",
        content:
          "Employer of Record, payroll, and CRM support for teams expanding across the United States, Australia, and Europe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const regions = [
  {
    id: "us",
    name: "United States",
    marker: "01",
    description:
      "Plan your next US hire with practical employment administration, payroll coordination, and ongoing people support.",
  },
  {
    id: "australia",
    name: "Australia",
    marker: "02",
    description:
      "Bring hiring, payroll operations, and employee coordination together as your team grows in Australia.",
  },
  {
    id: "europe",
    name: "Europe",
    marker: "03",
    description:
      "Make multi-market expansion easier with a clear partner for employment and people operations across Europe.",
  },
] as const;

function HomePage() {
  const [selectedRegion, setSelectedRegion] = useState<(typeof regions)[number]["id"]>("us");
  const region = regions.find((item) => item.id === selectedRegion);

  return (
    <>
      <main>
        <section className="home-hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> People operations, made global
            </p>
            <h1>
              Your next market, <em>without</em> the next headache.
            </h1>
            <p className="hero-lede">
              Build a team across borders with a thoughtful partner for employment, payroll, and the
              systems that keep work moving.
            </p>
            <div className="hero-actions">
              <Link to="/" hash="contact" className="button button-dark">
                Talk to our team <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
              <Link to="/services" className="text-link">
                Explore our services <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
            <div className="hero-note">
              <span className="note-icon">
                <Check aria-hidden="true" size={15} />
              </span>
              <span>One connected team for your people operations.</span>
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Fazero International supports teams in three regions"
          >
            <div className="visual-topline">
              <span className="visual-kicker">
                <span className="live-dot" /> EXPANSION, IN GOOD HANDS
              </span>
              <span className="visual-menu-dots" aria-hidden="true">
                •••
              </span>
            </div>
            <div className="globe-art" aria-hidden="true">
              <div className="globe-ring globe-ring-one" />
              <div className="globe-ring globe-ring-two" />
              <div className="globe-ring globe-ring-three" />
              <div className="globe-line globe-line-one" />
              <div className="globe-line globe-line-two" />
              <span className="globe-node node-us">
                <span /> US
              </span>
              <span className="globe-node node-eu">
                <span /> EU
              </span>
              <span className="globe-node node-au">
                <span /> AU
              </span>
              <div className="globe-center">
                <Globe2 size={54} strokeWidth={1.15} />
              </div>
            </div>
            <div className="visual-caption">
              <div>
                <span className="caption-label">YOUR NEXT CHAPTER</span>
                <strong>People-first, everywhere.</strong>
              </div>
              <span className="caption-arrow">
                <MoveUpRight size={18} />
              </span>
            </div>
            <div className="visual-region-pill">
              <span className="pill-spark">
                <Sparkles size={14} />
              </span>{" "}
              United States <i /> Australia <i /> Europe
            </div>
          </div>
        </section>

        <section className="service-ribbon" aria-label="Core services">
          <div className="container ribbon-inner">
            <p>Support for every step of your global people journey</p>
            <div className="ribbon-services">
              <span>
                <BriefcaseBusiness aria-hidden="true" size={17} /> Employer of Record
              </span>
              <span>
                <CircleDollarSign aria-hidden="true" size={17} /> Payroll
              </span>
              <span>
                <Layers3 aria-hidden="true" size={17} /> CRM
              </span>
            </div>
          </div>
        </section>

        <section className="section section-wrap services-preview" id="services-preview">
          <div className="section-heading section-heading-split">
            <div>
              <p className="eyebrow">A steady hand at every step</p>
              <h2>
                Global growth has a lot of moving parts.
                <br />
                <em>We bring them together.</em>
              </h2>
            </div>
            <p className="section-intro">
              From your first international hire to the systems behind your team, get practical
              support that keeps people and processes in sync.
            </p>
          </div>
          <div className="service-card-grid">
            <article className="service-card service-card-featured">
              <div className="card-topline">
                <span className="card-icon">
                  <BriefcaseBusiness size={19} />
                </span>
                <span className="card-number">01 / EMPLOYMENT</span>
              </div>
              <h3>Employer of Record</h3>
              <p>
                Hire in new markets with employment administration and local coordination handled by
                a partner who stays close.
              </p>
              <Link to="/services" className="card-link">
                Explore EOR <ArrowUpRight size={16} />
              </Link>
            </article>
            <article className="service-card">
              <div className="card-topline">
                <span className="card-icon card-icon-lime">
                  <CircleDollarSign size={19} />
                </span>
                <span className="card-number">02 / PAYROLL</span>
              </div>
              <h3>Payroll Services</h3>
              <p>
                Bring payroll processing, people records, and clear monthly communication into one
                dependable rhythm.
              </p>
              <Link to="/services" className="card-link">
                Explore payroll <ArrowUpRight size={16} />
              </Link>
            </article>
            <article className="service-card">
              <div className="card-topline">
                <span className="card-icon card-icon-lilac">
                  <Layers3 size={19} />
                </span>
                <span className="card-number">03 / SYSTEMS</span>
              </div>
              <h3>CRM Services</h3>
              <p>
                Set up useful workflows, organize the right information, and help your team get more
                from its CRM.
              </p>
              <Link to="/services" className="card-link">
                Explore CRM <ArrowUpRight size={16} />
              </Link>
            </article>
          </div>
        </section>

        <section className="region-section">
          <div className="container region-layout">
            <div className="region-copy">
              <p className="eyebrow eyebrow-light">Local insight. Connected support.</p>
              <h2>
                Where will your team
                <br />
                <em>go next?</em>
              </h2>
              <p>
                Choose a region to see how Fazero can support your next step. Every expansion starts
                with understanding your people and your plans.
              </p>
              <Link to="/services" className="button button-outline-light">
                See regional support <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="region-panel">
              <div className="region-tabs" role="tablist" aria-label="Choose an expansion region">
                {regions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`region-tab-${item.id}`}
                    aria-selected={selectedRegion === item.id}
                    aria-controls="region-panel-content"
                    className={`region-tab${selectedRegion === item.id ? " is-active" : ""}`}
                    onClick={() => setSelectedRegion(item.id)}
                  >
                    <span>{item.marker}</span>
                    {item.name}
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </button>
                ))}
              </div>
              <div
                className="region-tab-content"
                id="region-panel-content"
                role="tabpanel"
                aria-labelledby={region ? `region-tab-${region.id}` : undefined}
              >
                <div className="region-content-mark">
                  <Globe2 size={23} strokeWidth={1.5} />
                </div>
                <p className="caption-label">REGIONAL PEOPLE SUPPORT</p>
                <h3>{region?.name}</h3>
                <p>{region?.description}</p>
                <div className="region-content-foot">
                  <span>
                    <Check size={14} /> Employment support
                  </span>
                  <span>
                    <Check size={14} /> Payroll coordination
                  </span>
                </div>
              </div>
              <div className="region-panel-footer">
                <span>Built around your team, wherever it works.</span>
                <ArrowDownRight aria-hidden="true" size={16} />
              </div>
            </div>
          </div>
        </section>

        <section className="section section-wrap process-section">
          <div className="section-heading section-heading-centered">
            <p className="eyebrow">A clear path forward</p>
            <h2>
              How it <em>works</em>
            </h2>
            <p className="section-intro">
              Good expansion begins with a conversation, then a plan that makes the next move feel
              manageable.
            </p>
          </div>
          <div className="process-grid">
            <article className="process-step">
              <span className="step-number">01</span>
              <div className="step-icon">
                <UsersRound size={20} />
              </div>
              <h3>Understand your plans</h3>
              <p>
                We learn about your roles, target markets, and what your team needs to feel
                supported.
              </p>
            </article>
            <div className="step-connector" aria-hidden="true">
              <ArrowRight size={20} />
            </div>
            <article className="process-step">
              <span className="step-number">02</span>
              <div className="step-icon">
                <ShieldCheck size={20} />
              </div>
              <h3>Shape the right setup</h3>
              <p>We map the employment, payroll, and systems support that fits your next stage.</p>
            </article>
            <div className="step-connector" aria-hidden="true">
              <ArrowRight size={20} />
            </div>
            <article className="process-step">
              <span className="step-number">03</span>
              <div className="step-icon">
                <Sparkles size={20} />
              </div>
              <h3>Move forward together</h3>
              <p>Your people operations stay connected as your team settles in and grows.</p>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy">
              <p className="eyebrow eyebrow-light">Start with a conversation</p>
              <h2>
                Big plans.
                <br />
                <em>Clear next steps.</em>
              </h2>
              <p>
                Tell us what you’re building. We’ll open an email draft to our team so you can share
                a few details.
              </p>
              <div className="contact-direct">
                <span className="contact-mail-icon">
                  <ArrowUpRight size={17} />
                </span>
                <div>
                  <span>Prefer email?</span>
                  <a href="mailto:fazerointernational@gmail.com">fazerointernational@gmail.com</a>
                </div>
              </div>
              <div className="contact-side-note">
                <span className="contact-note-line" />A practical partner for people-first growth.
              </div>
            </div>
            <div className="contact-form-card">
              <div className="form-card-heading">
                <span className="form-card-index">LET’S TALK / 01</span>
                <span className="form-card-mark">
                  <Sparkles size={17} />
                </span>
              </div>
              <h3>Tell us a little about your plans.</h3>
              <p className="form-subtitle">Fields marked with * are required.</p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
